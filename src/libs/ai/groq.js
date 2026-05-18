export async function generateGroqResponse(systemPrompt, userPrompt, jsonMode = true) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured in environment variables.");
  }

  // DEBUG: Check key format (safe log)
  const key = process.env.GROQ_API_KEY.trim();
  console.log(`[Groq Debug] Key starts with: ${key.substring(0, 7)}... ends with: ...${key.substring(key.length - 4)} (Length: ${key.length})`);

  const payload = {
    model: "llama-3.3-70b-versatile", // Using Llama 3.3 70B (High quality & fast)
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ],
    temperature: 0.1, // Keep it low for deterministic JSON output
  };

  // If we expect strict JSON output, enforce it
  if (jsonMode) {
    payload.response_format = { type: "json_object" };
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Groq API Error:", errorData);
      throw new Error(errorData.error?.message || `Groq API responded with status ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error("Received empty response from Groq API");
    }

    if (jsonMode) {
      try {
        return JSON.parse(content);
      } catch (e) {
        console.error("Failed to parse Groq response as JSON:", content);
        throw new Error("The AI returned an invalid JSON format.");
      }
    }

    return content;

  } catch (error) {
    console.error("Groq Helper Error:", error);
    throw error;
  }
}
