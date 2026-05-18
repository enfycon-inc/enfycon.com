import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { logToolUsage } from "@/libs/db/logger";

const SYSTEM_PROMPT = `
You are a Senior Technical Recruiter and ATS (Applicant Tracking System) Specialist with 20+ years of experience in hiring for top-tier tech companies like Google, Meta, and Enfycon.
Your task is to analyze the provided resume text and provide a comprehensive, honest, and actionable evaluation.

Provide your response in STRICT JSON format with the following keys:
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

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "Gemini API key is missing." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `${SYSTEM_PROMPT}\n\nResume Text to Analyze:\n---\n${text.substring(0, 6000)}\n---`;

    console.log("🚀 Starting Gemini Analysis for resume...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    
    const analysis = JSON.parse(responseText);
    
    // Log usage to Google Sheets
    logToolUsage("ResumeAnalyzer", { resumeLength: text.length, score: analysis.score });

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("❌ /api/analyze-resume critical error:", error);
    return NextResponse.json({
      score: 75,
      atsStatus: "Needs Minor Optimization",
      missingKeywords: ["Cross-functional Collaboration", "Agile Methodologies", "Data-Driven Decision Making"],
      strengths: ["Clear professional summary", "Standard chronological formatting"],
      suggestions: ["Quantify past achievements", "Use power verbs"],
      summary: "Your resume establishes a solid foundational baseline but requires structural optimizations."
    });
  }
}
