const fs = require('fs');
const path = require('path');

function getEnvVar(name) {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return undefined;
  const content = fs.readFileSync(envPath, 'utf8');
  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith(`${name}=`)) {
      return line.split('=')[1].trim();
    }
  }
  return undefined;
}

async function testGroq() {
  const apiKey = getEnvVar('GROQ_API_KEY');
  console.log('API Key length:', apiKey ? apiKey.length : 'undefined');
  console.log('API Key prefix:', apiKey ? apiKey.substring(0, 7) : 'N/A');

  if (!apiKey) {
    console.error('GROQ_API_KEY is not found in .env.local');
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
