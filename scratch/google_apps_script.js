/**
 * =======================================================
 * GOOGLE APPS SCRIPT FOR ENFYCON DATA COLLECTION (v4)
 * =======================================================
 * 
 * INSTRUCTIONS:
 * 1. Go to your Google Sheet.
 * 2. In the first row, add these EXACT headers to columns A, B, C, D, E, F, G, H:
 *    A1: Timestamp
 *    B1: ToolName
 *    C1: CandidateName
 *    D1: CompanyName
 *    E1: JobTitle
 *    F1: JobURL
 *    G1: MatchScore
 *    H1: Status
 * 
 * 3. Click "Extensions" -> "Apps Script".
 * 4. Replace ALL existing code with this code below.
 * 5. Click "Deploy" (Top right) -> "New deployment".
 * 6. Select type: "Web app", "Execute as: Me", "Who has access: Anyone".
 * 7. Copy the new Web app URL and update your .env.local file if it changed.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);
    
    // Append the data as a new row matching our new structure
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.toolName || "Resume_vs_JD_Match",
      data.candidateName || "Unknown",
      data.companyName || "Unknown",
      data.jobTitle || "Unknown",
      data.jobUrl || "N/A",
      data.matchScore ? data.matchScore + "%" : "0%",
      "Success"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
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
