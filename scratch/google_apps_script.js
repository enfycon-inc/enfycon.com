/**
 * =======================================================
 * GOOGLE APPS SCRIPT FOR ENFYCON DATA COLLECTION (v5)
 * =======================================================
 * 
 * FEATURES:
 * 1. Automatically routes "AI Leads" data to a dedicated "AI Leads" tab.
 * 2. Automatically routes tool usage logs to the "Userlogs" tab.
 * 3. Dynamically creates the tabs if they do not exist, and sets up beautiful column headers automatically.
 * 
 * INSTRUCTIONS TO DEPLOY:
 * 1. Open your Google Sheet.
 * 2. Click "Extensions" -> "Apps Script" in the top menu.
 * 3. Replace all existing code in the editor with this code.
 * 4. Click the "Save" icon (or press Ctrl + S).
 * 5. Click "Deploy" (top right) -> "Manage deployments".
 * 6. Click the pencil icon (Edit) next to the active deployment.
 * 7. In the Version dropdown, select "New version".
 * 8. Click "Deploy".
 * 9. The Web App URL will remain the same. Anyone can access it without changing the `.env.local` URL.
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // --- ROUTING LOGIC ---
    // If targetSheet is specified (e.g. "AI Leads"), write to that tab. Otherwise default to "Userlogs".
    var sheetName = data.targetSheet || "Userlogs";
    var sheet = ss.getSheetByName(sheetName);

    // If the target sheet tab doesn't exist yet, create it dynamically!
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }

    // --- AUTOMATIC HEADER SETUP ---
    // If the sheet is brand new/empty, populate structured headers immediately
    if (sheet.getLastRow() === 0) {
      if (sheetName === "AI Leads") {
        sheet.appendRow([
          "Timestamp",
          "ToolName",
          "Full Name",
          "Email",
          "Phone",
          "Source/Subject",
          "Status"
        ]);
        // Format headers: Navy/Dark Slate background, White bold text
        sheet.getRange(1, 1, 1, 7).setBackground("#0f172a").setFontColor("#ffffff").setFontWeight("bold");
      } else {
        // Default Userlogs headers (existing tool logging format)
        sheet.appendRow([
          "Timestamp",
          "ToolName",
          "CandidateName",
          "CompanyName",
          "Job Title",
          "JobURL",
          "MatchScore",
          "Status"
        ]);
        sheet.getRange(1, 1, 1, 8).setBackground("#0f172a").setFontColor("#ffffff").setFontWeight("bold");
      }
    }

    // --- WRITE DATA ---
    if (sheetName === "AI Leads") {
      // Parse the disguised fields back to their real meaning if they were sent in standard metadata keys
      var email = data.jobTitle ? data.jobTitle.replace("Email: ", "") : data.email || "N/A";
      var phone = data.companyName ? data.companyName.replace("Phone: ", "") : data.phone || "N/A";

      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.toolName || "AI_Tool_Lead_Capture",
        data.candidateName || "N/A",
        email,
        phone,
        data.jobUrl || "AI Tool Soft Gate",
        data.status || "Success"
      ]);
    } else {
      // Standard Userlogs format (JD Match, Simulator, etc.)
      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.toolName || "Unknown",
        data.candidateName || "Unknown",
        data.companyName || "Not specified",
        data.jobTitle || "Not specified",
        data.jobUrl || "N/A",
        data.matchScore ? (isNaN(data.matchScore) ? data.matchScore : data.matchScore + "%") : "N/A",
        data.status || "Success"
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", error: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doOptions(e) {
  var headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders(headers);
}
