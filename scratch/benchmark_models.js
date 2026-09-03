const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const envContent = fs.readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');
let groqKey = '';
let geminiKey = '';
let chatbotGeminiKey = '';

envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed.startsWith('GROQ_API_KEY=')) groqKey = trimmed.slice('GROQ_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
  if (trimmed.startsWith('GEMINI_API_KEY=')) geminiKey = trimmed.slice('GEMINI_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
  if (trimmed.startsWith('CHATBOT_GEMINI_API_KEY=')) chatbotGeminiKey = trimmed.slice('CHATBOT_GEMINI_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
});

async function testEmbeddingWithModel(modelName) {
  const genAI = new GoogleGenerativeAI(chatbotGeminiKey || geminiKey);
  const start = Date.now();
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.embedContent({
      content: { role: "user", parts: [{ text: "What AI products does Enfycon offer?" }] },
      outputDimensionality: 768
    });
    console.log(`✅ ${modelName}: SUCCESS in ${Date.now() - start}ms, dim: ${result.embedding.values.length}`);
    return result.embedding.values;
  } catch (e) {
    console.log(`❌ ${modelName}: FAILED in ${Date.now() - start}ms:`, e.message);
    return null;
  }
}

async function testGroqModel(modelName) {
  const start = Date.now();
  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelName,
        messages: [
          { role: "system", content: "You are a helpful assistant. Keep it concise." },
          { role: "user", content: "What is Enfycon?" }
        ],
        max_tokens: 150
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.log(`❌ Groq ${modelName}: FAILED (${Date.now() - start}ms):`, data.error?.message);
    } else {
      console.log(`✅ Groq ${modelName}: SUCCESS in ${Date.now() - start}ms!`);
      console.log(`   Reply: "${data.choices[0]?.message?.content?.slice(0, 80)}..."`);
    }
  } catch (e) {
    console.log(`❌ Groq ${modelName} error:`, e.message);
  }
}

async function testGeminiChatModel(modelName) {
  const genAI = new GoogleGenerativeAI(chatbotGeminiKey || geminiKey);
  const start = Date.now();
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("What is Enfycon? Answer in 1 sentence.");
    console.log(`✅ Gemini ${modelName}: SUCCESS in ${Date.now() - start}ms!`);
    console.log(`   Reply: "${result.response.text().trim().slice(0, 80)}..."`);
  } catch (e) {
    console.log(`❌ Gemini ${modelName} error:`, e.message);
  }
}

async function run() {
  console.log("--- Testing Embedding Models ---");
  await testEmbeddingWithModel("gemini-embedding-001");
  await testEmbeddingWithModel("gemini-embedding-2-preview");

  console.log("\n--- Testing Groq Models ---");
  await testGroqModel("openai/gpt-oss-120b");
  await testGroqModel("openai/gpt-oss-20b");
  await testGroqModel("qwen/qwen3.8-27b");
  await testGroqModel("groq/compound");

  console.log("\n--- Testing Gemini Chat Models ---");
  await testGeminiChatModel("gemini-2.5-flash");
  await testGeminiChatModel("gemini-flash-lite-latest");
}

run();
