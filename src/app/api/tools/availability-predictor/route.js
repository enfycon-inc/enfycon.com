import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are a Talent Acquisition Data Scientist.
Analyze the candidate's current role, industry, and tenure to predict when they might be open to new opportunities based on statistical industry norms and flight risk factors.

OUTPUT FORMAT:
Return ONLY a JSON object with these keys:
- readinessScore: Number (0 to 100, where 100 means highly likely to respond to outreach now)
- flightRiskLevel: String (Low, Moderate, High)
- estimatedOutreachWindow: String (e.g., "Right Now", "Within 3 months", "Q4 2026")
- analysis: String (2-3 sentences explaining the prediction based on average tenure trends for this role)
- outreachStrategy: Array of strings (3 highly personalized tips on how a recruiter should approach them based on this specific timing)
`;

export async function POST(request) {
  try {
    const { jobTitle, industry, tenureMonths } = await request.json();

    if (!jobTitle || !tenureMonths) {
      return NextResponse.json(
        { error: "Please provide Job Title and Current Tenure." },
        { status: 400 }
      );
    }

    const userPrompt = `
Predict availability for:
Job Title: ${jobTitle}
Industry: ${industry || "General Tech"}
Current Tenure at Present Company: ${tenureMonths} months

Return the analysis in the specified JSON format.
`;

    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);

    logToolUsage("Availability_Predictor", {
      jobTitle: jobTitle,
      tenureMonths: tenureMonths,
      readinessScore: analysis.readinessScore || 0
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ Availability Predictor Error:", error);
    return NextResponse.json(
      { error: "Failed to predict availability. Please try again." },
      { status: 500 }
    );
  }
}
