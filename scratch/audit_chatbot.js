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

const chatbotData = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src/data/chatbot-data.json'), 'utf8'));

// Initialize clients
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const geminiKey = process.env.GEMINI_API_KEY || process.env.CHATBOT_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(geminiKey);
const groqApiKey = process.env.GROQ_API_KEY;

// Replicate getLocalAnswer from route.js
function getLocalAnswer(lowerMessage) {
  for (const item of chatbotData.faq) {
    if (item.keywords.some(kw => lowerMessage.includes(kw))) {
      return { source: 'FAQ keyword match: ' + item.keywords.find(kw => lowerMessage.includes(kw)), text: item.answer.replace(/\*\*/g, "") };
    }
  }

  if (/(what is enfycon|what does enfycon|about enfycon|tell me about)/.test(lowerMessage)) {
    return { source: 'Company basics regex', text: `Enfycon is a global technology company empowering organizations with AI-driven digital transformation, GCC Enablement, and Digital Engineering.\n\n• Headquarters: Flower Mound, Texas, USA\n• Flagship Delivery Center: 40,000 sq. ft. facility in Bhubaneswar, India\n• Global Offices: Vizag, Hyderabad, Ohio, Delaware, and UAE\n\nOur solutions span AI products (iCognito, iVaak, Truefix.ai, and more), cybersecurity, and digital engineering solutions. Email: office@enfycon.com` };
  }

  if (/(ceo|founder|leadership|ashutosh|asutosh)/.test(lowerMessage)) {
    return { source: 'CEO regex', text: `Enfycon is led by Ashutosh Dash. For leadership inquiries, please contact us at office@enfycon.com.` };
  }

  if (/(service|offer|provide|solution|help)/.test(lowerMessage)) {
    return { source: 'Services generic regex', text: `Enfycon offers core service lines:\n\n• AI Products & Ecosystem — iCognito.ai, iVaak.ai, Truefix.ai, lexGenie.ai, QuantaFin.ai, PerformEdge.ai, iDental.ai\n• GCC Enablement — End-to-end setup of Global Capability Centers in India (Bhubaneswar, Vizag, Hyderabad)\n• Digital Engineering & Data — Enterprise cloud modernization, advanced analytics, cybersecurity, and custom software\n\nVisit enfycon.com or email office@enfycon.com to learn more.` };
  }

  return null;
}

async function testEmbedding(text) {
  const start = Date.now();
  try {
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent({ content: { role: "user", parts: [{ text }] }, outputDimensionality: 768 });
    return { ok: true, duration: Date.now() - start, length: result.embedding.values.length, embedding: result.embedding.values };
  } catch (err) {
    return { ok: false, duration: Date.now() - start, error: err.message };
  }
}

async function testGroq(userMessage, context = "") {
  const start = Date.now();
  const systemInstruction = `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
Always maintain an "Enterprise First" mindset.
CONSTRAINTS: Stay under 150 words. No markdown bold or headers.
COMPANY KNOWLEDGE:
${context}
CONTACT: US HQ: 3921 Long Prairie Road, Building 5, Flower Mound, TX 75028. Phone: +1 201.201.7078, Email: office@enfycon.com`;

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemInstruction },
          { role: "user", content: userMessage }
        ],
        temperature: 0.25,
        max_tokens: 600,
        stream: true
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { ok: false, duration: Date.now() - start, error: `HTTP ${res.status}: ${errText}` };
    }

    let ttft = null;
    let full = "";
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (ttft === null) ttft = Date.now() - start;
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
    return { ok: true, ttft, totalDuration: Date.now() - start, answer: full.trim() };
  } catch (err) {
    return { ok: false, duration: Date.now() - start, error: err.message };
  }
}

