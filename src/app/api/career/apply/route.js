import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";
import { submitCandidateToEnfyJobsSubmissions } from "@/libs/ceipalV2Client";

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
    const jobId = (formData.get("jobId") || "").trim();
    const enfyJobId = (formData.get("enfyJobId") || "").trim();
    const linkedin = (formData.get("linkedin") || "").trim();
    const message = (formData.get("message") || "").trim();
    const division = (formData.get("division") || "").trim().toLowerCase();
    const noticePeriod = (formData.get("noticePeriod") || "").trim();
    const currentCtc = (formData.get("currentCtc") || "").trim();
    const expectedCtc = (formData.get("expectedCtc") || "").trim();
    const resumeFile = formData.get("resume"); // File object
    const photoFile = formData.get("photo");   // File object

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Name, email, and phone number are required." },
        { status: 400 }
      );
    }

    // Build attachments array for Microsoft Graph
    const attachments = [];

    // 1. Resume File Attachment
    let resumeFileName = "Not Attached";
    if (resumeFile && resumeFile.size > 0 && resumeFile.name && resumeFile.name !== "undefined") {
      const resumeBytes = await resumeFile.arrayBuffer();
      const resumeBase64 = Buffer.from(resumeBytes).toString("base64");
      resumeFileName = resumeFile.name || `${name.replace(/\s+/g, "_")}_Resume.pdf`;
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: resumeFileName,
        contentType: resumeFile.type || "application/pdf",
        contentBytes: resumeBase64,
      });
    }

    // 2. Photo Copy File Attachment
    let photoFileName = "Not Attached";
    if (photoFile && photoFile.size > 0 && photoFile.name && photoFile.name !== "undefined") {
      const photoBytes = await photoFile.arrayBuffer();
      const photoBase64 = Buffer.from(photoBytes).toString("base64");
      photoFileName = photoFile.name || `${name.replace(/\s+/g, "_")}_Photo.jpg`;
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: photoFileName,
        contentType: photoFile.type || "image/jpeg",
        contentBytes: photoBase64,
      });
    }

    // Clean display title without raw Ceipal requisition code
    const displayPosition = position || "Technical Professional";
    const timestampIST = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    // ── Rich HTML Email Body for HR & Recruiting (100% Inline CSS & Table Layout) ──
    const htmlBody = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Career Application: ${displayPosition}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-text-size-adjust: 100%;">
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 30px 12px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 620px; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 16px rgba(0,0,0,0.05);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #06091a; background: linear-gradient(135deg, #06091a 0%, #0d1535 60%, #172554 100%); padding: 32px 34px; text-align: left;">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td>
                    <h1 style="color: #ffffff; margin: 0 0 6px 0; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.2;">
                      New Career Application
                    </h1>
                    <p style="color: #94a3b8; margin: 0; font-size: 13.5px; line-height: 1.4;">
                      Submitted via Enfycon Careers Portal
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 28px 34px;">
              <!-- Position & Division Badge -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 22px;">
                <tr>
                  <td style="background-color: ${division === "india" ? "#ecfdf5" : "#f0fdf4"}; border: 1px solid ${division === "india" ? "#a7f3d0" : "#bbf7d0"}; border-radius: 20px; padding: 6px 14px; font-size: 13px; font-weight: 700; color: ${division === "india" ? "#065f46" : "#166534"};">
                    ${division === "india" ? "🇮🇳 INDIA DOMESTIC STAFFING · " : "🇺🇸 GLOBAL ENTERPRISE · "}Position: ${displayPosition}
                  </td>
                </tr>
              </table>

              <!-- Candidate Info Table -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; width: 38%; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Candidate Name
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14.5px; font-weight: 700; color: #0f172a;">
                    ${name}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Email Address
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0284c7; font-weight: 600;">
                    <a href="mailto:${email}" style="color: #0284c7; text-decoration: none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Contact Number
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0284c7; font-weight: 600;">
                    <a href="tel:${phone}" style="color: #0284c7; text-decoration: none;">${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Work Authorization
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                    ${workAuthorization || "Not specified"}
                  </td>
                </tr>
                ${noticePeriod ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Notice Period
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #059669; font-weight: 700;">
                    ${noticePeriod}
                  </td>
                </tr>` : ""}
                ${currentCtc ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Current CTC
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${currentCtc}
                  </td>
                </tr>` : ""}
                ${expectedCtc ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Expected CTC
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0284c7; font-weight: 700;">
                    ${expectedCtc}
                  </td>
                </tr>` : ""}
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Current Location
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${location || "Not specified"}
                  </td>
                </tr>
                ${address ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Street / Postal
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13.5px; color: #334155;">
                    ${address}${zipCode ? `, ${zipCode}` : ""}
                  </td>
                </tr>` : ""}
                ${experience ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Experience Level
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13.5px; color: #334155;">
                    ${experience}
                  </td>
                </tr>` : ""}
                ${qualification ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Qualification
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13.5px; color: #334155;">
                    ${qualification}
                  </td>
                </tr>` : ""}
                ${linkedin ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    LinkedIn Profile
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 13.5px; color: #0284c7;">
                    <a href="${linkedin}" target="_blank" style="color: #0284c7; text-decoration: underline;">${linkedin}</a>
                  </td>
                </tr>` : ""}
                ${jobCode ? `
                <tr>
                  <td style="padding: 9px 0; font-size: 11.5px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em;">
                    Requisition Code
                  </td>
                  <td style="padding: 9px 0; font-size: 12px; color: #64748b; font-family: monospace;">
                    ${jobCode}
                  </td>
                </tr>` : ""}
              </table>

              ${message ? `
              <!-- Cover Note -->
              <div style="margin-top: 20px;">
                <div style="font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">
                  Cover Note / Message
                </div>
                <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; font-size: 13.5px; color: #334155; line-height: 1.6;">
                  ${message.replace(/\n/g, "<br/>")}
                </div>
              </div>` : ""}

              <!-- Attachments Status Box -->
              <div style="margin-top: 24px; padding: 16px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px;">
                <div style="font-size: 12px; font-weight: 700; color: #0f172a; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 10px;">
                  Attached Application Documents
                </div>
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td style="padding: 4px 0; font-size: 13px; color: #334155;">
                      📄 <strong>Resume:</strong> ${resumeFileName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 4px 0; font-size: 13px; color: #334155;">
                      📷 <strong>Photo Copy:</strong> ${photoFileName}
                    </td>
                  </tr>
                </table>
              </div>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 18px 34px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; line-height: 1.5;">
              Enfycon Inc. Careers Notification &bull; Received ${timestampIST} IST
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    // ── Candidate Acknowledgment Email (100% Inline CSS & Table Layout) ──
    const candidateHtmlBody = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Application Received: ${displayPosition}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-text-size-adjust: 100%;">
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 30px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 16px rgba(0,0,0,0.05);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background-color: #06091a; background: linear-gradient(135deg, #06091a 0%, #0d1535 60%, #172554 100%); padding: 36px 32px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0 0 8px 0; font-size: 24px; font-weight: 800; letter-spacing: -0.01em;">
                Application Received
              </h1>
              <p style="color: #94a3b8; margin: 0; font-size: 14px;">
                Thank you for applying to Enfycon Inc.
              </p>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 32px 34px; color: #334155; line-height: 1.65; font-size: 14.5px;">
              <p style="font-size: 17px; font-weight: 700; color: #0f172a; margin-top: 0; margin-bottom: 14px;">
                Hi ${firstName || name},
              </p>
              
              <p style="margin: 0 0 16px 0;">
                We have successfully received your application for the <strong>${displayPosition}</strong> position at <strong>Enfycon Inc</strong>.
              </p>

              <!-- Application Confirmation Card -->
              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f0f9ff; border: 1px solid #bae6fd; border-radius: 10px; margin: 20px 0;">
                <tr>
                  <td style="padding: 16px 20px;">
                    <div style="font-size: 13.5px; color: #0369a1; font-weight: 700; margin-bottom: 6px;">
                      ✓ Position Applied: ${displayPosition}
                    </div>
                    <div style="font-size: 13px; color: #0284c7;">
                      ✓ Status: Application Materials &amp; Photo Copy Received
                    </div>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 14px 0;">
                Our recruitment and talent acquisition team is actively reviewing your qualifications and profile. If your skills match our open requirements, a talent specialist will connect with you directly to schedule an introductory interview.
              </p>

              <p style="margin: 0 0 24px 0;">
                We appreciate your interest in joining Enfycon and building high-impact technology solutions together.
              </p>

              <!-- Sign-off Block -->
              <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 13.5px; color: #334155; line-height: 1.5;">
                <div style="font-weight: 700; color: #0f172a; font-size: 14px;">Talent Acquisition Team</div>
                <div style="color: #64748b;">Enfycon Inc.</div>
                <div style="color: #94a3b8; font-size: 12.5px; margin-top: 2px;">USA &bull; India &bull; UAE</div>
                <div style="margin-top: 8px;">
                  <a href="https://www.enfycon.com" style="color: #0284c7; text-decoration: none; font-weight: 600;">www.enfycon.com</a>
                </div>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 34px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; text-align: center; line-height: 1.5;">
              &copy; ${new Date().getFullYear()} Enfycon Inc. All rights reserved.<br />
              This is an automated confirmation from Enfycon Careers. Please do not reply directly to this email.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const isIndia = division === "india" || country.toLowerCase() === "india" || jobCode.startsWith("IND");

    if (isIndia) {
      // ── India Domestic Staffing: Push directly into assigned BDM's Submissions section in EnfyJobs ATS ──
      // Note: Zero emails are sent to BDM's personal email inbox as per design requirements.
      try {
        console.log(`[Careers /api/career/apply] Ingesting India application into EnfyJobs BDM Submissions pipeline for job: ${enfyJobId || jobCode || jobId}`);
        await submitCandidateToEnfyJobsSubmissions({
          jobId,
          enfyJobId,
          jobCode,
          name,
          firstName,
          middleName,
          lastName,
          email,
          phone,
          currentCtc,
          expectedCtc,
          noticePeriod,
          workAuthorization,
          city,
          state,
          country,
          location,
          address,
          zipCode,
          experience,
          qualification,
          linkedin,
          message,
          resumeFile,
          photoFile,
        });
        console.log(`✅ [Careers] Candidate ${name} successfully placed in BDM Submissions section on EnfyJobs ATS`);
      } catch (enfyAtsErr) {
        console.error("⚠️ [Careers] EnfyJobs ATS Submissions Ingestion error:", enfyAtsErr?.message || enfyAtsErr);
        // Fail-safe audit email ONLY to admin backup (sahadeb@enfycon.com) if ATS API fails, so resume/data is never lost
        try {
          const fromEmail = process.env.AZURE_USER_ID || "info@enfycon.com";
          await sendMail({
            subject: `[ATS Sync Warning - India Staffing] ${displayPosition} — ${name}`,
            content: `<p style="color:#dc2626;font-weight:bold;font-size:15px;">⚠️ Notice: Could not automatically create submission in EnfyJobs ATS (${String(enfyAtsErr?.message || enfyAtsErr).replace(/</g, "&lt;")}). Candidate details and attachments are backed up below:</p>` + htmlBody,
            toRecipients: ["sahadeb@enfycon.com"],
            attachments,
            fromAddress: fromEmail,
            mailboxUserId: fromEmail,
            fromName: "EnfyJobs System Backup",
          });
        } catch (backupMailErr) {
          console.error("Failed to dispatch backup admin email:", backupMailErr?.message || backupMailErr);
        }
      }
    } else {
      // ── US / Global / Ceipal Enterprise Applications: Standard HR Dispatch ──
      const getRecipients = () => {
        const configured = process.env.CAREER_EMAIL_RECIPIENTS || process.env.ADMIN_EMAIL_RECIPIENTS;
        const defaultRecipients = ["info@enfycon.com", "sahadeb@enfycon.com", "ritu@enfycon.com"];
        if (!configured) return defaultRecipients;

        try {
          if (configured.startsWith("[") && configured.endsWith("]")) {
            const parsed = JSON.parse(configured);
            if (Array.isArray(parsed) && parsed.length > 0) {
              return parsed[0].split(",").map((e) => e.trim()).filter((e) => e.includes("@"));
            }
          }
          return configured.split(",").map((e) => e.trim()).filter((e) => e.includes("@"));
        } catch (e) {
          return defaultRecipients;
        }
      };

      const recipients = getRecipients();
      const fromEmail = process.env.AZURE_USER_ID || "info@enfycon.com";

      // Dispatch Email to Enfycon US HR Team
      await sendMail({
        subject: `[US Career Application] ${displayPosition} — ${name}`,
        content: htmlBody,
        toRecipients: recipients,
        attachments,
        fromAddress: fromEmail,
        mailboxUserId: fromEmail,
        fromName: "Enfycon Careers",
      });
    }

    // 2. Dispatch Confirmation to Candidate (error-isolated so applicant never gets 500 if candidate mail delivery encounters an edge case)
    if (email) {
      try {
        await sendMail({
          subject: `Application Received: ${displayPosition} — Enfycon Inc`,
          content: candidateHtmlBody,
          toRecipients: [email],
          fromAddress: fromEmail,
          mailboxUserId: fromEmail,
          fromName: "Enfycon Careers",
        });
        console.log(`✅ Candidate confirmation email dispatched to: ${email}`);
      } catch (candidateMailErr) {
        console.error("⚠️ Failed to dispatch candidate confirmation email:", candidateMailErr);
      }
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
