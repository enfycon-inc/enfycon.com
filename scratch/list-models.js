async function listAllModels() {
  const API_KEY = "AIzaSyBg2ULsP7NMeENTVQ9K2bOPVqFWqJLjgQM";
  console.log(`\nListing models for key: ${API_KEY}...`);
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
    );
    
    const data = await response.json();
    if (response.ok) {
      console.log("✅ Available Models:", JSON.stringify(data.models?.map(m => m.name), null, 2));
    } else {
      console.log("❌ Failed to list models:", JSON.stringify(data, null, 2));
    }
  } catch (e) {
    console.log("❌ Error listing models:", e.message);
  }
}

listAllModels();