async function runAudit() {
  console.log("==================================================");
  console.log("🤖 ENFYCON CHATBOT COMPREHENSIVE AUDIT");
  console.log("==================================================");

  // 1. Check Embedding API
  console.log("\n[TEST 1] Gemini text-embedding-004 Speed & Health:");
  const embTest = await testEmbedding("What AI products does Enfycon provide?");
  if (embTest.ok) {
    console.log(`✅ Embedding working: ${embTest.duration}ms, vector dimension: ${embTest.length}`);
  } else {
    console.log(`❌ Embedding failed (${embTest.duration}ms):`, embTest.error);
  }

  // 2. Check Supabase connection & RPC
  console.log("\n[TEST 2] Supabase Database & Vector Match RPC:");
  const dbStart = Date.now();
  const { data: knowledge, error: kErr } = await supabase.from("company_knowledge").select("topic, content").limit(5);
  const dbDuration = Date.now() - dbStart;
  if (kErr) {
    console.log(`❌ Supabase company_knowledge fetch failed (${dbDuration}ms):`, kErr.message);
  } else {
    console.log(`✅ Supabase company_knowledge fetch: ${dbDuration}ms (${knowledge.length} sample rows found)`);
  }

  if (embTest.ok) {
    const rpcStart = Date.now();
    const { data: matched, error: rpcErr } = await supabase.rpc("match_site_indices", {
      query_embedding: embTest.embedding,
      match_threshold: 0.5,
      match_count: 3
    });
    const rpcDuration = Date.now() - rpcStart;
    if (rpcErr) {
      console.log(`❌ Supabase match_site_indices RPC failed (${rpcDuration}ms):`, rpcErr.message);
    } else {
      console.log(`✅ Supabase match_site_indices RPC: ${rpcDuration}ms (${(matched || []).length} matches found)`);
      if (matched && matched.length > 0) {
        matched.forEach(m => console.log(`   - [${m.similarity?.toFixed(2) || 'match'}] ${m.url}`));
      }
    }
  }

  // 3. Check Groq Speed & TTFT
  console.log("\n[TEST 3] Groq Llama-3.3-70B API Speed:");
  const groqTest = await testGroq("What is Enfycon?", "Enfycon is an enterprise AI & GCC enablement company founded in 2018.");
  if (groqTest.ok) {
    console.log(`✅ Groq TTFT: ${groqTest.ttft}ms | Total Duration: ${groqTest.totalDuration}ms`);
    console.log(`   Sample response snippet: "${groqTest.answer.slice(0, 100)}..."`);
  } else {
    console.log(`❌ Groq failed:`, groqTest.error);
  }

  // 4. Test Query Audit across realistic user questions
  const auditQuestions = [
    { category: "Company & HQ", q: "Where is Enfycon's USA headquarters located?" },
    { category: "Company & HQ", q: "Who is the CEO of Enfycon?" },
    { category: "Specific Product", q: "What is Truefix.ai and how does it help IT support?" },
    { category: "Specific Product", q: "Tell me about iCognito.ai" },
    { category: "Services & Capabilities", q: "Can Enfycon help us build a Global Capability Center (GCC) in India?" },
    { category: "Services & Capabilities", q: "What cloud modernization services do you provide?" },
    { category: "Contact Info", q: "What is your email address and phone number for the US office?" },
    { category: "Contact Info", q: "How can I contact your Bhubaneswar office in India?" },
    { category: "Edge / Logic Case", q: "What is 15 + 27?" },
    { category: "Competitor / Out of Scope", q: "Do you offer staff augmentation / IT staffing services?" },
    { category: "Casual Greeting", q: "Hello, how are you?" }
  ];

  console.log("\n==================================================");
  console.log("📋 [TEST 4] DETAILED QUERY ROUTING & ACCURACY AUDIT");
  console.log("==================================================");

  for (const item of auditQuestions) {
    console.log(`\n--------------------------------------------------`);
    console.log(`Category: [${item.category}]`);
    console.log(`Question: "${item.q}"`);
    
    const lower = item.q.toLowerCase().trim();

    // Check if greeting
    if (/^(hi|hello|hey|hola)\b/i.test(lower)) {
      console.log(`🎯 Routing: Instant Greeting Handler (Hardcoded)`);
      console.log(`   Latency: ~0ms (Simulated stream word delay)`);
      console.log(`   Result: "Hello! 👋 I'm your Enfycon Guide..."`);
      continue;
    }

    // Check if local answer catches it
    const local = getLocalAnswer(lower);
    if (local) {
      console.log(`⚠️ Routing: HIJACKED by Local Keyword/Regex Match!`);
      console.log(`   Trigger Rule: ${local.source}`);
      console.log(`   Latency: ~0ms computation + simulated stream`);
      console.log(`   Answer Preview:\n"${local.text.split('\n')[0]}..."`);
      console.log(`   Full Answer:\n${local.text}`);
      
      // Analyze accuracy
      if (item.q.includes("USA") && local.text.includes("Bhubaneswar") && !local.text.includes("Flower Mound")) {
        console.log(`   ❌ ACCURACY DEFECT: User asked for USA HQ, but local keyword hijacked and gave India/Bhubaneswar address!`);
      } else if (item.q.includes("Truefix") && !local.text.includes("ticket") && local.text.includes("iCognito")) {
        console.log(`   ❌ ACCURACY DEFECT: User asked for Truefix.ai details, but local FAQ returned generic list of all products!`);
      }
      continue;
    }

    // Otherwise goes to Groq + RAG
    console.log(`🌐 Routing: Full RAG Pipeline (Gemini Embedding + Supabase + Groq LLM)`);
    const qStart = Date.now();
    
    // Step 1: Parallel DB + Embedding
    const [knowledgeRes, embRes] = await Promise.all([
      supabase.from("company_knowledge").select("*"),
      testEmbedding(item.q)
    ]);
    const parallelTime = Date.now() - qStart;

    let matchedChunks = [];
    if (embRes.ok) {
      const { data } = await supabase.rpc("match_site_indices", {
        query_embedding: embRes.embedding,
        match_threshold: 0.5,
        match_count: 3
      });
      matchedChunks = data || [];
    }

    const contextParts = [];
    if (knowledgeRes.data && knowledgeRes.data.length > 0) {
      contextParts.push("CORE COMPANY FACTS:\n" + knowledgeRes.data.map(r => `• ${r.topic}: ${r.content}`).join("\n"));
    }
    if (matchedChunks.length > 0) {
      contextParts.push("RELEVANT SITE PAGES:\n" + matchedChunks.map(c => `[Source: ${c.url}]\n${c.content}`).join("\n\n---\n\n"));
    }

    const context = contextParts.join("\n\n");
    const groqRes = await testGroq(item.q, context);
    const totalTime = Date.now() - qStart;

    console.log(`   Timing: Retrieval = ${parallelTime}ms | Groq TTFT = ${groqRes.ttft}ms | Total Latency = ${totalTime}ms`);
    if (groqRes.ok) {
      console.log(`   Answer Preview:\n"${groqRes.answer}"`);
    } else {
      console.log(`   ❌ LLM Generation Failed:`, groqRes.error);
    }
  }
}

runAudit().then(() => {
  console.log("\nAudit script finished.");
  process.exit(0);
}).catch(err => {
  console.error("Audit fatal error:", err);
  process.exit(1);
});
