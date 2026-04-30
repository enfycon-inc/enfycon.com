import { GoogleGenerativeAI } from "@google/generative-ai";
import chatbotData from "@/data/chatbot-data.json";
import supabase from "@/libs/supabase";
import { getFallbackContext } from "@/data/chatbotFallback";


// ─── In-memory QA cache (lives for server lifetime) ───────────────────────────
const inMemoryCache = new Map();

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
    return `Enfycon is a global technology company empowering organizations with AI-driven digital transformation, GCC Enablement, and IT Staffing.

• Headquarters: Flower Mound, Texas, USA
• Flagship Delivery Center: 40,000 sq. ft. facility in Bhubaneswar, India
• Additional offices in Hyderabad and Dubai

Our solutions span AI products (iCognito, iVaak, Truefix.ai, and more), cybersecurity, and elite technology staffing. Email: office@enfycon.com`;
  }

  // CEO / leadership
  if (/(ceo|founder|leadership|ashutosh|asutosh)/.test(lowerMessage)) {
    return `Enfycon is led by Ashutosh Dash. For leadership inquiries, please contact us at office@enfycon.com.`;
  }

  // Services generic
  if (/(service|offer|provide|solution|help)/.test(lowerMessage)) {
    return `Enfycon offers three core service lines:

• AI Products & Ecosystem — iCognito.ai, iVaak.ai, Truefix.ai, lexGenie.ai, QuantaFin.ai, PerformEdge.ai, iDental.ai
• GCC Enablement — End-to-end setup of Global Capability Centers in India
• IT Staffing — US technology hiring with 24-48h turnaround, offshore teams saving up to 60% in costs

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

    // ── 4. Supabase QA Cache lookup ──────────────────────────────────────────
    try {
      const { data: cachedRows } = await supabase
        .from("qa_cache")
        .select("answer")
        .ilike("question", `%${lowerMessage.substring(0, 60)}%`)
        .limit(1);

      if (cachedRows && cachedRows.length > 0 && cachedRows[0].answer) {
        const cached = cachedRows[0].answer;
        inMemoryCache.set(lowerMessage, cached);
        return new Response(
          createSimulatedStream(cached),
          { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    } catch (_) {
      // Supabase down — continue
    }

    // ── 5. Load company_knowledge from Supabase ──────────────────────────────
    let knowledgeContext = "";
    try {
      const { data, error } = await supabase.from("company_knowledge").select("*");
      if (error) throw error;
      if (data && data.length > 0) {
        knowledgeContext = data.map(r => `${r.topic}: ${r.content}`).join("\n");

        // ── 5a. Direct keyword → topic match ──────────────────────────────
        const keywordMap = [
          { keywords: ["product", "icognito", "idental", "lexgenie", "quantafin", "performedge", "ivaak", "truefix", "iwac", "ai product", "ai ecosystem"], topicMatch: "product" },
          { keywords: ["service", "what do", "what does", "what is enfycon", "what enfycon", "what are", "offerings", "provide", "provides"], topicMatch: "service" },
          { keywords: ["contact", "phone", "email", "address", "office", "location", "reach"], topicMatch: "contact" },
          { keywords: ["ceo", "founder", "leadership", "leader", "head", "ashutosh", "asutosh"], topicMatch: "leadership" },
          { keywords: ["gcc", "global capability", "gcc enablement"], topicMatch: "gcc" },
          { keywords: ["cybersecurity", "security", "cyber"], topicMatch: "cybersecurity" },
          { keywords: ["staffing", "hiring", "recruitment", "it staffing"], topicMatch: "staffing" },
        ];

        for (const { keywords, topicMatch } of keywordMap) {
          if (keywords.some(kw => lowerMessage.includes(kw))) {
            const row = data.find(r => r.topic.toLowerCase().includes(topicMatch));
            if (row && row.content) {
              inMemoryCache.set(lowerMessage, row.content);
              saveToQACache(userMessage, row.content);
              return new Response(
                createSimulatedStream(row.content),
                { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
              );
            }
          }
        }
      } else {
        console.warn("company_knowledge empty in Supabase, using fallback");
        knowledgeContext = getFallbackContext(lowerMessage);
      }
    } catch (err) {
      console.warn("Supabase fetch failed, using fallback:", err.message);
      knowledgeContext = getFallbackContext(lowerMessage);
    }

    // ── 6. Try local knowledge base before hitting Gemini ───────────────────
    const localAnswer = getLocalAnswer(lowerMessage);
    if (localAnswer) {
      inMemoryCache.set(lowerMessage, localAnswer);
      saveToQACache(userMessage, localAnswer);
      return new Response(
        createSimulatedStream(localAnswer),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 7. Gemini 2.0 Flash (fast, reliable) ────────────────────────────────
    const isIndia = userCountry === "+91";
    const regionalContact = isIndia
      ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
      : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

    const apiKey = process.env.CHATBOT_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: { temperature: 0.25, maxOutputTokens: 600 },
      systemInstruction: `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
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
CONTACT: ${regionalContact}`
    });

    let history = request.body ? [] : [];
    try {
      const { messages: allMessages } = await request.clone().json();
      history = allMessages.slice(0, -1).map(m => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));
      while (history.length > 0 && history[0].role !== "user") history.shift();
    } catch (_) {
      history = [];
    }

    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(userMessage);

    let fullResponse = "";
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              const cleaned = text.replace(/\*\*/g, "").replace(/###/g, "");
              fullResponse += cleaned;
              controller.enqueue(encoder.encode(cleaned));
            }
          }
          if (fullResponse.trim()) {
            inMemoryCache.set(lowerMessage, fullResponse);
            saveToQACache(userMessage, fullResponse);
          }
          controller.close();
        } catch (streamErr) {
          console.error("Stream error:", streamErr.message);
          // Send a graceful fallback inside the stream instead of crashing
          const fallback = "Enfycon provides AI solutions, GCC Enablement, and IT Staffing. For detailed help, please email office@enfycon.com or call +1 201.201.7078.";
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
      "Enfycon is a global AI & technology company offering GCC Enablement, AI Products, and IT Staffing solutions. For immediate assistance, please contact us at office@enfycon.com or call +1 201.201.7078.";

    return new Response(
      createSimulatedStream(fallbackText),
      { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }
}
