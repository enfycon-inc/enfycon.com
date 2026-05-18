const dotenv = require('dotenv');
const path = require('path');

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function testGroq() {
  const apiKey = process.env.GROQ_API_KEY;
  console.log('API Key length:', apiKey ? apiKey.length : 'undefined');
  console.log('API Key prefix:', apiKey ? apiKey.substring(0, 4) : 'N/A');

  if (!apiKey) {
    console.error('GROQ_API_KEY is not set');
    return;
  }

  const payload = {
    model: "llama3-8b-8192",
    messages: [{ role: "user", content: "hi" }],
    max_tokens: 10
  };

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    console.log('Response Status:', response.status);
    console.log('Response Body:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Fetch error:', error);
  }
}

testGroq();
