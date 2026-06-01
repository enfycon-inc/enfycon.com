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

export async function generateGeminiResponse(systemPrompt, userPrompt, jsonMode = true) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured in environment variables.");
    }

    try {
        const model = genAI.getGenerativeModel({ 
            model: "gemini-3.5-flash",
            generationConfig: {
                responseMimeType: jsonMode ? "application/json" : "text/plain",
            }
        });

        const prompt = `${systemPrompt}\n\nUSER PROMPT:\n${userPrompt}`;
        
        console.log("🚀 Calling Gemini API...");
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        if (jsonMode) {
            try {
                // Gemini sometimes wraps JSON in markdown blocks even with mimeType
                const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();
                return JSON.parse(cleanText);
            } catch (e) {
                console.error("Failed to parse Gemini response as JSON:", text);
                throw new Error("The AI returned an invalid JSON format.");
            }
        }

        return text;
    } catch (error) {
        console.error("Gemini Helper Error:", error);
        throw error;
    }
}
