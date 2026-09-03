const fs = require('fs');
const path = require('path');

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

async function checkGroq() {
  console.log('=== Checking Groq API ===');
  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${groqKey}` }
    });
    const data = await res.json();
    if (data.error) {
      console.log('Groq error:', data.error);
    } else {
      console.log('Available Groq models:');
      (data.data || []).forEach(m => console.log(' -', m.id));
    }
  } catch (e) {
    console.log('Groq fetch error:', e.message);
  }
}

async function checkGemini(key, label) {
  console.log(`\n=== Checking Gemini (${label}) ===`);
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
    const data = await res.json();
    if (data.error) {
      console.log(`${label} error:`, data.error);
    } else {
      const models = data.models || [];
      console.log(`${label} total models:`, models.length);
      const embedModels = models.filter(m => m.supportedGenerationMethods.includes('embedContent'));
      console.log('Embedding models:');
      embedModels.forEach(m => console.log(' -', m.name));
      const chatModels = models.filter(m => m.supportedGenerationMethods.includes('generateContent'));
      console.log('Content models (first 10):');
      chatModels.slice(0, 10).forEach(m => console.log(' -', m.name));
    }
  } catch (e) {
    console.log(`${label} error:`, e.message);
  }
}

async function run() {
  await checkGroq();
  await checkGemini(geminiKey, 'GEMINI_API_KEY');
  if (chatbotGeminiKey && chatbotGeminiKey !== geminiKey) {
    await checkGemini(chatbotGeminiKey, 'CHATBOT_GEMINI_API_KEY');
  }
}

run();
