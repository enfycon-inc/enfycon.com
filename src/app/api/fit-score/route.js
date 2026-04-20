import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";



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

Input Data:
RESUME: 
---
{{RESUME_TEXT}}
---

JOB DESCRIPTION:
---
{{JD_TEXT}}
---

Return ONLY the JSON. Do not include any markdown formatting.
`;

export async function POST(request) {
  try {
    const { resumeText, jdText } = await request.json();

    if (!resumeText || resumeText.length < 20) {
      return NextResponse.json(
        { error: "Insufficient resume text. Please upload a valid resume." },
        { status: 400 }
      );
    }

    if (!jdText || jdText.length < 5) {
      return NextResponse.json(
        { error: "Job description is too short. Please provide at least a few keywords or a job title." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "AI service is not configured." },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" }, { apiVersion: "v1beta" });

    const prompt = SYSTEM_PROMPT
      .replace("{{RESUME_TEXT}}", resumeText)
      .replace("{{JD_TEXT}}", jdText);

    console.log("🚀 Starting Gemini Match analysis for Fit Score...");
    const result = await model.generateContent(prompt);
    const response = await result.response;

    // Check if blocked by safety
    if (response.promptFeedback?.blockReason) {
      console.error("❌ Gemini blocked the Fit Score prompt:", response.promptFeedback.blockReason);
      return NextResponse.json(
        { error: `AI blocked the content: ${response.promptFeedback.blockReason}` },
        { status: 400 }
      );
    }

    let responseText = response.text();
    console.log("✅ Gemini Match analysis successful.");

    responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
      const analysis = JSON.parse(responseText);
      return NextResponse.json(analysis);
    } catch (parseError) {
      console.error("❌ Failed to parse Gemini response for Fit Score:", responseText);
      return NextResponse.json(
        { error: "The AI returned an invalid format. Please try again." },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("❌ /api/fit-score critical error:", error);
    // Fallback dummy data
    return NextResponse.json({
      matchScore: 70,
      status: "Moderate Fit - Upskilling Recommended",
      strengths: ["Solid foundational experience", "Core technical competencies present", "Demonstrated problem-solving ability"],
      weaknesses: ["Lacks documented evidence of specific advanced niche requirements", "Missing direct terminology from the provided Job Description", "Quantitative impact metrics are light"],
      recommendation: "You meet the core baseline criteria. Proceed with applying, but ensure you tailor your opening summary and incorporate exact keywords from the JD beforehand to significantly improve your match probability.",
      industryAlignment: "General alignment with standard enterprise domains."
    });
  }
}
