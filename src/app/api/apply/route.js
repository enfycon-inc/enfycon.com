import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";

// ── Route handler ─────────────────────────────────────────────────────────

export async function POST(request) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "";
    const qualification = formData.get("qualification") || "";
    const position = formData.get("position") || "";
    const message = formData.get("message") || "";
    const resumeFile = formData.get("attachment"); // File object
    const photoFile = formData.get("photo");       // File object (optional)

    // Build attachments array
    const attachments = [];

    if (resumeFile && resumeFile.size > 0 && resumeFile.name && resumeFile.name !== "undefined") {
      const resumeBytes = await resumeFile.arrayBuffer();
      const resumeBase64 = Buffer.from(resumeBytes).toString("base64");
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: resumeFile.name || "resume.pdf",
        contentType: resumeFile.type || "application/pdf",
        contentBytes: resumeBase64,
      });
    }

    if (photoFile && photoFile.size > 0 && photoFile.name && photoFile.name !== "undefined") {
      const photoBytes = await photoFile.arrayBuffer();
      const photoBase64 = Buffer.from(photoBytes).toString("base64");
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: photoFile.name || "photo.jpg",
        contentType: photoFile.type || "image/jpeg",
        contentBytes: photoBase64,
      });
    }

    // Rich HTML email body
    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Inter, Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 32px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #06091a, #0d1535); padding: 32px 36px; }
    .header h1 { color: #fff; margin: 0; font-size: 22px; font-weight: 800; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
    .body { padding: 32px 36px; }
    .field { margin-bottom: 18px; }
    .label { font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; }
    .value { font-size: 15px; color: #111827; font-weight: 500; }
    .divider { border: none; border-top: 1px solid #e5e7eb; margin: 24px 0; }
    .message-box { background: #f8fafc; border-radius: 10px; padding: 16px; font-size: 14px; color: #374151; line-height: 1.7; border: 1px solid #e5e7eb; }
    .badge { display: inline-block; background: #ede9fe; color: #4f46e5; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 999px; margin-bottom: 20px; }
    .footer { background: #f8fafc; padding: 16px 36px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📋 New Job Application</h1>
      <p>Received via enfycon.com Careers Portal</p>
    </div>
    <div class="body">
      <div class="badge">${position}</div>

      <div class="field">
        <div class="label">Applicant Name</div>
        <div class="value">${name}</div>
      </div>
      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${email}" style="color:#4f46e5;">${email}</a></div>
      </div>
      <div class="field">
        <div class="label">Phone Number</div>
        <div class="value">${phone}</div>
      </div>
      <div class="field">
        <div class="label">Highest Qualification</div>
        <div class="value">${qualification}</div>
      </div>
      <div class="field">
        <div class="label">Position Applied For</div>
        <div class="value">${position}</div>
      </div>

      ${message ? `
      <hr class="divider" />
      <div class="field">
        <div class="label">Message / Cover Letter</div>
        <div class="message-box">${message.replace(/\n/g, "<br/>")}</div>
      </div>
      ` : ""}

      <hr class="divider" />
      <p style="font-size:13px;color:#6b7280;margin:0;">
        📎 Resume and photo (if provided) are attached to this email.
      </p>
    </div>
    <div class="footer">
      Sent automatically from the enfycon.com Careers portal · ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
    </div>
  </div>
</body>
</html>`;

    // Candidate Confirmation Email
    const candidateHtmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: Inter, Arial, sans-serif; background: #f8fafc; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 32px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #06091a, #0d1535); padding: 40px 36px; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 24px; font-weight: 800; }
    .body { padding: 32px 36px; color: #374151; line-height: 1.7; }
    .body h2 { color: #111827; font-size: 18px; font-weight: 700; margin-top: 0; }
    .footer { background: #f8fafc; padding: 24px 36px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #6b7280; text-align: center; }
    .button { display: inline-block; background: #0d1535; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 700; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Thank You for Applying!</h1>
    </div>
    <div class="body">
      <h2>Hi ${name},</h2>
      <p>We’ve successfully received your application for the <strong>${position}</strong> position at <strong>enfycon Inc</strong>.</p>
      <p>Our talent acquisition team is currently reviewing your profile. If your skills and experience align with our requirements, we will reach out to you for the next steps.</p>
      <p>In the meantime, feel free to explore more about our work and culture on our website.</p>
      <a href="https://www.enfycon.com" class="button">Visit Our Website</a>
      
      <div style="margin-top: 40px; border-top: 1px solid #e5e7eb; padding-top: 20px; font-size: 14px; color: #1e293b; line-height: 1.6;">
        <p style="margin: 0;">With Warm Regards,</p>
        <p style="margin: 10px 0 0 0; font-weight: 700; color: #0d1535;">HR Department</p>
        <p style="margin: 0;">enfycon Inc.</p>
        <p style="margin: 0; color: #64748b;">USA | INDIA | UAE</p>
        <p style="margin: 10px 0 0 0;"><span style="font-weight: 600;">A:</span> 3921 Long Prairie Road, building 5, Flower Mound, TX - 75028</p>
        <p style="margin: 10px 0 0 0;">
          <a href="mailto:ritu@enfycon.com" style="color: #4f46e5; text-decoration: none;">ritu@enfycon.com</a>
          <span style="color: #cbd5e1; margin: 0 8px;">|</span>
          <a href="https://www.enfycon.com" style="color: #4f46e5; text-decoration: none;">www.enfycon.com</a>
        </p>
      </div>
      
      <div style="margin-top: 20px; border-radius: 8px; overflow: hidden;">
        <img src="https://enfycon.com/images/email/email-branding.jpeg" alt="Empowering Business with Technology" style="display: block; width: 100%; height: auto; max-width: 600px;">
      </div>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} enfycon Inc. All rights reserved.<br/>
      This is an automated notification. Please do not reply directly to this email.
    </div>
  </div>
</body>
</html>`;

    // Parse admin recipients
    const getRecipients = () => {
      const recipientsVar = process.env.CAREER_EMAIL_RECIPIENTS;
      const fallback = "info@enfycon.com";
      if (!recipientsVar) return [fallback];

      return recipientsVar
        .split(",")
        .map(e => e.trim())
        .filter(e => e.length > 0 && e.includes("@"));
    };

    const recipients = getRecipients();
    const fromEmail = "info@enfycon.com";

    // 1. Send Application to Admins
    await sendMail({
      subject: `[Career Application] ${position} — ${name}`,
      content: htmlBody,
      toRecipients: recipients,
      attachments,
      fromAddress: fromEmail,
      mailboxUserId: fromEmail,
      fromName: "enfycon Careers"
    });

    // 2. Send Confirmation to Candidate
    if (email) {
      await sendMail({
        subject: `Application Received: ${position} - enfycon Inc`,
        content: candidateHtmlBody,
        toRecipients: [email],
        fromAddress: fromEmail,
        mailboxUserId: fromEmail,
        fromName: "enfycon Careers"
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error("❌ /api/apply error:", err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
