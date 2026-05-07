import { GoogleGenerativeAI } from "@google/generative-ai";
const apiKey = process.env.GEMINI_API_KEY || process.env.CHATBOT_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
    const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
    try {
        console.log("Trying single embed...");
        const result = await model.embedContent({ content: { role: "user", parts: [{ text: "Hello world" }] }, outputDimensionality: 768 });
        console.log("Single ok. Length:", result.embedding.values.length);
    } catch (e) {
        console.error("Single failed:", e);
    }

    try {
        console.log("Trying batch embed...");
        const result = await model.batchEmbedContents({
            requests: [
                { content: { role: "user", parts: [{ text: "Hello" }] }, outputDimensionality: 768 },
                { content: { role: "user", parts: [{ text: "World" }] }, outputDimensionality: 768 }
            ]
        });
        console.log("Batch ok. Length:", result.embeddings[0].values.length);
    } catch (e) {
        console.error("Batch failed:", e);
    }
}
run();
