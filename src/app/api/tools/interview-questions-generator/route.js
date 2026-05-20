import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are an elite Senior Technical Recruiter and Interview Coach.
Your task is to generate a comprehensive, highly relevant set of interview questions based on the provided Job Title, Skills, and Experience Level.

OUTPUT FORMAT:
Return ONLY a JSON object with these keys:
- jobTitle: String (The role being interviewed for)
- experienceLevel: String
- technicalQuestions: Array of strings (5 deep technical/role-specific questions)
- behavioralQuestions: Array of strings (3 behavioral/situational questions)
- leadershipQuestions: Array of strings (2 leadership/soft skills questions, even if individual contributor)
- evaluationGuide: Array of strings (3 key things to look for in their answers)
`;

export async function POST(request) {
  try {
    const { jobTitle, skills, experienceLevel } = await request.json();

    if (!jobTitle || !skills) {
      return NextResponse.json(
        { error: "Please provide both Job Title and Key Skills." },
        { status: 400 }
      );
    }

    const userPrompt = `
Generate an interview guide for:
Job Title: ${jobTitle}
Key Skills required: ${skills}
Experience Level: ${experienceLevel || "Mid-Level"}

Return the analysis in the specified JSON format.
`;

    // 1. Call AI
    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);

    // 2. Logging — map to Userlogs sheet columns
    logToolUsage("Interview_Generator", {
      candidateName: `Role: ${jobTitle}`,
      companyName: `Level: ${experienceLevel || "Mid-Level"}`,
      jobTitle: `Skills: ${skills}`,
      jobUrl: "N/A",
      matchScore: (analysis.technicalQuestions?.length || 0) + (analysis.behavioralQuestions?.length || 0),
      status: "Success"
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ Interview Generator Error:", error);
    return NextResponse.json(
      { error: "Failed to generate questions. Please try again." },
      { status: 500 }
    );
  }
}
