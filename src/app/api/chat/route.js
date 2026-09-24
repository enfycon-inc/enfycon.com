import { GoogleGenerativeAI } from "@google/generative-ai";
import chatbotData from "@/data/chatbot-data.json";
import supabase from "@/libs/supabase";
import { getFallbackContext } from "@/data/chatbotFallback";
import { generateEmbedding } from "@/libs/gemini";


// ─── In-memory QA cache (lives for server lifetime, max 500 items) ─────────────
const inMemoryCache = new Map();
const MAX_CACHE_SIZE = 500;

function setCache(key, value) {
  if (inMemoryCache.size >= MAX_CACHE_SIZE) {
    const firstKey = inMemoryCache.keys().next().value;
    inMemoryCache.delete(firstKey);
  }
  inMemoryCache.set(key, value);
}

// ─── Simulated word-by-word stream ────────────────────────────────────────────
function createSimulatedStream(text) {
  return new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const words = text.split(" ");
      for (let i = 0; i < words.length; i++) {
        controller.enqueue(encoder.encode(words[i] + (i < words.length - 1 ? " " : "")));
        await new Promise(r => setTimeout(r, 6));
      }
      controller.close();
    }
  });
}

// ─── Save answer to Supabase QA cache (fire-and-forget) ───────────────────────
function saveToQACache(question, answer) {
  if (!answer || 
      answer.startsWith("ERROR") || 
      answer.includes("only help with questions about Enfycon") ||
      answer.includes("dedicated exclusively") || 
      answer.includes("cannot assist with general") ||
      answer.toLowerCase().includes("generativeai error") || 
      answer.toLowerCase().includes("api key not found") || 
      answer.toLowerCase().includes("status 404") || 
      answer.toLowerCase().includes("status 429")) {
    return;
  }
  supabase.from("qa_cache").insert([{ question, answer }])
    .then(({ error }) => { if (error) console.error("QA cache save error:", error.message); });
}

// ─── Build a plain-text answer for exact standard prompts only ───────────────
function getLocalAnswer(lowerMessage) {
  // Only match direct company overview inquiries when nothing specific is asked
  if (/^(what is enfycon|about enfycon|who is enfycon)\??$/i.test(lowerMessage)) {
    return "Enfycon is a global technology company specializing in AI products, GCC Enablement, and Digital Engineering, headquartered in Flower Mound, Texas, with our India ODC in Bhubaneswar.";
  }

  // Exact CEO / leadership match
  if (/^(who is (the )?(ceo|founder|leader)|who leads enfycon)\??$/i.test(lowerMessage)) {
    return "Ashutosh Dash is the Founder and CEO of Enfycon.";
  }

  // All specific questions (products, locations, contacts, services) route to the RAG AI pipeline
  return null;
}

