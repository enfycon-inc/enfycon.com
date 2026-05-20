import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are an elite Technical Sourcer and Boolean Search Master.
Based on the provided job description or requirements, generate a comprehensive sourcing strategy to discover passive candidates.

OUTPUT FORMAT:
Return ONLY a JSON object with these keys:
- targetTitles: Array of strings (5 alternative, lesser-known, or related job titles to search for)
- targetCompanies: Array of strings (5 specific types of companies or industry sectors to poach from, be specific)
- booleanStrings: Array of strings (3 ready-to-use, advanced boolean search strings for LinkedIn or Google X-Ray)
- outreachTemplate: String (A short, compelling, 3-sentence cold-outreach message template designed specifically to entice a passive candidate for this type of role)
`;

export async function POST(request) {
  try {
    const { requirements } = await request.json();

    if (!requirements || requirements.length < 10) {
      return NextResponse.json(
        { error: "Please provide detailed job requirements or a job description." },
        { status: 400 }
      );
    }

    const userPrompt = `
Generate a passive candidate sourcing strategy for:
Requirements / JD: ${requirements.substring(0, 3000)}

Return the analysis in the specified JSON format.
`;

    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);

    logToolUsage("Passive_Candidate_Finder", {
      queryLength: requirements.length,
      generatedStrings: analysis.booleanStrings?.length || 0
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ Passive Candidate Finder Error:", error);
    return NextResponse.json(
      { error: "Failed to generate sourcing strategy. Please try again." },
      { status: 500 }
    );
  }
}
