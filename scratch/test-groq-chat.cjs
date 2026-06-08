const fs = require("fs");
const path = require("path");

// Simple .env.local parser
function loadEnvLocal() {
    const envPath = path.join(__dirname, "../.env.local");
    if (!fs.existsSync(envPath)) {
        console.warn(".env.local not found");
        return;
    }
    const content = fs.readFileSync(envPath, "utf-8");
    content.split("\n").forEach(line => {
        const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
        if (match) {
            const key = match[1];
            let value = match[2] || "";
            if (value.startsWith('"') && value.endsWith('"')) {
                value = value.substring(1, value.length - 1);
            } else if (value.startsWith("'") && value.endsWith("'")) {
                value = value.substring(1, value.length - 1);
            }
            process.env[key] = value.trim();
        }
    });
}

loadEnvLocal();

const groqApiKey = (process.env.GROQ_API_KEY || "").trim();
if (!groqApiKey) {
    console.error("❌ GROQ_API_KEY is missing from .env.local");
    process.exit(1);
}

async function runTest() {
    const userMessage = "Who is the CEO of Enfycon?";
    const systemInstruction = `You are the "Enfycon Guide", a sophisticated Enterprise AI Assistant.
PERSONA & LOGIC:
1. You act as the professional face of enfycon.com.
2. If asked a general logical or mathematical question (e.g., "4+5"), answer it concisely then pivot back to Enfycon's services.
3. If asked about an individual or topic NOT in the COMPANY KNOWLEDGE, do not just say "I don't know". Instead, use logic.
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
• CEO: Ashutosh Dash is the CEO and Founder of Enfycon.
• Founding: Enfycon was founded in 2018.
• Overview: Enfycon is a global technology company empowering organizations.
CONTACT: US HQ: +1 201.201.7078, Email: office@enfycon.com`;

    console.log("🚀 Testing Groq SSE Chat Streaming...");
    console.log(`Payload: model='llama-3.3-70b-versatile', question='${userMessage}'\n`);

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
                    { role: "user", content: userMessage }
                ],
                temperature: 0.25,
                max_tokens: 600,
                stream: true
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Groq API responded with status ${response.status}: ${errText}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let fullResponse = "";

        process.stdout.write("AI Streamed Response: ");

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop();

            for (const line of lines) {
                const cleanedLine = line.trim();
                if (!cleanedLine) continue;
                if (cleanedLine === "data: [DONE]") continue;

                if (cleanedLine.startsWith("data: ")) {
                    try {
                        const data = JSON.parse(cleanedLine.slice(6));
                        const text = data.choices[0]?.delta?.content || "";
                        if (text) {
                            const cleanedText = text.replace(/\*\*/g, "").replace(/###/g, "");
                            fullResponse += cleanedText;
                            process.stdout.write(cleanedText);
                        }
                    } catch (e) {
                        // ignore parsing error
                    }
                }
            }
        }
        console.log("\n\n✅ Streaming successfully completed!");
        console.log(`Total Response Length: ${fullResponse.length} characters`);
    } catch (e) {
        console.error("\n❌ Streaming test failed:", e.message);
    }
}

runTest();
