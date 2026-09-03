const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { createClient } = require('@supabase/supabase-js');

// Load .env.local
const envContent = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
    const [k, ...v] = trimmed.split('=');
    process.env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
  }
});

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const geminiKey = process.env.GEMINI_API_KEY || process.env.CHATBOT_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(geminiKey);
const groqApiKey = process.env.GROQ_API_KEY;

// Replicate updated getLocalAnswer from route.js
function getLocalAnswer(lowerMessage) {
  if (/^(what is enfycon|about enfycon|who is enfycon)\??$/i.test(lowerMessage)) {
    return `Enfycon is a global technology company empowering organizations with AI-driven digital transformation, GCC Enablement, and Digital Engineering.

• Headquarters: Flower Mound, Texas, USA
• Flagship Delivery Center: 40,000 sq. ft. facility in Bhubaneswar, India
• Global Offices: Vizag, Hyderabad, Ohio, Delaware, and UAE

Our solutions span AI products (iCognito, iVaak, Truefix.ai, and more), cybersecurity, and digital engineering solutions. Email: office@enfycon.com`;
  }

  if (/^(who is (the )?(ceo|founder|leader)|who leads enfycon)\??$/i.test(lowerMessage)) {
    return `Enfycon is led by Founder & CEO Ashutosh Dash. For leadership inquiries, please contact us at office@enfycon.com.`;
  }

  return null;
}

async function simulateChatRequest(userMessage, country = "+1") {
  const t0 = Date.now();
  const lowerMessage = userMessage.toLowerCase().trim();

  // 1. Greeting
  if (/^(hi|hello|hey|hola)\b/i.test(lowerMessage)) {
    return {
      type: "Greeting",
      latency: Date.now() - t0,
      answer: "Hello! 👋 I'm your Enfycon Guide. Ask me anything about our services, products, or GCC solutions — I'm here to help!"
    };
  }

  // 2. Local answer
  const localAnswer = getLocalAnswer(lowerMessage);
  if (localAnswer) {
    return {
      type: "Local Fast Match",
      latency: Date.now() - t0,
      answer: localAnswer
    };
  }

  // 3. RAG with Promise.allSettled
  let companyFacts = "";
  let matchedContext = "";

  const [knowledgeSettled, embeddingSettled] = await Promise.allSettled([
    supabase.from("company_knowledge").select("*"),
    (async () => {
      const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
      const res = await model.embedContent({ content: { role: "user", parts: [{ text: userMessage }] }, outputDimensionality: 768 });
      return res.embedding.values;
    })()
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

  let knowledgeContext = [matchedContext, companyFacts].filter(Boolean).join("\n\n");

  const isIndia = country === "+91";
  const regionalContact = isIndia
    ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
    : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

  const systemInstruction = `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
PERSONA & LOGIC:
1. You act as the professional face of enfycon.com.
2. If asked a general logical or mathematical question (e.g., "4+5"), answer it concisely then pivot back to Enfycon's services.
3. If asked about an individual or topic NOT in the COMPANY KNOWLEDGE, do not just say "I don't know". Instead, use logic.
4. Always maintain an "Enterprise First" mindset.
CONSTRAINTS:
- No markdown bold (**) or headers (###). 
- Stay under 150 words.
- Use only the provided COMPANY KNOWLEDGE for company-specific facts.
COMPANY KNOWLEDGE:
${knowledgeContext.substring(0, 25000)}
CONTACT: ${regionalContact}`;

  const tApiStart = Date.now();
  let res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${groqApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: userMessage }
      ],
      temperature: 0.25,
      max_tokens: 400,
      stream: true
    }),
  });

  if (!res.ok) {
    res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: userMessage }
        ],
        temperature: 0.25,
        max_tokens: 400,
        stream: true
      }),
    });
  }

  let ttft = null;
  let full = "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (ttft === null) ttft = Date.now() - tApiStart;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("data: ") && trimmed !== "data: [DONE]") {
        try {
          const data = JSON.parse(trimmed.slice(6));
          full += data.choices[0]?.delta?.content || "";
        } catch (_) {}
      }
    }
  }

  return {
    type: "Full RAG + Groq Streaming",
    ttft,
    totalDuration: Date.now() - t0,
    answer: full.trim()
  };
}

async function runVerification() {
  const tests = [
    { name: "Specific Product (Truefix.ai)", q: "What is Truefix.ai and how does it help IT support?", country: "+1" },
    { name: "Specific Product (iCognito.ai)", q: "Tell me about iCognito.ai", country: "+1" },
    { name: "Company USA Headquarters", q: "Where is Enfycon's USA headquarters located?", country: "+1" },
    { name: "US Contact Email / Phone (Was hijacked by 'ai')", q: "What is your contact email address and phone for the US office?", country: "+1" },
    { name: "India Office Contact", q: "What is your contact details for Bhubaneswar in India?", country: "+91" },
    { name: "Services (Was hijacked by 'help')", q: "Can you help me migrate our enterprise to AWS?", country: "+1" },
    { name: "GCC Enablement", q: "How can Enfycon help us set up a Global Capability Center?", country: "+1" },
    { name: "Logic / Math Test", q: "What is 15 + 27?", country: "+1" },
    { name: "Instant Greeting", q: "Hello!", country: "+1" }
  ];

  console.log("==================================================");
  console.log("🚀 VERIFYING FIXED CHATBOT PIPELINE");
  console.log("==================================================");

  for (const t of tests) {
    console.log(`\n--------------------------------------------------`);
    console.log(`TEST: [${t.name}]`);
    console.log(`Query: "${t.q}"`);
    try {
      const res = await simulateChatRequest(t.q, t.country);
      console.log(`✅ Mode: ${res.type} | Total Time: ${res.totalDuration || res.latency}ms ${res.ttft ? `(TTFT: ${res.ttft}ms)` : ''}`);
      console.log(`🤖 Output Preview:\n${res.answer.substring(0, 200)}...`);
    } catch (e) {
      console.error(`❌ FAILED:`, e.message);
    }
  }

  console.log("\n==================================================");
  console.log("✅ Verification finished.");
  console.log("==================================================");
}

runVerification();
