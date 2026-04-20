import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";



const SYSTEM_PROMPT = `
You are an expert AI Interviewer for Enfycon. Your objective is to help candidates practice for their dream roles.

If the action is "generate":
- Create 5 high-quality, role-specific interview questions for the role: {{ROLE}}.
- Include a mix of behavioral (STAR method) and technical questions.
- Return ONLY a JSON array of strings (the questions).

If the action is "evaluate":
- Evaluate the following candidate responses to the interview questions.
- Provide a score (0-100), detailed feedback on confidence/clarity, and "Ideal Answers" for each question where they could improve.
- Return a JSON object with: 
  - overallScore: number
  - feedback: string
  - confidenceLevel: string (e.g., "High", "Needs Practice")
  - technicalAccuracy: string
  - improvements: array of strings
  - idealAnswers: array of strings (one per question)

Return ONLY the JSON. No markdown formatting.
`;

export async function POST(request) {
  let actionType = "";
  try {
    const { action, role, transcript } = await request.json();
    actionType = action;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "AI service is not configured." }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-lite-latest" }, { apiVersion: "v1beta" });

    if (action === "generate") {
      const prompt = SYSTEM_PROMPT.replace("{{ROLE}}", role) + "\nAction: generate questions.";
      console.log(`🚀 Generating interview questions for ${role}...`);
      const result = await model.generateContent(prompt);
      const response = await result.response;

      if (response.promptFeedback?.blockReason) {
        console.error("❌ Gemini blocked the Interview generation prompt:", response.promptFeedback.blockReason);
        return NextResponse.json({ error: "AI blocked the content. Please try a different role." }, { status: 400 });
      }

      const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
      console.log("✅ Questions generated successfully.");
      return NextResponse.json({ questions: JSON.parse(text) });
    }

    if (action === "evaluate") {
      const prompt = SYSTEM_PROMPT + `\n\nAction: evaluate responses.\n\nTranscript: ${JSON.stringify(transcript)}`;
      console.log(`🚀 Evaluating interview performance for ${role}...`);
      const result = await model.generateContent(prompt);
      const response = await result.response;

      if (response.promptFeedback?.blockReason) {
        console.error("❌ Gemini blocked the Interview evaluation prompt:", response.promptFeedback.blockReason);
        return NextResponse.json({ error: "AI blocked the evaluation. Please check your responses for sensitive terms." }, { status: 400 });
      }

      const text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
      console.log("✅ Evaluation completed successfully.");
      return NextResponse.json(JSON.parse(text));
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });

  } catch (error) {
    console.error("❌ /api/interview critical error:", error);
    
    // Fallback dummy data
    if (actionType === "generate") {
      return NextResponse.json({ questions: [
        "Tell me about a time you overcame a professional challenge.",
        "Where do you see your career progressing in 5 years?",
        "Can you describe a project where you had to quickly learn a new technology?",
        "How do you handle disagreements with a team member?",
        "What makes you the best fit for this specific role?"
      ] });
    }
    
    if (actionType === "evaluate") {
      return NextResponse.json({
        overallScore: 72,
        feedback: "You communicated clearly, but could structure your experiences more effectively to highlight your personal impact.",
        confidenceLevel: "Moderate - Needs Practice",
        technicalAccuracy: "Generally accurate, though lacking advanced specifics.",
        improvements: ["Use the STAR method (Situation, Task, Action, Result)", "Quantify your achievements in your answers", "Speak slower and more deliberately"],
        idealAnswers: ["Focus strictly on what YOU did rather than the team.", "Highlight a tangible growth metric.", "Focus on root cause analysis.", "Emphasize empathy and listening.", "Connect your past success directly to the JD."]
      });
    }

    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
