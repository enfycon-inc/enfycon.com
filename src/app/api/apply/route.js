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
    .header { background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 32px 36px; }
    .header h1 { color: #fff; margin: 0; font-size: 22px; font-weight: 800; }
    .header p { color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 14px; }
    .body { padding: 32px 36px; }
    .field { margin-bottom: 18px; }
    .label { font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px; }
    .value { font-size: 15px; color: #111827; font-weight: 500; }
    .divider { border: none; border-top: 1px solid #e5e7eb; margin: 24px 0; }
    .message-box { background: #f8fafc; border-radius: 10px; padding: 16px; font-size: 14px; color: #374151; line-height: 1.7; border: 1px solid #e5e7eb; }
    .badge { display: inline-block; background: #ede9fe; color: #4f46e5; font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 999px; margin-bottom: 20px; }
    .footer { background: #f8fafc; padding: 16px 36px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; }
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

    // Parse admin recipients (same logic as contact route)
    const getRecipients = () => {
      const recipientsVar = process.env.ADMIN_EMAIL_RECIPIENTS;
      const fallback = process.env.AZURE_USER_ID || "";
      if (!recipientsVar) return [fallback];

      let list = [];
      try {
        const parsed = JSON.parse(recipientsVar);
        list = Array.isArray(parsed) ? parsed : [String(parsed)];
      } catch {
        list = [recipientsVar];
      }

      return list
        .flatMap(item => String(item).split(","))
        .map(e => e.trim())
        .filter(e => e.length > 0 && e.includes("@"));
    };

    const recipients = getRecipients();

    await sendMail({
      subject: `[Career Application] ${position} — ${name}`,
      content: htmlBody,
      toRecipients: recipients,
      attachments,   // sendMail will forward these in the message
    });

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error("❌ /api/apply error:", err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
