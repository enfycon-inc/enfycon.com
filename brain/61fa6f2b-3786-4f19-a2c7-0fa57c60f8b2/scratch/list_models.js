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

fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)
  .then(res => res.json())
  .then(data => {
      if (data.models) {
          console.log("Available models supporting generateContent:");
          data.models.filter(m => m.supportedGenerationMethods.includes("generateContent")).forEach(m => {
              console.log(m.name);
          });
      } else {
          console.error("Error fetching models:", data);
      }
  })
  .catch(e => console.error(e));
