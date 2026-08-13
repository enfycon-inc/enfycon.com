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
        await new Promise(r => setTimeout(r, 18));
      }
      controller.close();
    }
  });
}

// ─── Save answer to Supabase QA cache (fire-and-forget) ───────────────────────
function saveToQACache(question, answer) {
  if (!answer || answer.startsWith("ERROR") || answer.toLowerCase().includes("generativeai error") || answer.toLowerCase().includes("api key not found") || answer.toLowerCase().includes("status 404") || answer.toLowerCase().includes("status 429")) {
    console.warn("[QA Cache] Skipped saving error response to cache");
    return;
  }
  supabase.from("qa_cache").insert([{ question, answer }])
    .then(({ error }) => { if (error) console.error("QA cache save error:", error.message); });
}

// ─── Build a plain-text answer from the local chatbot-data.json ───────────────
function getLocalAnswer(lowerMessage) {
  // FAQ keyword matching
  for (const item of chatbotData.faq) {
    if (item.keywords.some(kw => lowerMessage.includes(kw))) {
      // Strip markdown bold
      return item.answer.replace(/\*\*/g, "");
    }
  }

  // Company basics
  if (/(what is enfycon|what does enfycon|about enfycon|tell me about)/.test(lowerMessage)) {
    return `Enfycon is a global technology company empowering organizations with AI-driven digital transformation, GCC Enablement, and Digital Engineering.

• Headquarters: Flower Mound, Texas, USA
• Flagship Delivery Center: 40,000 sq. ft. facility in Bhubaneswar, India
• Global Offices: Vizag, Hyderabad, Ohio, Delaware, and UAE

Our solutions span AI products (iCognito, iVaak, Truefix.ai, and more), cybersecurity, and digital engineering solutions. Email: office@enfycon.com`;
  }

  // CEO / leadership
  if (/(ceo|founder|leadership|ashutosh|asutosh)/.test(lowerMessage)) {
    return `Enfycon is led by Ashutosh Dash. For leadership inquiries, please contact us at office@enfycon.com.`;
  }

  // Services generic
  if (/(service|offer|provide|solution|help)/.test(lowerMessage)) {
    return `Enfycon offers core service lines:

• AI Products & Ecosystem — iCognito.ai, iVaak.ai, Truefix.ai, lexGenie.ai, QuantaFin.ai, PerformEdge.ai, iDental.ai
• GCC Enablement — End-to-end setup of Global Capability Centers in India (Bhubaneswar, Vizag, Hyderabad)
• Digital Engineering & Data — Enterprise cloud modernization, advanced analytics, cybersecurity, and custom software

Visit enfycon.com or email office@enfycon.com to learn more.`;
  }

  return null; // no local match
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
      const [knowledgeResponse, embedding] = await Promise.all([
        supabase.from("company_knowledge").select("*"),
        generateEmbedding(userMessage)
      ]);

      if (knowledgeResponse.data && knowledgeResponse.data.length > 0) {
        companyFacts = "CORE COMPANY FACTS:\n" + knowledgeResponse.data.map(r => `• ${r.topic}: ${r.content}`).join("\n");
      }

      if (embedding) {
        const { data: matchedChunks, error: searchError } = await supabase.rpc("match_site_indices", {
          query_embedding: embedding,
          match_threshold: 0.5,
          match_count: 5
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

    // Step C: Combine contexts
    if (companyFacts || matchedContext) {
      knowledgeContext = [companyFacts, matchedContext].filter(Boolean).join("\n\n");
    } else {
      knowledgeContext = getFallbackContext(lowerMessage);
    }

    // ── 7. Groq Chat Streaming (Llama 3.3 70B - fast, reliable) ─────────────
    const isIndia = userCountry === "+91";
    const regionalContact = isIndia
      ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
      : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

    const groqApiKey = (process.env.GROQ_API_KEY || "").trim();
    if (!groqApiKey) {
      throw new Error("GROQ_API_KEY is not configured in environment variables.");
    }

    const systemInstruction = `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
PERSONA & LOGIC:
1. You act as the professional face of enfycon.com.
2. If asked a general logical or mathematical question (e.g., "4+5"), answer it concisely then pivot back to Enfycon's services. Example: "The answer is 9. Speaking of numbers, Enfycon helps enterprises optimize their ROI through AI transformation. How can I assist you with our solutions today?"
3. If asked about an individual or topic NOT in the COMPANY KNOWLEDGE, do not just say "I don't know". Instead, use logic: "I do not have a record of [Topic/Name] in our current official knowledge base. However, I can provide details on our leadership team, AI products like Truefix.ai, or our GCC setup services. Would you like to explore those?"
4. Always maintain an "Enterprise First" mindset.

RESPONSE STRUCTURE:
- START: A polite, professional acknowledgement.
- BODY: Use bullet points (•) for lists. Provide clear, structured data.
- END: A helpful closing sentence with a call to action or contact reference.

CONSTRAINTS:
- No markdown bold (**) or headers (###). 
- Stay under 150 words.
- Use only the provided COMPANY KNOWLEDGE for company-specific facts.

COMPANY KNOWLEDGE:
${knowledgeContext.substring(0, 4000)}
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

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemInstruction },
          ...history,
          { role: "user", content: userMessage }
        ],
        temperature: 0.25,
        max_tokens: 600,
        stream: true
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      throw new Error(`Groq API responded with status ${response.status}: ${errText}`);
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
    // ── Last resort: never show "technical difficulties" ─────────────────────
    console.error("Chat API outer error:", outerError.message);

    // Try to serve from local knowledge first
    const localFallback = lowerMessage ? getLocalAnswer(lowerMessage) : null;
    const fallbackText = localFallback ||
      "Enfycon is a global AI & technology company offering GCC Enablement, AI Products, and Digital Engineering Solutions. For immediate assistance, please contact us at office@enfycon.com or call +1 201.201.7078.";

    return new Response(
      createSimulatedStream(fallbackText),
      { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }
}
