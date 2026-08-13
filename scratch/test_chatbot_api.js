const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const parts = trimmed.split('=');
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim().replace(/^["']|["']$/g, '');
      if (key && val) {
        process.env[key] = val;
      }
    }
  });
}

const groqApiKey = (process.env.GROQ_API_KEY || "").trim();

async function testChatbotResponse(query) {
  console.log(`\nTesting Chatbot Query: "${query}"`);
  
  const systemInstruction = `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
Always maintain an "Enterprise First" mindset.
CONSTRAINTS: Stay under 150 words. No markdown bold or headers.`;

  try {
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
          { role: "user", content: query }
        ],
        temperature: 0.25,
        max_tokens: 300
      }),
    });

    if (!response.ok) {
      console.error(`❌ Chatbot test failed with HTTP ${response.status}`);
      return false;
    }

    const data = await response.json();
    const reply = data.choices[0]?.message?.content;
    console.log(`✅ Chatbot Answer:`, reply);
    return true;
  } catch (err) {
    console.error(`❌ Chatbot test error:`, err.message);
    return false;
  }
}

async function runChatbotAudit() {
  await testChatbotResponse("What are your global office locations?");
  await testChatbotResponse("Tell me about iCognito.ai and Truefix.ai");
}

runChatbotAudit();
