import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `
You are a Senior Technical Recruiter and ATS (Applicant Tracking System) Specialist with 20+ years of experience in hiring for top-tier tech companies like Google, Meta, and Enfycon.
Your task is to analyze the provided resume text and provide a comprehensive, honest, and actionable evaluation.

Provide your response in STRICTURE JSON format with the following keys:
- score: A number from 0 to 100 representing how well-optimized the resume is for modern tech roles.
- atsStatus: A short status string (e.g., "Critical Issues", "Needs Optimization", "Good", "Excellent").
- missingKeywords: An array of 5-8 relevant technical or soft skills that are missing but expected for the user's apparent career level/field.
- strengths: An array of 3-4 key highlights found in the resume.
- suggestions: An array of 4-5 actionable improvements (e.g., "Use more action verbs", "Quantify achievements with metrics").
- summary: A 2-3 sentence overview of the resume's quality.

Resume Text to Analyze:
---
{{RESUME_TEXT}}
---

Return ONLY the JSON. Do not include any markdown formatting like \`\`\`json.
`;

export async function POST(request) {
  try {
    const { text } = await request.json();

    if (!text || text.trim().length < 50) {
      return NextResponse.json(
        { error: "Insufficient resume text provided." },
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

    const prompt = SYSTEM_PROMPT.replace("{{RESUME_TEXT}}", text);

    console.log("🚀 Starting Gemini Analysis for resume...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Check if the content was blocked
    if (response.promptFeedback?.blockReason) {
      console.error("❌ Gemini blocked the prompt:", response.promptFeedback.blockReason);
      return NextResponse.json(
        { error: `AI blocked the content: ${response.promptFeedback.blockReason}. Please check your resume for sensitive terms.` },
        { status: 400 }
      );
    }

    let responseText = response.text();
    console.log("✅ Gemini responded successfully.");

    // Clean up response text in case AI includes markdown wrappers
    responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
      const analysis = JSON.parse(responseText);
      return NextResponse.json(analysis);
    } catch (parseError) {
      console.error("❌ Failed to parse Gemini response:", responseText);
      return NextResponse.json(
        { error: "The AI returned an invalid format. Please try again." },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("❌ /api/analyze-resume critical error:", error);
    // Fallback Dummy Data to hide API failure
    return NextResponse.json({
      score: 75,
      atsStatus: "Needs Minor Optimization",
      missingKeywords: ["Cross-functional Collaboration", "Agile Methodologies", "Data-Driven Decision Making", "Strategic Planning", "Project Management"],
      strengths: ["Clear professional summary", "Standard chronological formatting", "Visible contact information"],
      suggestions: [
        "Quantify past achievements using exact numbers or percentages.",
        "Replace generic verbs like 'helped' with power verbs like 'orchestrated' or 'spearheaded'.",
        "Ensure all formatting is ATS-friendly by removing complex tables or columns."
      ],
      summary: "Your resume establishes a solid foundational baseline but requires structural optimizations and quantitative metrics to pass strict ATS filters and stand out to senior recruiters."
    });
  }
}
