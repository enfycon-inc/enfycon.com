import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are an expert AI Interviewer for Enfycon. Your objective is to help candidates practice for their dream roles.

If the action is "generate":
- Create 5 high-quality, role-specific interview questions for the provided role.
- Include a mix of behavioral (STAR method) and technical questions.
- Return ONLY a JSON array of strings (the questions) under the key "questions". Example: {"questions": ["Q1", "Q2"]}

If the action is "evaluate":
- Evaluate the provided candidate responses to the interview questions.
- Provide a score (0-100), detailed feedback on confidence/clarity, and "Ideal Answers" for each question where they could improve.
- Return a JSON object with: 
  - overallScore: number
  - feedback: string
  - confidenceLevel: string (e.g., "High", "Needs Practice")
  - technicalAccuracy: string
  - improvements: array of strings
  - idealAnswers: array of strings (one per question)

Return ONLY the JSON. No markdown formatting.
`;

export async function POST(request) {
  try {
    const { action, role, transcript } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is missing." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    if (action === "generate") {
      const prompt = `${SYSTEM_PROMPT}\n\nRole: ${role}\nAction: generate questions.`;
      console.log(`🚀 Generating interview questions via Gemini...`);
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
      const analysis = JSON.parse(text);
      
      logToolUsage("InterviewSimulator_Generate", { role });
      return NextResponse.json({ questions: analysis.questions || [] });
    }

    if (action === "evaluate") {
      const prompt = `${SYSTEM_PROMPT}\n\nRole: ${role}\nAction: evaluate responses.\n\nTranscript: ${JSON.stringify(transcript)}`;
      console.log(`🚀 Evaluating interview performance via Gemini...`);
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
      const analysis = JSON.parse(text);
      
      logToolUsage("InterviewSimulator_Evaluate", { role, score: analysis.overallScore });
      return NextResponse.json(analysis);
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });

  } catch (error) {
    console.error("❌ /api/interview critical error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
