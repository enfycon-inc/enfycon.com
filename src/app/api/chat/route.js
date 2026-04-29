import { GoogleGenerativeAI } from "@google/generative-ai";
import chatbotData from "@/data/chatbot-data.json";
import supabase from "@/libs/supabase";

// ─── In-memory layer (fast, lives for server lifetime) ────────────────────────
const inMemoryCache = new Map();

// ─── Simulated word-by-word stream (ChatGPT typing effect) ───────────────────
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

// ─── Save answer to Supabase QA cache (fire-and-forget) ──────────────────────
function saveToQACache(question, answer) {
  supabase.from("chat_qa_cache").insert([{ question, answer }])
    .then(({ error }) => { if (error) console.error("QA cache save error:", error); });
}

export async function POST(request) {
  try {
    const { messages, sessionId, userCountry } = await request.json();
    const userMessage = messages[messages.length - 1].content.trim();
    const lowerMessage = userMessage.toLowerCase().trim();

    // ── 1. Save user message to chat history ──────────────────────────────────
    if (sessionId) {
      supabase.from("chat_messages").insert([{
        session_id: sessionId,
        role: "user",
        content: userMessage
      }]).then(({ error }) => { if (error) console.error("User msg save error:", error); });
    }

    // ── 2. Greetings (instant, no DB needed) ──────────────────────────────────
    if (/^(hi|hello|hey|hola)\b/i.test(lowerMessage)) {
      return new Response(
        createSimulatedStream("Hello! 👋 I'm your Enfycon Guide. How can I help you today?"),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 3. In-memory cache hit (fastest, per-restart) ─────────────────────────
    if (inMemoryCache.has(lowerMessage)) {
      return new Response(
        createSimulatedStream(inMemoryCache.get(lowerMessage)),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 4. Supabase QA Cache lookup (persistent across restarts) ─────────────
    const { data: cachedRows } = await supabase
      .from("chat_qa_cache")
      .select("answer")
      .ilike("question", `%${lowerMessage.substring(0, 60)}%`)
      .limit(1);

    if (cachedRows && cachedRows.length > 0 && cachedRows[0].answer) {
      const cached = cachedRows[0].answer;
      inMemoryCache.set(lowerMessage, cached); // warm the in-memory layer too
      return new Response(
        createSimulatedStream(cached),
        { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
      );
    }

    // ── 5. Load company_knowledge from Supabase ───────────────────────────────
    let knowledgeRows = [];
    let knowledgeContext = "";
    try {
      const { data } = await supabase.from("company_knowledge").select("*");
      if (data && data.length > 0) {
        knowledgeRows = data;
        knowledgeContext = data.map(r => `${r.topic}: ${r.content}`).join("\n");
      } else {
        knowledgeContext = JSON.stringify(chatbotData);
      }
    } catch (e) {
      knowledgeContext = JSON.stringify(chatbotData);
    }

    // ── 6. Local Knowledge Matcher (Bypasses Gemini API completely) ───────────
    const keywordMap = [
      { keywords: ["product", "icognito", "idental", "lexgenie", "quantafin", "performedge", "ai product"], topicMatch: "product" },
      { keywords: ["service", "what do", "what does", "what is enfycon", "what enfycon", "what are", "offerings", "provide", "provides"], topicMatch: "service" },
      { keywords: ["contact", "phone", "email", "address", "office", "location", "reach"], topicMatch: "contact" },
      { keywords: ["ceo", "founder", "leadership", "leader", "head", "asutosh"], topicMatch: "leadership" },
      { keywords: ["gcc", "global capability", "gcc enablement"], topicMatch: "gcc" },
      { keywords: ["cybersecurity", "security", "cyber"], topicMatch: "cybersecurity" },
      { keywords: ["staffing", "hiring", "recruitment", "it staffing"], topicMatch: "staffing" },
    ];

    for (const { keywords, topicMatch } of keywordMap) {
      const matched = keywords.some(kw => lowerMessage.includes(kw));
      if (matched) {
        const row = knowledgeRows.find(r => r.topic.toLowerCase().includes(topicMatch));
        if (row && row.content) {
          // Save this to both caches for next time
          inMemoryCache.set(lowerMessage, row.content);
          saveToQACache(userMessage, row.content);
          return new Response(
            createSimulatedStream(row.content),
            { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
          );
        }
      }
    }

    // ── 7. Fallback: Call Gemini API ──────────────────────────────────────────
    const isIndia = userCountry === "+91";
    const regionalContact = isIndia
      ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
      : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

    const apiKey = process.env.CHATBOT_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-lite",
      generationConfig: { temperature: 0.2, maxOutputTokens: 800 },
      systemInstruction: `You are the "Enfycon Guide", a professional AI assistant for Enfycon.com.
GUIDELINES:
1. Only answer questions about Enfycon, its services, and products.
2. For off-topic queries reply: "I am sorry, I am here to help with Enfycon's business services only."
3. No markdown bold (**). Use bullet points (•) only.
4. Keep answers under 80 words.
CONTEXT:
${knowledgeContext.substring(0, 3500)}
Contact: ${regionalContact}`
    });

    let history = messages.slice(0, -1).map(m => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));
    while (history.length > 0 && history[0].role !== "user") history.shift();

    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(userMessage);

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        let fullResponse = "";
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              const cleaned = text.replace(/\*\*/g, "").replace(/###/g, "");
              fullResponse += cleaned;
              controller.enqueue(encoder.encode(cleaned));
            }
          }
          // Save AI response to BOTH caches
          if (fullResponse.trim()) {
            inMemoryCache.set(lowerMessage, fullResponse);
            saveToQACache(userMessage, fullResponse);
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      }
    });

    return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });

  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(
      createSimulatedStream("I'm sorry, I am experiencing technical difficulties. Please email office@enfycon.com for assistance."),
      { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }
}
