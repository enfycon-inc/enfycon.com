import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are an expert HR Risk Analyst and Talent Strategist.
Analyze the candidate's work history, tenure, and provided details to assess turnover risk and identify potential hiring red flags.

OUTPUT FORMAT:
Return ONLY a JSON object with these keys:
- riskScore: Number (0 to 100, where higher means higher risk of turnover/issues)
- riskLevel: String ("Low Risk", "Medium Risk", "High Risk")
- summary: String (2-3 sentences of overall assessment)
- redFlags: Array of strings (up to 4 potential issues, e.g., job hopping, gaps, skill mismatch)
- positiveIndicators: Array of strings (up to 3 mitigating good signs)
- mitigationQuestions: Array of strings (3 specific interview questions to address the identified risks directly with the candidate)
`;

export async function POST(request) {
  try {
    const { history, jobsInFiveYears, reasonForLeaving } = await request.json();

    if (!history) {
      return NextResponse.json(
        { error: "Please provide candidate history or resume details." },
        { status: 400 }
      );
    }

    const userPrompt = `
Analyze this candidate for hiring risk:
Work History / Details: ${history.substring(0, 3000)}
Number of Jobs in Last 5 Years: ${jobsInFiveYears || "Not specified"}
Reason for Leaving Last Job: ${reasonForLeaving || "Not specified"}

Return the analysis in the specified JSON format.
`;

    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);

    logToolUsage("Hiring_Risk_Analyzer", {
      jobsInFiveYears: jobsInFiveYears,
      riskLevel: analysis.riskLevel || "Unknown",
      riskScore: analysis.riskScore || 0
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ Hiring Risk Analyzer Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze risk. Please try again." },
      { status: 500 }
    );
  }
}
