const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");

const envPath = path.join(process.cwd(), '.env.local');
const envFile = fs.readFileSync(envPath, 'utf8');
const env = {};
envFile.split('\n').forEach(line => {
  const [key, ...rest] = line.split('=');
  if (key && rest.length) env[key.trim()] = rest.join('=').trim();
});

const apiKey = env.CHATBOT_GEMINI_API_KEY || env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("No API key found!");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName) {
    try {
        console.log(`Testing model: ${modelName}...`);
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("Say hello");
        console.log(`Success for ${modelName}:`, result.response.text());
    } catch (e) {
        console.error(`Error for ${modelName}:`, e.message);
    }
}

async function run() {
    await testModel("gemini-1.5-flash-latest");
    await testModel("gemini-1.5-pro-latest");
    await testModel("gemini-1.0-pro");
}

run();
