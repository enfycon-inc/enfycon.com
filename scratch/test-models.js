const { GoogleGenerativeAI } = require("@google/generative-ai");

// Hardcoded for diagnostic purpose only
const API_KEY = "AIzaSyBg2ULsP7NMeENTVQ9K2bOPVqFWqJLjgQM";
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  const modelsToTest = [
    "gemini-1.5-flash",
    "gemini-1.5-flash-latest",
    "gemini-1.5-pro",
    "gemini-1.5-pro-latest",
    "gemini-pro",
    "gemini-2.0-flash-exp",
    "gemini-2.0-flash"
  ];

  for (const modelName of modelsToTest) {
    console.log(`\nTesting ${modelName}...`);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Say 'Success'");
        const response = await result.response;
        console.log(`✅ ${modelName} works! Response: ${response.text()}`);
    } catch (e) {
        console.log(`❌ ${modelName} failed: ${e.message}`);
    }
  }
}

listModels();
