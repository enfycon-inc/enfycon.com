import { NextResponse } from "next/server";
import { logToolUsage } from "@/libs/db/logger";

export async function POST(request) {
  try {
    const data = await request.json();

    if (!data.email || !data.firstName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log the lead data to Sheet2 (AI Leads tab) — separate from JD Match data in Userlogs
    logToolUsage("AI_Tool_Lead_Capture", {
      candidateName: `${data.firstName} ${data.lastName || ''}`.trim(),
      jobTitle: `Email: ${data.email}`,
      companyName: `Phone: ${data.mobile || 'N/A'}`,
      jobUrl: data.subject || "AI Tool Soft Gate",
      matchScore: "Lead Capture",
      status: "Success"
    }, "AI Leads");


    return NextResponse.json({ success: true, message: "Lead captured successfully" });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json(
      { error: "Failed to capture lead" },
      { status: 500 }
    );
  }
}