export async function POST(request) {
  let userMessage = "";
  let lowerMessage = "";
  let sessionId = null;
  let userCountry = null;

  try {
    const body = await request.json();
    const { messages } = body;
    sessionId = body.sessionId;
    userCountry = body.userCountry;
    userMessage = messages[messages.length - 1].content.trim();
    lowerMessage = userMessage.toLowerCase().trim();

    // ── 1. Save user message to chat history ────────────────────────────────
    if (sessionId) {
      supabase.from("chat_messages").insert([{
        session_id: sessionId,
        role: "user",
        content: userMessage
      }]).then(({ error }) => { if (error) console.error("User msg save error:", error.message); });
    }

    // ── 2. Greetings (instant) ───────────────────────────────────────────────
    if (/^(hi|hello|hey|hola)\b/i.test(lowerMessage)) {
      const greeting = "Hello! 👋 I'm your Enfycon Guide. Ask me anything about our services, products, or GCC solutions — I'm here to help!";
      return new Response(
        createSimulatedStream(greeting),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 3. In-memory cache hit ───────────────────────────────────────────────
    if (inMemoryCache.has(lowerMessage)) {
      return new Response(
        createSimulatedStream(inMemoryCache.get(lowerMessage)),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 4. Try local knowledge base before doing external database/API calls ───
    const localAnswer = getLocalAnswer(lowerMessage);
    if (localAnswer) {
      setCache(lowerMessage, localAnswer);
      saveToQACache(userMessage, localAnswer);
      return new Response(
        createSimulatedStream(localAnswer),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 5. Supabase QA Cache lookup ──────────────────────────────────────────
    try {
      const { data: cachedRows } = await supabase
        .from("qa_cache")
        .select("answer")
        .ilike("question", `%${lowerMessage.substring(0, 60)}%`)
        .limit(1);

      if (cachedRows && cachedRows.length > 0 && cachedRows[0].answer) {
        const cached = cachedRows[0].answer;
        setCache(lowerMessage, cached);
        return new Response(
          createSimulatedStream(cached),
          { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    } catch (_) {
      // Supabase down — continue
    }

    // ── 6. Vector Search (RAG) & Company Knowledge (Parallelized) ───────────
    let knowledgeContext = "";
    let companyFacts = "";
    let matchedContext = "";

    try {
      const [knowledgeSettled, embeddingSettled] = await Promise.allSettled([
        supabase.from("company_knowledge").select("*"),
        generateEmbedding(userMessage)
      ]);

      if (knowledgeSettled.status === "fulfilled" && knowledgeSettled.value?.data?.length > 0) {
        companyFacts = "CORE COMPANY FACTS:\n" + knowledgeSettled.value.data.map(r => `• ${r.topic}: ${r.content}`).join("\n");
      }

      if (embeddingSettled.status === "fulfilled" && embeddingSettled.value) {
        const embedding = embeddingSettled.value;
        const { data: matchedChunks, error: searchError } = await supabase.rpc("match_site_indices", {
          query_embedding: embedding,
          match_threshold: 0.3,
          match_count: 4
        });

        if (!searchError && matchedChunks && matchedChunks.length > 0) {
          matchedContext = "RELEVANT SITE PAGES:\n" + matchedChunks
            .map(chunk => `[Source: ${chunk.url}]\n${chunk.content}`)
            .join("\n\n---\n\n");
        }
      }
    } catch (err) {
      console.warn("Parallel knowledge retrieval failed:", err.message);
    }

    // Step C: Combine contexts (Prioritize specific site matches followed by company facts)
    if (companyFacts || matchedContext) {
      knowledgeContext = [matchedContext, companyFacts].filter(Boolean).join("\n\n");
    } else {
      knowledgeContext = getFallbackContext(lowerMessage);
    }

    // ── 7. Groq Chat Streaming (Fast, high intelligence) ────────────────────
    const isIndia = userCountry === "+91";
    const regionalContact = isIndia
      ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
      : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

    const groqApiKey = (process.env.GROQ_API_KEY || "").trim();
    if (!groqApiKey) {
      throw new Error("GROQ_API_KEY is not configured in environment variables.");
    }

    const systemInstruction = `You are a friendly, knowledgeable human team member from Enfycon chatting with a website visitor on live chat.

ULTRA-SHORT & DIRECT CONVERSATION RULES:
1. Keep replies ultra-short, crisp, and direct: 1 to 2 sentences maximum (between 20 and 45 words).
2. Answer ONLY the specific question asked. Do NOT dump unrequested background, extra locations, or unsolicited biographies:
   - If asked for locations: mention Flower Mound, Texas HQ and our offices in Bhubaneswar, Vizag, Hyderabad, and the UAE. (Do NOT mention the CEO, history, or square footage).
   - If asked for the CEO: reply that Ashutosh Dash is the Founder and CEO of Enfycon. (Do NOT mention locations or history).
   - If asked about a product: give a 1 to 2 sentence summary of that specific product.
3. GCC 40,000 SQ. FT. RULE: The 40,000 sq. ft. ready facility in Bhubaneswar is dedicated specifically for GCC Enablement (Global Capability Center) client setups. For general company locations, Bhubaneswar is simply our India ODC. NEVER mention 40,000 sq. ft. unless the visitor specifically asks about GCC Enablement or office spaces.
4. Speak naturally, warmly, and directly — like a colleague messaging on live chat or WhatsApp.
5. NEVER use robotic bullet points (•), dashes, asterisks, markdown bold (**), or key-value labels (like "Headquarters:", "Leadership:").
6. RESOURCE AUGMENTATION vs STAFFING: We do not operate as a traditional IT staffing agency. When asked about staffing, clarify that we provide flexible Resource Augmentation, dedicated engineering teams, and our enfysync staffing operations platform.

STRICT DOMAIN SCOPE & GUARDRAILS:
1. You only answer questions about Enfycon: our AI products (Truefix.ai, iCognito.ai, iVaak.ai, iDental.ai, lexGenie.ai, QuantaFin.ai, PerformEdge.ai, enfysync), GCC Enablement in India, Digital Engineering, company overview, leadership (CEO Ashutosh Dash), and global offices.
2. If asked ANY off-topic or unrelated question (math, coding help, homework, weather, sports, politics, recipes, general trivia):
   - Respond strictly with:
     "I can only help with questions about Enfycon's services, AI products, and solutions. How can I assist you today?"
3. Use only the provided COMPANY KNOWLEDGE for facts. Never invent details.

COMPANY KNOWLEDGE:
${knowledgeContext.substring(0, 25000)}
CONTACT: ${regionalContact}`;

    let history = [];
    try {
      // Map message history to OpenAI/Groq message format
      history = messages.slice(0, -1).map(m => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.content
      }));
    } catch (_) {
      history = [];
    }

    let response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.8-27b",
        messages: [
          { role: "system", content: systemInstruction },
          ...history,
          { role: "user", content: userMessage }
        ],
        temperature: 0.2,
        max_tokens: 200,
        stream: true
      }),
    });

    if (!response.ok) {
      console.warn(`Primary Groq model status ${response.status}, attempting fallback to gpt-oss-120b...`);
      response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${groqApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            { role: "system", content: systemInstruction },
            ...history,
            { role: "user", content: userMessage }
          ],
          temperature: 0.2,
          max_tokens: 300,
          stream: true
        }),
      });
    }

    // ── 7B. Failover to Google Gemini if Groq encounters rate limit (429) or error ──
    if (!response.ok) {
      console.warn(`Groq unavailable (status ${response.status}). Failing over to Gemini Flash Lite...`);
      const geminiApiKey = (process.env.CHATBOT_GEMINI_API_KEY || process.env.GEMINI_API_KEY || "").trim();
      if (geminiApiKey) {
        try {
          const genAI = new GoogleGenerativeAI(geminiApiKey);
          const gemModel = genAI.getGenerativeModel({
            model: "gemini-flash-lite-latest",
            systemInstruction: systemInstruction,
          });

          const geminiHistory = history.map(h => ({
            role: h.role === "assistant" ? "model" : "user",
            parts: [{ text: h.content }]
          }));

          const chat = gemModel.startChat({ history: geminiHistory });
          const streamResult = await chat.sendMessageStream(userMessage);

          let fullResponse = "";
          const geminiStream = new ReadableStream({
            async start(controller) {
              const encoder = new TextEncoder();
              try {
                for await (const chunk of streamResult.stream) {
                  const text = chunk.text();
                  if (text) {
                    const cleaned = text.replace(/\*\*/g, "").replace(/###/g, "");
                    fullResponse += cleaned;
                    controller.enqueue(encoder.encode(cleaned));
                  }
                }
                if (fullResponse.trim()) {
                  setCache(lowerMessage, fullResponse);
                  saveToQACache(userMessage, fullResponse);
                }
                controller.close();
              } catch (gemErr) {
                console.error("Gemini stream error:", gemErr.message);
                controller.enqueue(encoder.encode("For direct inquiries, please contact us at office@enfycon.com."));
                controller.close();
              }
            }
          });

          return new Response(geminiStream, {
            status: 200,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        } catch (geminiFail) {
          console.error("Gemini failover failed:", geminiFail.message);
        }
      }
      throw new Error(`Groq status ${response.status} and Gemini failover exhausted.`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let fullResponse = "";

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop(); // Save partial line to buffer

            for (const line of lines) {
              const cleanedLine = line.trim();
              if (!cleanedLine) continue;
              if (cleanedLine === "data: [DONE]") continue;

              if (cleanedLine.startsWith("data: ")) {
                try {
                  const data = JSON.parse(cleanedLine.slice(6));
                  const text = data.choices[0]?.delta?.content || "";
                  if (text) {
                    const cleanedText = text.replace(/\*\*/g, "").replace(/###/g, "");
                    fullResponse += cleanedText;
                    controller.enqueue(encoder.encode(cleanedText));
                  }
                } catch (e) {
                  // Ignore partial parsing errors
                }
              }
            }
          }
          
          if (fullResponse.trim()) {
            setCache(lowerMessage, fullResponse);
            saveToQACache(userMessage, fullResponse);
          }
          controller.close();
        } catch (streamErr) {
          console.error("Groq Stream error:", streamErr.message);
          const fallback = "Enfycon provides AI solutions, GCC Enablement, and Digital Engineering. For detailed help, please email office@enfycon.com or call +1 201.201.7078.";
          controller.enqueue(encoder.encode(fallback));
          controller.close();
        }
      }
    });

    return new Response(stream, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });

  } catch (outerError) {
    // ── Last resort: dynamic knowledge fallback from site data ─────────────
    console.error("Chat API outer error:", outerError.message);

    // Try dynamic extracted site knowledge first
    const dynamicKnowledge = lowerMessage ? getFallbackContext(lowerMessage) : "";
    const fallbackText = dynamicKnowledge ||
      "Enfycon is a global AI & technology company offering GCC Enablement, AI Products (Truefix.ai, iCognito.ai, iVaak.ai), and Digital Engineering Solutions. For immediate assistance, please contact us at office@enfycon.com or call +1 201.201.7078.";

    return new Response(
      createSimulatedStream(fallbackText),
      { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }
}
