import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.CHATBOT_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateEmbedding(text) {
    try {
        const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
        const result = await model.embedContent(text);
        return result.embedding.values;
    } catch (error) {
        console.error("Error generating embedding:", error);
        throw error;
    }
}

export async function generateBatchEmbeddings(texts) {
    try {
        const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
        const result = await model.batchEmbedContents({
            requests: texts.map((t) => ({ content: { role: "user", parts: [{ text: t }] } })),
        });
        return result.embeddings.map((e) => e.values);
    } catch (error) {
        console.error("Error generating batch embeddings:", error);
        throw error;
    }
}
