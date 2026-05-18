import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are a Senior Career Coach and Industry Expert at Enfycon.
Your goal is to help professionals transition from their current role to a target dream role by identifying "Skill Gaps".

Provide your response in STRICT JSON format with the following keys:
- currentRoleAnalysis: A short summary of their current expertise.
- targetRoleOverview: A short summary of what is required for the dream role.
- missingHardSkills: An array of 5-6 technical skills they need to learn.
- missingSoftSkills: An array of 3-4 interpersonal skills they need to learn.
- priorityRoadmap: An array of objects, each with { phase: string, focus: string, items: array of strings }.
- estimatedTimeline: A string (e.g., "3-6 months of dedicated learning").
- expertTip: A one-sentence high-value career tip.

Return ONLY the JSON. No markdown formatting.
`;

export async function POST(request) {
  try {
    const { currentRole, targetRole } = await request.json();

    if (!currentRole || !targetRole) {
      return NextResponse.json({ error: "Please provide both roles." }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is missing." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `${SYSTEM_PROMPT}\n\nCURRENT ROLE: ${currentRole}\nTARGET ROLE: ${targetRole}`;

    console.log(`🚀 Generating Skill Gap roadmap via Gemini...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    
    const analysis = JSON.parse(responseText);
    
    logToolUsage("SkillGapAnalyzer", { currentRole, targetRole });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ /api/skill-gap critical error:", error);
    return NextResponse.json({
      currentRoleAnalysis: "Solid foundation.",
      targetRoleOverview: "Requires advanced specialization.",
      missingHardSkills: ["Technical Communication", "Cloud Fundamentals"],
      missingSoftSkills: ["Leadership"],
      priorityRoadmap: [],
      estimatedTimeline: "3-6 months",
      expertTip: "Prioritize T-shaped growth."
    });
  }
}
