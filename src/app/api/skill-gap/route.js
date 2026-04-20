import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";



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

Input Data:
CURRENT ROLE: {{CURRENT_ROLE}}
TARGET ROLE: {{TARGET_ROLE}}

Return ONLY the JSON. No markdown formatting.
`;

export async function POST(request) {
  try {
    const { currentRole, targetRole } = await request.json();

    if (!currentRole || !targetRole) {
      return NextResponse.json({ error: "Please provide both current and target roles." }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "AI service is not configured." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" }, { apiVersion: "v1beta" });

    const prompt = SYSTEM_PROMPT
      .replace("{{CURRENT_ROLE}}", currentRole)
      .replace("{{TARGET_ROLE}}", targetRole);

    console.log(`🚀 Generating Skill Gap roadmap for ${currentRole} -> ${targetRole}...`);
    const result = await model.generateContent(prompt);
    const response = await result.response;

    if (response.promptFeedback?.blockReason) {
      console.error("❌ Gemini blocked the Skill Gap prompt:", response.promptFeedback.blockReason);
      return NextResponse.json({ error: "AI blocked the content. Please try different roles." }, { status: 400 });
    }

    const responseText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    console.log("✅ Roadmap generated successfully.");

    try {
      const analysis = JSON.parse(responseText);
      return NextResponse.json(analysis);
    } catch (err) {
      console.error("❌ Failed to parse Gemini response for Skill Gap:", responseText);
      return NextResponse.json({ error: "The AI returned an invalid format. Please try again." }, { status: 500 });
    }

  } catch (error) {
    console.error("❌ /api/skill-gap critical error:", error);
    // Fallback dummy data
    return NextResponse.json({
      currentRoleAnalysis: "You possess a solid foundation in your current domain, demonstrating competence in standard tools and processes.",
      targetRoleOverview: "The target role requires advanced strategic thinking, deeper specialization, and familiarity with scalable enterprise trends.",
      missingHardSkills: ["Advanced Technical Communication", "Cloud/Enterprise Fundamentals", "Agile Frameworks", "Data Analysis Basics", "Scalable Architectural Knowledge"],
      missingSoftSkills: ["Cross-functional Leadership", "Strategic Influence", "Executive Presentation"],
      priorityRoadmap: [
        { phase: "Weeks 1-2", focus: "Foundational Theory", items: ["Assess free online modules", "Identify specific software used in target role"] },
        { phase: "Weeks 3-5", focus: "Hands-On Application", items: ["Develop a lightweight portfolio project", "Shadow an expert if possible"] },
        { phase: "Week 6+", focus: "Credential Verification", items: ["Complete a recognized micro-certification", "Update resume with new skills"] }
      ],
      estimatedTimeline: "3-6 months of dedicated learning",
      expertTip: "Companies are heavily prioritizing 'T-shaped' professionals who pair deep expertise in one area with broad cross-functional knowledge."
    });
  }
}
