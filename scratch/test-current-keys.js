import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const key1 = process.env.GEMINI_API_KEY;
const key2 = process.env.CHATBOT_GEMINI_API_KEY;

console.log("GEMINI_API_KEY:", key1 ? "present" : "missing");
console.log("CHATBOT_GEMINI_API_KEY:", key2 ? "present" : "missing");

async function testEmbedding(key, name) {
    if (!key) {
        console.log(`[${name}] Skipped - no key`);
        return;
    }
    const genAI = new GoogleGenerativeAI(key);
    try {
        console.log(`[${name}] Testing gemini-embedding-001...`);
        const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
        const result = await model.embedContent({ content: { role: "user", parts: [{ text: "Hello world" }] }, outputDimensionality: 768 });
        console.log(`[${name}] Embedding success! Length: ${result.embedding.values.length}`);
    } catch (e) {
        console.error(`[${name}] Embedding failed:`, e.message);
    }
}

async function testChat(key, name) {
    if (!key) {
        console.log(`[${name}] Skipped - no key`);
        return;
    }
    const genAI = new GoogleGenerativeAI(key);
    try {
        console.log(`[${name}] Testing gemini-3.5-flash...`);
        const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
        const result = await model.generateContent("Say 'Success'");
        console.log(`[${name}] Chat success! Response: ${result.response.text().trim()}`);
    } catch (e) {
        console.error(`[${name}] Chat failed:`, e.message);
    }
}

async function run() {
    console.log("--- Testing Key 1 (GEMINI_API_KEY) ---");
    await testEmbedding(key1, "GEMINI_API_KEY");
    await testChat(key1, "GEMINI_API_KEY");

    console.log("\n--- Testing Key 2 (CHATBOT_GEMINI_API_KEY) ---");
    await testEmbedding(key2, "CHATBOT_GEMINI_API_KEY");
    await testChat(key2, "CHATBOT_GEMINI_API_KEY");
}

run();
