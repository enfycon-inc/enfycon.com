async function directTest() {
  const API_KEY = "AIzaSyBg2ULsP7NMeENTVQ9K2bOPVqFWqJLjgQM";
  const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro"];
  
  for (const model of models) {
    console.log(`\nDirectly testing ${model} via v1 endpoint...`);
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: "Hello" }] }]
          })
        }
      );
      
      const data = await response.json();
      if (response.ok) {
        console.log(`✅ ${model} works via v1!`);
      } else {
        console.log(`❌ ${model} failed via v1:`, JSON.stringify(data.error));
      }
    } catch (e) {
      console.log(`❌ Error testing ${model}:`, e.message);
    }
  }
}

directTest();
