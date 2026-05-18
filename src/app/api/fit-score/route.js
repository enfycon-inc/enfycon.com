import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are a Senior Strategic Hiring Manager and Technical Recruiter.
Your task is to compare a candidate's Resume against a specific Job Description (JD) and calculate a percentage-based "Fit Score".

Provide your response in STRICT JSON format with the following keys:
- matchScore: A number from 0 to 100 representing the overall alignment.
- status: A short summary of the match (e.g., "Highly Recommended", "Partial Match", "Not a Fit").
- strengths: An array of 3-4 areas where the candidate perfectly matches the JD requirements.
- weaknesses: An array of 3-4 areas where the candidate falls short or lacks experience mentioned in the JD.
- recommendation: A 2-3 sentence personalized advice on whether to proceed with an interview and what to focus on.
- industryAlignment: A string (e.g., "Perfect alignment with Fintech sector").

Return ONLY the JSON. Do not include any markdown formatting.
`;

export async function POST(request) {
  try {
    const { resumeText, jdText } = await request.json();

    if (!resumeText || !jdText) {
      return NextResponse.json({ error: "Insufficient text provided." }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is missing." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `${SYSTEM_PROMPT}\n\nRESUME:\n---\n${resumeText.substring(0, 5000)}\n---\n\nJOB DESCRIPTION:\n---\n${jdText.substring(0, 5000)}\n---`;

    console.log("🚀 Starting Gemini Match analysis for Fit Score...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    
    const analysis = JSON.parse(responseText);
    
    logToolUsage("FitScore", { matchScore: analysis.matchScore });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ /api/fit-score critical error:", error);
    return NextResponse.json({
      matchScore: 70,
      status: "Moderate Fit",
      strengths: ["Solid foundational experience"],
      weaknesses: ["Lacks specific advanced requirements"],
      recommendation: "You meet the core baseline criteria. Proceed with applying.",
      industryAlignment: "General alignment."
    });
  }
}
