/**
 * A lightweight logger to push tool usage data to Google Sheets 
 * using a deployed Google Apps Script Web App URL.
 */

// NOTE: You will need to replace this URL once you deploy your Google Apps Script.
const GOOGLE_SHEET_WEB_APP_URL = process.env.GOOGLE_SHEET_LOGGER_URL || "";

export async function logToolUsage(toolName, metadata = {}, targetSheet = "Userlogs") {
  if (!GOOGLE_SHEET_WEB_APP_URL) {
    console.warn("Google Sheet Logger URL is not set. Skipping data collection.");
    return;
  }

  try {
    const payload = {
      timestamp: new Date().toISOString(),
      toolName,
      targetSheet, // tells the Apps Script which tab to write to
      ...metadata,
    };

    // We do not wait for the response to prevent slowing down the user's request
    fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors", // Required for simple Apps Script web apps without CORS preflight issues
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).catch(err => console.error("Background logging failed:", err));
    
  } catch (error) {
    console.error("Failed to log usage to Google Sheets:", error);
  }
}
