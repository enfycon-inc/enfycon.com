import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";

export async function POST(request) {
  try {
    const formData = await request.formData();

    const firstName = (formData.get("firstName") || "").trim();
    const middleName = (formData.get("middleName") || "").trim();
    const lastName = (formData.get("lastName") || "").trim();
    let name = (formData.get("name") || "").trim();
    if (!name && (firstName || lastName)) {
      name = [firstName, middleName, lastName].filter(Boolean).join(" ");
    }

    const email = (formData.get("email") || "").trim();
    const phone = (formData.get("phone") || "").trim();
    const address = (formData.get("address") || "").trim();
    const city = (formData.get("city") || "").trim();
    const state = (formData.get("state") || "").trim();
    const zipCode = (formData.get("zipCode") || "").trim();
    const country = (formData.get("country") || "United States").trim();
    const location = (formData.get("location") || [city, state, country].filter(Boolean).join(", ")).trim();
    const workAuthorization = (formData.get("workAuthorization") || "").trim();
    const experience = (formData.get("experience") || "").trim();
    const qualification = (formData.get("qualification") || "").trim();
    const position = (formData.get("position") || "").trim();
    const jobCode = (formData.get("jobCode") || "").trim();
    const linkedin = (formData.get("linkedin") || "").trim();
    const message = (formData.get("message") || "").trim();
    const resumeFile = formData.get("resume"); // File object

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Name, email, and phone number are required." },
        { status: 400 }
      );
    }

    // Build attachments array
    const attachments = [];

    if (resumeFile && resumeFile.size > 0 && resumeFile.name && resumeFile.name !== "undefined") {
      const resumeBytes = await resumeFile.arrayBuffer();
      const resumeBase64 = Buffer.from(resumeBytes).toString("base64");
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: resumeFile.name || `${name.replace(/\s+/g, "_")}_Resume.pdf`,
        contentType: resumeFile.type || "application/pdf",
        contentBytes: resumeBase64,
      });
    }

    // Display title
    const displayPosition = jobCode ? `${position} (${jobCode})` : position || "General Application";

    // Rich HTML email body for HR & Recruiting team
    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 620px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #06091a 0%, #0d1535 60%, #172554 100%); padding: 32px 36px; color: #ffffff; }
    .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; }
    .header p { color: #94a3b8; margin: 6px 0 0; font-size: 13.5px; }
    .body { padding: 32px 36px; }
    .badge { display: inline-block; background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; font-size: 13px; font-weight: 700; padding: 5px 14px; border-radius: 999px; margin-bottom: 22px; }
    .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
    .field { margin-bottom: 14px; }
    .label { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 4px; }
    .value { font-size: 14.5px; color: #0f172a; font-weight: 600; }
    .divider { border: none; border-top: 1px solid #e2e8f0; margin: 22px 0; }
    .message-box { background: #f8fafc; border-radius: 10px; padding: 14px 18px; font-size: 14px; color: #334155; line-height: 1.6; border: 1px solid #e2e8f0; }
    .footer { background: #f8fafc; padding: 18px 36px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Career Application</h1>
      <p>Submitted through enfycon.com Careers Portal</p>
    </div>
    <div class="body">
      <div class="badge">Role: ${displayPosition}</div>

      <div class="field">
        <div class="label">Candidate Name</div>
        <div class="value">${name}</div>
      </div>

      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${email}" style="color: #0284c7; text-decoration: none;">${email}</a></div>
      </div>

      <div class="field">
        <div class="label">Phone Number</div>
        <div class="value"><a href="tel:${phone}" style="color: #0284c7; text-decoration: none;">${phone}</a></div>
      </div>

      <div class="field-grid">
        <div class="field">
          <div class="label">Current Location</div>
          <div class="value">${location || "Not specified"}</div>
        </div>
        <div class="field">
          <div class="label">Work Authorization</div>
          <div class="value">${workAuthorization || "Not specified"}</div>
        </div>
      </div>

      ${address ? `
      <div class="field">
        <div class="label">Street Address / Postal</div>
        <div class="value">${address}${zipCode ? `, ${zipCode}` : ""}</div>
      </div>` : ""}

      ${experience ? `
      <div class="field">
        <div class="label">Experience Level</div>
        <div class="value">${experience}</div>
      </div>` : ""}

      ${qualification ? `
      <div class="field">
        <div class="label">Highest Qualification</div>
        <div class="value">${qualification}</div>
      </div>` : ""}

      ${linkedin ? `
      <div class="field">
        <div class="label">LinkedIn / Profile URL</div>
        <div class="value"><a href="${linkedin}" target="_blank" style="color: #0284c7;">${linkedin}</a></div>
      </div>` : ""}

      ${message ? `
      <hr class="divider" />
      <div class="field">
        <div class="label">Cover Note / Candidate Message</div>
        <div class="message-box">${message.replace(/\n/g, "<br/>")}</div>
      </div>` : ""}

      <hr class="divider" />
      <p style="font-size: 13px; color: #059669; font-weight: 600; margin: 0;">
        📎 ${attachments.length > 0 ? `Resume (${attachments[0].name}) is attached to this email.` : "No resume file attached."}
      </p>
    </div>
    <div class="footer">
      Enfycon Inc. Careers Notification · Received at ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
    </div>
  </div>
</body>
</html>`;

    // Automated Candidate Acknowledgment Email
    const candidateHtmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .header { background: linear-gradient(135deg, #06091a 0%, #0d1535 60%, #172554 100%); padding: 36px 36px; text-align: center; color: #ffffff; }
    .header h1 { color: #ffffff; margin: 0; font-size: 24px; font-weight: 800; }
    .body { padding: 32px 36px; color: #334155; line-height: 1.7; }
    .body h2 { color: #0f172a; font-size: 18px; font-weight: 700; margin-top: 0; }
    .footer { background: #f8fafc; padding: 22px 36px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; }
    .highlight-box { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 10px; padding: 14px 18px; margin: 18px 0; color: #0369a1; font-weight: 600; font-size: 14px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Application Received</h1>
      <p style="color: #94a3b8; margin: 6px 0 0; font-size: 14px;">Thank you for applying to Enfycon</p>
    </div>
    <div class="body">
      <h2>Hi ${name},</h2>
      <p>We have successfully received your application for the <strong>${displayPosition}</strong> position at <strong>Enfycon Inc</strong>.</p>
      
      <div class="highlight-box">
        ✓ Position: ${displayPosition}<br/>
        ✓ Application Status: Under Review by Talent Acquisition
      </div>

      <p>Our recruitment team is reviewing your profile. If your skills and background align with our current requirements, our team will reach out to schedule an initial consultation.</p>
      
      <p>We appreciate your interest in building the future with Enfycon.</p>
      
      <div style="margin-top: 36px; border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 13.5px; color: #334155; line-height: 1.6;">
        <p style="margin: 0; font-weight: 700; color: #0f172a;">Talent Acquisition Team</p>
        <p style="margin: 0; color: #64748b;">Enfycon Inc.</p>
        <p style="margin: 2px 0 0 0; color: #64748b;">USA | India | UAE</p>
        <p style="margin: 6px 0 0 0;">
          <a href="https://www.enfycon.com" style="color: #0284c7; text-decoration: none;">www.enfycon.com</a>
        </p>
      </div>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} Enfycon Inc. All rights reserved.<br/>
      This is an automated confirmation. Please do not reply directly to this email.
    </div>
  </div>
</body>
</html>`;

    // Recipient list for HR
    const getRecipients = () => {
      const configured = process.env.CAREER_EMAIL_RECIPIENTS || process.env.ADMIN_EMAIL_RECIPIENTS;
      const defaultRecipients = ["info@enfycon.com", "sahadeb@enfycon.com", "ritu@enfycon.com"];
      if (!configured) return defaultRecipients;

      try {
        if (configured.startsWith("[") && configured.endsWith("]")) {
          const parsed = JSON.parse(configured);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed[0].split(",").map(e => e.trim()).filter(e => e.includes("@"));
          }
        }
        return configured.split(",").map(e => e.trim()).filter(e => e.includes("@"));
      } catch (e) {
        return defaultRecipients;
      }
    };

    const recipients = getRecipients();
    const fromEmail = process.env.AZURE_USER_ID || "info@enfycon.com";

    // 1. Dispatch Email to Enfycon HR Team
    await sendMail({
      subject: `[Career Application] ${displayPosition} — ${name}`,
      content: htmlBody,
      toRecipients: recipients,
      attachments,
      fromAddress: fromEmail,
      mailboxUserId: fromEmail,
      fromName: "Enfycon Careers",
    });

    // 2. Dispatch Confirmation to Candidate
    if (email) {
      await sendMail({
        subject: `Application Received: ${displayPosition} — Enfycon Inc`,
        content: candidateHtmlBody,
        toRecipients: [email],
        fromAddress: fromEmail,
        mailboxUserId: fromEmail,
        fromName: "Enfycon Careers",
      });
    }

    return NextResponse.json({ success: true, message: "Application submitted successfully." }, { status: 200 });

  } catch (err) {
    console.error("❌ /api/career/apply error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
