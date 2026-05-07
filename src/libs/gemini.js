import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.CHATBOT_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateEmbedding(text) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
        const result = await model.embedContent({ content: { role: "user", parts: [{ text: text }] }, outputDimensionality: 768 });
        return result.embedding.values;
    } catch (error) {
        console.error("Error generating embedding:", error);
        throw error;
    }
}

export async function generateBatchEmbeddings(texts, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });
            const result = await model.batchEmbedContents({
                requests: texts.map((t) => ({ content: { role: "user", parts: [{ text: t }] }, outputDimensionality: 768 })),
            });
            return result.embeddings.map((e) => e.values);
        } catch (error) {
            if (error.status === 429 && attempt < maxRetries) {
                console.warn(`[Gemini] Rate limit hit. Retrying in 16 seconds... (Attempt ${attempt} of ${maxRetries})`);
                await new Promise(r => setTimeout(r, 16000));
                continue;
            }
            console.error("Error generating batch embeddings:", error);
            throw error;
        }
    }
}
