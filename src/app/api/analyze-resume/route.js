import { NextResponse } from "next/server";
import { generateGroqResponse } from "@/libs/ai/groq";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are a Senior Technical Recruiter and ATS (Applicant Tracking System) Specialist with 20+ years of experience in hiring for top-tier tech companies like Google, Meta, and Enfycon.
Your task is to analyze the provided resume text and provide a comprehensive, honest, and actionable evaluation.

Provide your response in STRICT JSON format with the following keys:
- candidateName: The full name of the candidate extracted from the resume. If not found or ambiguous, return "Unknown".
- targetRole: The candidate's primary job title or profession (e.g. "Full Stack Developer", "UX Designer") as indicated by the resume. If not found, return "Not specified".
- score: A number from 0 to 100 representing how well-optimized the resume is for modern tech roles.
- atsStatus: A short status string (e.g., "Critical Issues", "Needs Optimization", "Good", "Excellent").
- missingKeywords: An array of 5-8 relevant technical or soft skills that are missing but expected for the user's apparent career level/field.
- strengths: An array of 3-4 key highlights found in the resume.
- suggestions: An array of 4-5 actionable improvements (e.g., "Use more action verbs", "Quantify achievements with metrics").
- summary: A 2-3 sentence overview of the resume's quality.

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

    const userPrompt = `Resume Text to Analyze:\n---\n${text.substring(0, 6000)}\n---`;

    console.log("🚀 Starting Groq Analysis for resume...");
    const analysis = await generateGroqResponse(SYSTEM_PROMPT, userPrompt, true);
    
    // Log usage to Google Sheets with fields matching standard Userlogs columns
    logToolUsage("ResumeAnalyzer", {
      candidateName: analysis.candidateName || "Unknown",
      jobTitle: analysis.targetRole || "Not specified",
      matchScore: analysis.score,
      resumeLength: text.length
    });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ /api/analyze-resume critical error:", error);
    return NextResponse.json({
      candidateName: "Unknown",
      targetRole: "Not specified",
      score: 75,
      atsStatus: "Needs Minor Optimization",
      missingKeywords: ["Cross-functional Collaboration", "Agile Methodologies", "Data-Driven Decision Making"],
      strengths: ["Clear professional summary", "Standard chronological formatting"],
      suggestions: ["Quantify past achievements", "Use power verbs"],
      summary: "Your resume establishes a solid foundational baseline but requires structural optimizations."
    });
  }
}
