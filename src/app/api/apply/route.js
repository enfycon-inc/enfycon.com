import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_PHOTO_SIZE = 3 * 1024 * 1024;  // 3 MB

const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const ALLOWED_PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sanitizeFileName = (name = "file") =>
  String(name)
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .substring(0, 100);

const hasAllowedExtension = (filename, allowedExtensions) => {
  const lower = filename.toLowerCase();
  return allowedExtensions.some(ext => lower.endsWith(ext));
};

const verifyTurnstile = async ({ token, ip }) => {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return "Turnstile is not configured.";
    }
    return null;
  }

  if (!token) {
    return "Missing Turnstile verification token.";
  }

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  const verifyResponse = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const verification = await verifyResponse.json();
  if (!verification.success) {
    return "Turnstile verification failed. Please try again.";
  }

  return null;
};

// ── Route handler ─────────────────────────────────────────────────────────

export async function POST(request) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim().slice(0, 100);
    const email = String(formData.get("email") || "").trim().slice(0, 120);
    const phone = String(formData.get("phone") || "").trim().slice(0, 30);
    const qualification = String(formData.get("qualification") || "").trim().slice(0, 100);
    const position = String(formData.get("position") || "").trim().slice(0, 120);
    const message = String(formData.get("message") || "").trim().slice(0, 3000);
    const turnstileToken = formData.get("turnstileToken");

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    // Email format validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Mandatory Turnstile verification
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const turnstileError = await verifyTurnstile({ token: turnstileToken, ip });
    if (turnstileError) {
      return NextResponse.json({ success: false, error: turnstileError }, { status: 400 });
    }

    const resumeFile = formData.get("attachment"); // File object
    const photoFile = formData.get("photo");       // File object (optional)

    // Build attachments array
    const attachments = [];

    if (resumeFile && typeof resumeFile === "object" && resumeFile.size > 0 && resumeFile.name && resumeFile.name !== "undefined") {
      if (resumeFile.size > MAX_RESUME_SIZE) {
        return NextResponse.json(
          { success: false, error: "Resume file size exceeds the 5MB limit." },
          { status: 400 }
        );
      }

      if (!hasAllowedExtension(resumeFile.name, ALLOWED_RESUME_EXTENSIONS)) {
        return NextResponse.json(
          { success: false, error: "Invalid resume format. Allowed formats: PDF, DOC, DOCX." },
          { status: 400 }
        );
      }

      const resumeBytes = await resumeFile.arrayBuffer();
      const resumeBase64 = Buffer.from(resumeBytes).toString("base64");
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: sanitizeFileName(resumeFile.name) || "resume.pdf",
        contentType: resumeFile.type || "application/pdf",
        contentBytes: resumeBase64,
      });
    }

    if (photoFile && typeof photoFile === "object" && photoFile.size > 0 && photoFile.name && photoFile.name !== "undefined") {
      if (photoFile.size > MAX_PHOTO_SIZE) {
        return NextResponse.json(
          { success: false, error: "Photo file size exceeds the 3MB limit." },
          { status: 400 }
        );
      }

      if (!hasAllowedExtension(photoFile.name, ALLOWED_PHOTO_EXTENSIONS)) {
        return NextResponse.json(
          { success: false, error: "Invalid photo format. Allowed formats: JPG, PNG, WEBP." },
          { status: 400 }
        );
      }

      const photoBytes = await photoFile.arrayBuffer();
      const photoBase64 = Buffer.from(photoBytes).toString("base64");
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: sanitizeFileName(photoFile.name) || "photo.jpg",
        contentType: photoFile.type || "image/jpeg",
        contentBytes: photoBase64,
      });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeQualification = escapeHtml(qualification);
    const safePosition = escapeHtml(position || "General Application");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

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
      <div class="badge">${safePosition}</div>

      <div class="field">
        <div class="label">Applicant Name</div>
        <div class="value">${safeName}</div>
      </div>
      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${safeEmail}" style="color:#4f46e5;">${safeEmail}</a></div>
      </div>
      <div class="field">
        <div class="label">Phone Number</div>
        <div class="value">${safePhone || "-"}</div>
      </div>
      <div class="field">
        <div class="label">Highest Qualification</div>
        <div class="value">${safeQualification || "-"}</div>
      </div>
      <div class="field">
        <div class="label">Position Applied For</div>
        <div class="value">${safePosition}</div>
      </div>

      ${message ? `
      <hr class="divider" />
      <div class="field">
        <div class="label">Message / Cover Letter</div>
        <div class="message-box">${safeMessage}</div>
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
      <h2>Hi ${safeName},</h2>
      <p>We’ve successfully received your application for the <strong>${safePosition}</strong> position at <strong>enfycon Inc</strong>.</p>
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
      const recipientsVar = process.env.CAREER_EMAIL_RECIPIENTS || process.env.ADMIN_EMAIL_RECIPIENTS;
      const fallback = "info@enfycon.com";
      if (!recipientsVar) return [fallback];

      try {
        const parsed = JSON.parse(recipientsVar);
        if (Array.isArray(parsed)) {
          return parsed.flatMap(item => String(item).split(",")).map(e => e.trim()).filter(e => e.includes("@"));
        }
      } catch (_) {}

      return String(recipientsVar)
        .split(",")
        .map(e => e.trim())
        .filter(e => e.length > 0 && e.includes("@"));
    };

    const recipients = getRecipients();
    const fromEmail = process.env.AZURE_USER_ID || "info@enfycon.com";

    // 1. Send Application to Admins
    await sendMail({
      subject: `[Career Application] ${safePosition} — ${safeName}`,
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
        subject: `Application Received: ${safePosition} - enfycon Inc`,
        content: candidateHtmlBody,
        toRecipients: [email],
        fromAddress: fromEmail,
        mailboxUserId: fromEmail,
        fromName: "enfycon Careers"
      });
    }

    return NextResponse.json({ success: true, message: "Application submitted successfully." }, { status: 200 });

  } catch (err) {
    console.error("❌ /api/apply error:", err?.message || err);
    return NextResponse.json(
      { success: false, error: "Failed to process application. Please try again later." },
      { status: 500 }
    );
  }
}
