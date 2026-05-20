import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are an elite Senior Technical Recruiter and ATS Expert. 
Your task is to perform a two-step analysis:

STEP 1: EXTRACTION
Parse the provided Resume and Job Description (JD) into structured JSON.
- For Resume: Extract name, total years of experience, top 5 hard skills, and current/last job title.
- For JD: Extract company name, role title, mandatory skills (must-have), and minimum years of experience.

STEP 2: COMPARISON
Compare the extracted data to determine alignment. Focus on:
- Skill Gap (Missing mandatory technologies).
- Experience Alignment (Years of experience match).
- Seniority Match.

OUTPUT FORMAT:
Return ONLY a JSON object with these keys:
- candidateName: String
- companyName: String
- jobTitle: String
- score: Number (0-100)
- matchLevel: String (e.g., "Strong Match", "Potential Fit", "Not a Fit")
- summary: 2-sentence professional assessment.
- strengths: Array of 4 key alignments.
- missingKeywords: Array of up to 6 critical hard skills missing.
- tailoringTips: Array of 3 actionable advice.
- extractedInfo: {
    resumeSkills: Array,
    resumeExp: Number,
    jdRequiredSkills: Array,
    jdMinExp: Number
  }
`;

export async function POST(request) {
  try {
    const { resumeText, jdText, jobUrl } = await request.json();

    if (!resumeText || resumeText.length < 50 || !jdText || jdText.length < 50) {
      return NextResponse.json(
        { error: "Please provide both a valid resume and job description." },
        { status: 400 }
      );
    }

    // Smart Truncation to save tokens and stay within context limits
    const truncatedJd = jdText.substring(0, 6000);
    const truncatedResume = resumeText.substring(0, 6000);

    const userPrompt = `
Analyze the following documents:

JOB DESCRIPTION:
---
${truncatedJd}
---

RESUME:
---
${truncatedResume}
---

Return the analysis in the specified JSON format.
`;

    // 1. Call AI (Groq is preferred for speed and structured output)
    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);

    // 2. Enhanced Logging to Google Sheets
    // We send structured data that can be used for search/filtering later
    logToolUsage("Resume_vs_JD_Match", {
      candidateName: analysis.candidateName || "Unknown",
      companyName: analysis.companyName || "Unknown",
      jobTitle: analysis.jobTitle || "Unknown",
      jobUrl: jobUrl || "N/A",
      matchScore: analysis.score,
      // The "Important Items" for the sheet:
      candidateSkills: analysis.extractedInfo?.resumeSkills?.join(", ") || "N/A",
      candidateExp: analysis.extractedInfo?.resumeExp || 0,
      requiredSkills: analysis.extractedInfo?.jdRequiredSkills?.join(", ") || "N/A",
      minExpRequired: analysis.extractedInfo?.jdMinExp || 0,
      matchLevel: analysis.matchLevel
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ High-Efficiency Matcher Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze. Please ensure the documents contain readable text." },
      { status: 500 }
    );
  }
}
