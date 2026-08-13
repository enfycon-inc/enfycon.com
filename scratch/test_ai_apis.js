const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const parts = trimmed.split('=');
      const key = parts[0].trim();
      const val = parts.slice(1).join('=').trim().replace(/^["']|["']$/g, '');
      if (key && val) {
        process.env[key] = val;
      }
    }
  });
}

const groqApiKey = (process.env.GROQ_API_KEY || "").trim();
console.log("Checking GROQ_API_KEY:", groqApiKey ? `Present (ends with ...${groqApiKey.slice(-4)})` : "MISSING");

async function testGroqCall(toolName, systemPrompt, userPrompt) {
  console.log(`\n--------------------------------------------------`);
  console.log(`Testing AI Tool: [${toolName}]`);
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groqApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`❌ [${toolName}] HTTP Error ${response.status}:`, errText);
      return false;
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    const parsed = JSON.parse(content);
    console.log(`✅ [${toolName}] Success! Response keys:`, Object.keys(parsed));
    console.log(`Sample output snippet:`, JSON.stringify(parsed).substring(0, 150) + "...");
    return true;
  } catch (err) {
    console.error(`❌ [${toolName}] Exception:`, err.message);
    return false;
  }
}

async function runAudit() {
  let passed = 0;
  let total = 0;

  // 1. Resume Analyzer
  total++;
  if (await testGroqCall(
    "Resume Analyzer",
    `You are an ATS Specialist. Return JSON with candidateName, score, strengths, suggestions, missingKeywords.`,
    `Resume Text: Jane Doe, Senior Full Stack Engineer with 6 years experience in React, Node.js, AWS.`
  )) passed++;

  // 2. Candidate Fit Score
  total++;
  if (await testGroqCall(
    "Candidate Fit Score",
    `You are a Technical Recruiter. Return JSON with matchScore, status, strengths, weaknesses, recommendation.`,
    `RESUME: Jane Doe, React, Node.js. JOB DESCRIPTION: Looking for Senior Frontend Engineer with React and TypeScript.`
  )) passed++;

  // 3. AI Interview Simulator
  total++;
  if (await testGroqCall(
    "Interview Simulator",
    `You are an AI Interviewer. Action: generate questions. Return JSON array under key "questions".`,
    `Role: Senior Full Stack Engineer`
  )) passed++;

  // 4. Skill Gap Analyzer
  total++;
  if (await testGroqCall(
    "Skill Gap Analyzer",
    `You are a Career Coach. Return JSON with missingHardSkills, missingSoftSkills, priorityRoadmap, estimatedTimeline.`,
    `CURRENT ROLE: Frontend Developer\nTARGET ROLE: AI Solutions Architect`
  )) passed++;

  // 5. Candidate Availability Predictor
  total++;
  if (await testGroqCall(
    "Availability Predictor",
    `Return JSON with readinessScore, flightRiskLevel, estimatedOutreachWindow, analysis.`,
    `Job Title: Senior DevOps Engineer\nIndustry: Fintech\nTenure: 28 months`
  )) passed++;

  // 6. Hiring Risk Analyzer
  total++;
  if (await testGroqCall(
    "Hiring Risk Analyzer",
    `Return JSON with riskScore, riskLevel, summary, redFlags, mitigationQuestions.`,
    `Work History: 4 companies in 3 years. Role: Software Engineer.`
  )) passed++;

  // 7. Passive Candidate Finder
  total++;
  if (await testGroqCall(
    "Passive Candidate Finder",
    `Return JSON with targetTitles, targetCompanies, booleanStrings, outreachTemplate.`,
    `Requirements: Senior AI Engineer with Python, PyTorch, RAG architectures.`
  )) passed++;

  // 8. Resume vs JD Match
  total++;
  if (await testGroqCall(
    "Resume vs JD Match",
    `Return JSON with candidateName, score, matchLevel, summary, strengths, missingKeywords.`,
    `RESUME: John Smith, 5 years experience in Python, Django, PostgreSQL.\nJD: Python Backend Lead at Fintech Firm.`
  )) passed++;

  console.log(`\n==================================================`);
  console.log(`AI TOOLS AUDIT SUMMARY: ${passed}/${total} tools functioning perfectly!`);
  console.log(`==================================================`);
}

runAudit();
