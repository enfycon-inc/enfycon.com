const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { createClient } = require('@supabase/supabase-js');

// 1. Load .env.local
const envContent = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
    const [k, ...v] = trimmed.split('=');
    process.env[k.trim()] = v.join('=').trim().replace(/^["']|["']$/g, '');
  }
});

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
const genAI = new GoogleGenerativeAI(process.env.CHATBOT_GEMINI_API_KEY || process.env.GEMINI_API_KEY);
const groqApiKey = process.env.GROQ_API_KEY;

async function testFullPipeline(query, country = '+1') {
  console.log(`\n========================================`);
  console.log(`Testing Query: "${query}" (Region: ${country})`);
  console.log(`========================================`);
  const t0 = Date.now();

  // 1. Embedding
  const embModel = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
  const embRes = await embModel.embedContent({
    content: { role: "user", parts: [{ text: query }] },
    outputDimensionality: 768
  });
  const tEmb = Date.now() - t0;
  console.log(`⏱️ Embedding (gemini-embedding-001): ${tEmb}ms`);

  // 2. Parallel Supabase search & company facts
  const t1 = Date.now();
  const [knowledgeRes, searchRes] = await Promise.all([
    supabase.from("company_knowledge").select("*"),
    supabase.rpc("match_site_indices", {
      query_embedding: embRes.embedding.values,
      match_threshold: 0.3,
      match_count: 3
    })
  ]);
  const tDb = Date.now() - t1;
  console.log(`⏱️ DB & Vector RPC: ${tDb}ms | Matched pages: ${(searchRes.data || []).length}`);

  let companyFacts = "";
  if (knowledgeRes.data && knowledgeRes.data.length > 0) {
    companyFacts = "CORE COMPANY FACTS:\n" + knowledgeRes.data.map(r => `• ${r.topic}: ${r.content}`).join("\n");
  }

  let matchedContext = "";
  if (searchRes.data && searchRes.data.length > 0) {
    matchedContext = "RELEVANT SITE PAGES:\n" + searchRes.data.map(chunk => `[Source: ${chunk.url}]\n${chunk.content.substring(0, 400)}`).join("\n\n---\n\n");
  }

  const knowledgeContext = [companyFacts, matchedContext].filter(Boolean).join("\n\n");

  // 3. Groq Streaming
  const regionalContact = country === "+91"
    ? "India Office: N4/345, IRC Village, Bhubaneswar, Odisha 751015. Phone: +91 674 351 3070, Email: odc@enfycon.com"
    : "US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com";

  const systemInstruction = `You are the "Enfycon Guide", a professional enterprise AI assistant for enfycon.com.
Always maintain an enterprise-first, helpful mindset.
CONSTRAINTS:
- Keep responses concise (under 150 words).
- No markdown bold (**) or headers (###).
- Use bullet points (•) for lists where helpful.
- Answer accurately based ONLY on the provided COMPANY KNOWLEDGE. If a question is about numbers/math or greeting, answer politely then connect to Enfycon services.
COMPANY KNOWLEDGE:
${knowledgeContext.substring(0, 4000)}
REGIONAL CONTACT:
${regionalContact}`;

  const t2 = Date.now();
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${groqApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: query }
      ],
      temperature: 0.2,
      max_tokens: 400,
      stream: true
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error(`❌ Groq error (${res.status}):`, errText);
    return;
  }

  let ttft = null;
  let fullAnswer = "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (ttft === null) ttft = Date.now() - t2;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("data: ") && trimmed !== "data: [DONE]") {
        try {
          const data = JSON.parse(trimmed.slice(6));
          fullAnswer += data.choices[0]?.delta?.content || "";
        } catch (_) {}
      }
    }
  }

  const tTotal = Date.now() - t0;
  console.log(`⏱️ Groq TTFT (Time to first token): ${ttft}ms | Total Pipeline Duration: ${tTotal}ms`);
  console.log(`🤖 Answer Output:\n${fullAnswer.trim()}`);
}

async function runTests() {
  await testFullPipeline("Where is your USA headquarters and who leads Enfycon?");
  await testFullPipeline("Tell me about Truefix.ai and how it works");
  await testFullPipeline("What is your contact email and phone number for the US office?", "+1");
  await testFullPipeline("What is your contact details in India?", "+91");
  await testFullPipeline("What GCC enablement services do you offer?");
}

runTests();
