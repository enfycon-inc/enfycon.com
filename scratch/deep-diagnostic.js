const { GoogleGenerativeAI } = require("@google/generative-ai");
const API_KEY = "AIzaSyBg2ULsP7NMeENTVQ9K2bOPVqFWqJLjgQM";
const genAI = new GoogleGenerativeAI(API_KEY);

async function deepDiagnostic() {
  const models = [
    "gemini-2.5-flash",
    "gemini-2.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-2.0-flash-lite-001",
    "gemini-2.5-flash-lite"
  ];

  for (const m of models) {
    console.log(`\nChecking ${m}...`);
    try {
      const model = genAI.getGenerativeModel({ model: m });
      const result = await model.generateContent("Hi");
      console.log(`✅ ${m} works!`);
    } catch (e) {
      console.log(`❌ ${m} failed:`, e.message);
    }
  }
}

deepDiagnostic();
