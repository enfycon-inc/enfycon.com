import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";
import { submitCandidateToEnfyJobsSubmissions, getJobByIdOrCode } from "@/libs/ceipalV2Client";
import { getJobMinExperience } from "@/libs/experienceParser";
import { verifyTurnstileToken } from "@/libs/turnstile";
import { validatePhoneNumber } from "@/libs/phoneValidator";

// In-memory sliding window double-submission guard (Zero Database)
if (!globalThis.__active_career_submissions) {
  globalThis.__active_career_submissions = new Map();
}
const activeSubmissions = globalThis.__active_career_submissions;

export async function POST(request) {
  try {
    const formData = await request.formData();

    // 0. Cloudflare Turnstile Bot Shield Verification
    const turnstileToken = (formData.get("cf-turnstile-response") || "").trim();
    const forwarded = request.headers.get("x-forwarded-for") || request.headers.get("cf-connecting-ip") || "127.0.0.1";
    const clientIp = forwarded.split(",")[0].trim();

    const turnstileCheck = await verifyTurnstileToken({
      token: turnstileToken,
      ip: clientIp,
      expectedAction: "career_apply",
      expectedHostname: ["enfycon.com", "www.enfycon.com"],
    });

    if (!turnstileCheck.success) {
      return NextResponse.json(
        { success: false, error: turnstileCheck.error },
        { status: 403 }
      );
    }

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
    const jobSlug = (formData.get("jobSlug") || formData.get("slug") || "").trim();
    let linkedin = (formData.get("linkedin") || "").trim();
    if (linkedin) {
      if (!/^https?:\/\//i.test(linkedin)) {
        linkedin = `https://${linkedin}`;
      }
      linkedin = linkedin.replace(/^http:\/\//i, "https://");
      linkedin = linkedin.replace(/^https:\/\/([a-z0-9_-]+\.)?linkedin\.com/i, "https://www.linkedin.com");
    }
    const message = (formData.get("message") || "").trim();
    const division = (formData.get("division") || "").trim().toLowerCase();
    const noticePeriod = (formData.get("noticePeriod") || "").trim();
    const currentCtc = (formData.get("currentCtc") || "").trim();
    const expectedCtc = (formData.get("expectedCtc") || "").trim();
    const compensationInputUnit = (formData.get("compensationInputUnit") || "").trim();
    const contractDuration = (formData.get("contractDuration") || "").trim();
    const contractType = (formData.get("contractType") || "").trim();
    const totalExperienceYears = (formData.get("totalExperienceYears") || "").trim();
    const relevantExperienceYears = (formData.get("relevantExperienceYears") || "").trim();
    const jdMinExperienceParam = (formData.get("jdMinExperience") || "").trim();
    const currentCompany = (formData.get("currentCompany") || "").trim();
    const preferredLocations = (formData.get("preferredLocations") || "").trim();
    const resumeFile = formData.get("resume"); // File object
    const photoFile = formData.get("photo");   // File object

    const isIndia =
      division === "india" ||
      country.toLowerCase() === "india" ||
      jobCode.toUpperCase().includes("IND") ||
      jobCode.toUpperCase().startsWith("KOL") ||
      jobCode.toUpperCase().startsWith("ENFY");

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Name, email, and phone number are required." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address (e.g. name@example.com)." },
        { status: 400 }
      );
    }

    // Phone number format validation (Server-side defense against dummy / garbage input)
    const phoneValidationError = validatePhoneNumber(phone, isIndia ? "IN" : (country === "India" ? "IN" : "US"));
    if (phoneValidationError) {
      return NextResponse.json(
        { success: false, error: phoneValidationError },
        { status: 400 }
      );
    }

    // In-flight duplicate check (protects against rapid multi-clicks within 15 seconds)
    const subKey = `${email.toLowerCase()}:${(jobCode || jobId || jobSlug || "gen").toLowerCase()}`;
    const now = Date.now();
    const lastSubTime = activeSubmissions.get(subKey);
    if (lastSubTime && now - lastSubTime < 15000) {
      return NextResponse.json(
        { success: false, error: "Your application is currently being submitted. Please do not submit repeatedly." },
        { status: 429 }
      );
    }
    activeSubmissions.set(subKey, now);

    // Prune stale in-memory deduplication entries (older than 10 mins)
    if (activeSubmissions.size > 200) {
      for (const [k, v] of activeSubmissions.entries()) {
        if (now - v > 10 * 60 * 1000) activeSubmissions.delete(k);
      }
    }

    // CTC non-negative validation
    if (currentCtc && parseFloat(currentCtc) < 0) {
      return NextResponse.json(
        { success: false, error: "Current compensation cannot be a negative value." },
        { status: 400 }
      );
    }
    if (expectedCtc && parseFloat(expectedCtc) < 0) {
      return NextResponse.json(
        { success: false, error: "Expected compensation cannot be a negative value." },
        { status: 400 }
      );
    }

    // LinkedIn URL validation
    if (isIndia || linkedin) {
      const linkedinPattern = /^(https?:\/\/)?(([\w-]+\.)?linkedin\.com\/(in|pub)\/[a-zA-Z0-9_\-%\/]+(\?[\w=&%-]*)?)$/i;
      if (!linkedin || !linkedinPattern.test(linkedin)) {
        return NextResponse.json(
          { success: false, error: "Please enter a valid LinkedIn profile URL (e.g. https://www.linkedin.com/in/username)." },
          { status: 400 }
        );
      }
    }

    // Experience validation: relevant <= total & enforce JD minimum requirement
    let requiredMinExp = parseFloat(jdMinExperienceParam || "0");
    if ((!requiredMinExp || isNaN(requiredMinExp)) && (jobCode || jobId || jobSlug)) {
      try {
        const jobObj = await getJobByIdOrCode(jobCode || jobId || jobSlug);
        if (jobObj) {
          requiredMinExp = getJobMinExperience(jobObj);
        }
      } catch (err) {
        console.warn("[/api/career/apply] Could not lookup job for min experience:", err.message);
      }
    }

    if (totalExperienceYears && relevantExperienceYears) {
      const tExp = parseFloat(totalExperienceYears);
      const rExp = parseFloat(relevantExperienceYears);
      if (!isNaN(tExp) && !isNaN(rExp) && rExp > tExp) {
        return NextResponse.json(
          { success: false, error: `Relevant experience (${rExp} yrs) cannot exceed Total experience (${tExp} yrs).` },
          { status: 400 }
        );
      }
    }

    if (requiredMinExp > 0) {
      if (relevantExperienceYears) {
        const rExp = parseFloat(relevantExperienceYears);
        if (!isNaN(rExp) && rExp < requiredMinExp) {
          return NextResponse.json(
            {
              success: false,
              error: `Application cannot be submitted: This position requires a minimum of ${requiredMinExp} years of relevant experience in this stack as specified in the Job Description. (You entered ${rExp} yrs)`
            },
            { status: 400 }
          );
        }
      }
      if (totalExperienceYears) {
        const tExp = parseFloat(totalExperienceYears);
        if (!isNaN(tExp) && tExp < requiredMinExp) {
          return NextResponse.json(
            {
              success: false,
              error: `Application cannot be submitted: This position requires a minimum of ${requiredMinExp} years of total experience as specified in the Job Description. (You entered ${tExp} yrs)`
            },
            { status: 400 }
          );
        }
      }
    }

    // Build attachments array for Microsoft Graph
    const attachments = [];

    // 1. Resume File Validation & Attachment
    let resumeFileName = "Not Attached";
    if (resumeFile && typeof resumeFile === "object" && resumeFile.size > 0 && resumeFile.name && resumeFile.name !== "undefined") {
      // 1. Size check: maximum 8 MB
      if (resumeFile.size > 8 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, error: "Resume file size exceeds the 8 MB limit. Please upload a smaller document." },
          { status: 400 }
        );
      }

      // 2. Extension check: .pdf or .docx
      const fileNameLower = (resumeFile.name || "").toLowerCase();
      const isPdfExt = fileNameLower.endsWith(".pdf");
      const isDocxExt = fileNameLower.endsWith(".docx");

      if (!isPdfExt && !isDocxExt) {
        return NextResponse.json(
          { success: false, error: "Please upload a valid PDF or DOCX resume document." },
          { status: 400 }
        );
      }

      // 3. Inspect binary magic bytes
      const resumeBytes = await resumeFile.arrayBuffer();
      const uint8 = new Uint8Array(resumeBytes);

      // PDF magic bytes: '%PDF' (0x25 0x50 0x44 0x46)
      const hasPdfHeader = uint8.length >= 4 && uint8[0] === 0x25 && uint8[1] === 0x50 && uint8[2] === 0x44 && uint8[3] === 0x46;
      // DOCX magic bytes (ZIP header): 'PK\x03\x04' (0x50 0x4B 0x03 0x04)
      const hasDocxHeader = uint8.length >= 4 && uint8[0] === 0x50 && uint8[1] === 0x4B && uint8[2] === 0x03 && uint8[3] === 0x04;

      if (!hasPdfHeader && !hasDocxHeader) {
        return NextResponse.json(
          { success: false, error: "The uploaded file is not a valid PDF or DOCX document. Please choose a valid resume file." },
          { status: 400 }
        );
      }

      // 4. Detailed Office OpenXML structure check for DOCX (prevents arbitrary renamed ZIPs/executables)
      if (hasDocxHeader) {
        const headSample = Buffer.from(resumeBytes.slice(0, Math.min(resumeBytes.byteLength, 4096))).toString("latin1");
        const tailSample = Buffer.from(resumeBytes.slice(Math.max(0, resumeBytes.byteLength - 4096))).toString("latin1");
        const isGenuineDocx =
          headSample.includes("[Content_Types].xml") ||
          headSample.includes("word/") ||
          tailSample.includes("[Content_Types].xml") ||
          tailSample.includes("word/");

        if (!isGenuineDocx) {
          return NextResponse.json(
            { success: false, error: "The uploaded document is not a valid Word (.docx) document. Please upload a genuine DOCX or PDF resume." },
            { status: 400 }
          );
        }
      }

      const resumeBase64 = Buffer.from(resumeBytes).toString("base64");
      // Sanitize filename to prevent path traversal or control characters
      const rawSafeName = (resumeFile.name || `${name.replace(/\s+/g, "_")}_Resume.pdf`)
        .replace(/\.\./g, "")
        .replace(/[/\\]/g, "_")
        .replace(/[\x00-\x1f\x7f]/g, "")
        .trim();
      resumeFileName = rawSafeName.slice(0, 100) || "Candidate_Resume.pdf";
      attachments.push({
        "@odata.type": "#microsoft.graph.fileAttachment",
        name: resumeFileName,
        contentType: hasPdfHeader ? "application/pdf" : "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        contentBytes: resumeBase64,
      });
    } else if (isIndia) {
      return NextResponse.json(
        { success: false, error: "Resume is required. Please upload a valid PDF or DOCX resume document." },
        { status: 400 }
      );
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
                ${workAuthorization ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Work Authorization
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                    ${workAuthorization}
                  </td>
                </tr>` : ""}
                ${currentCompany ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Current Employer / Company
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                    ${currentCompany}
                  </td>
                </tr>` : ""}
                ${totalExperienceYears ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Total Experience
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                    ${totalExperienceYears} Years
                  </td>
                </tr>` : ""}
                ${relevantExperienceYears ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Relevant Experience
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 600;">
                    ${relevantExperienceYears} Years
                  </td>
                </tr>` : ""}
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
                    ${compensationInputUnit === "MONTH" ? "Current Rate" : "Current CTC"}
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${currentCtc} ${compensationInputUnit === "MONTH" ? "₹ / Month" : "LPA"}
                  </td>
                </tr>` : ""}
                ${expectedCtc ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    ${compensationInputUnit === "MONTH" ? "Expected Rate" : "Expected CTC"}
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0284c7; font-weight: 700;">
                    ${expectedCtc} ${compensationInputUnit === "MONTH" ? "₹ / Month" : "LPA"}
                  </td>
                </tr>` : ""}
                ${contractDuration ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Contract Availability
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${contractDuration}
                  </td>
                </tr>` : ""}
                ${contractType ? `
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Engagement Model
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${contractType}
                  </td>
                </tr>` : ""}
                <tr>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 11.5px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em;">
                    Current Location
                  </td>
                  <td style="padding: 9px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; color: #0f172a; font-weight: 500;">
                    ${location || city || "Not specified"}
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
                      ✓ Status: Application &amp; Profile Documents Received
                    </div>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 14px 0;">
                Our recruitment and talent acquisition team is actively reviewing your qualifications and profile. If your skills match our open requirements, a talent specialist will connect with you directly to schedule an introductory interview.
              </p>

              <p style="margin: 0 0 24px 0;">
                Thank you for exploring career opportunities with Enfycon. We are excited about your potential and our talent team will reach out to discuss the next steps.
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

    const fromEmail = process.env.AZURE_USER_ID || "info@enfycon.com";

    if (isIndia) {
      // ── India Domestic Staffing: Push directly into Account Manager's pipeline in EnfyJobs ATS ──
      try {
        console.log(`[Careers /api/career/apply] Ingesting India application into EnfyJobs Account Manager ATS pipeline for job: ${jobSlug || enfyJobId || jobCode || jobId}`);
        const atsResult = await submitCandidateToEnfyJobsSubmissions({
          jobId,
          jobSlug,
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
          compensationInputUnit,
          contractDuration,
          contractType,
          noticePeriod,
          workAuthorization,
          city,
          state,
          country,
          location,
          address,
          zipCode,
          experience,
          totalExperienceYears,
          relevantExperienceYears,
          currentCompany,
          preferredLocations,
          qualification,
          linkedin,
          message,
          resumeFile,
          photoFile,
        });
        console.log(`✅ [Careers] Candidate ${name} successfully placed in Account Manager ATS pipeline on EnfyJobs (Reference: ${atsResult?.reference || JSON.stringify(atsResult)})`);

        // On SUCCESS: Do NOT email INDIA_CAREER_EMAIL_RECIPIENTS (they will see candidate directly in EnfyJobs ATS pipeline)
        // Only dispatch the acknowledgment confirmation email to the candidate:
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

        return NextResponse.json(
          {
            success: true,
            message: "Application submitted successfully.",
            reference: atsResult?.reference || undefined,
          },
          { status: 200 }
        );

      } catch (enfyAtsErr) {
        console.error("⚠️ [Careers] EnfyJobs ATS Submissions Ingestion error:", enfyAtsErr?.message || enfyAtsErr);
        
        // ONLY on FAILURE / ATS error: Dispatch full candidate application & resume to INDIA_CAREER_EMAIL_RECIPIENTS
        try {
          const getIndiaRecipients = () => {
            const configured = process.env.INDIA_CAREER_EMAIL_RECIPIENTS || process.env.ADMIN_EMAIL_RECIPIENTS;
            const defaultRecipients = ["sahadeb@enfycon.com", "info@enfycon.com"];
            if (!configured) return defaultRecipients;
            try {
              if (configured.startsWith("[") && configured.endsWith("]")) {
                const parsed = JSON.parse(configured);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  return parsed
                    .flatMap((e) => (typeof e === "string" ? e.split(",") : [e]))
                    .map((e) => String(e).trim())
                    .filter((e) => e.includes("@"));
                }
              }
              return configured.split(",").map((e) => e.trim()).filter((e) => e.includes("@"));
            } catch (e) {
              return defaultRecipients;
            }
          };

          const indiaRecipients = getIndiaRecipients();
          await sendMail({
            subject: `[ATS Submission Failed - India Staffing] ${displayPosition} — ${name}`,
            content: `<div style="background:#fee2e2;border:1px solid #f87171;padding:12px 18px;border-radius:8px;margin-bottom:16px;color:#991b1b;font-size:14px;"><strong>⚠️ ATS Ingestion Error:</strong> Direct submission into EnfyJobs ATS failed (${String(enfyAtsErr?.message || enfyAtsErr).replace(/</g, "&lt;")}).<br/>The candidate was <strong>NOT</strong> sent a confirmation email. Full candidate profile and resume have been delivered below for manual review and entry:</div>` + htmlBody,
            toRecipients: indiaRecipients,
            attachments,
            fromAddress: fromEmail,
            mailboxUserId: fromEmail,
            fromName: "Enfycon Staffing Alert",
          });
          console.log(`⚠️ [Careers] Fallback notification with resume dispatched to India HR recipients: ${indiaRecipients.join(", ")}`);
        } catch (backupMailErr) {
          console.error("Failed to dispatch backup admin email:", backupMailErr?.message || backupMailErr);
        }

        // Parse user-friendly error from ATS response
        let userErrorMessage = "Application could not be processed by ATS. Please check your details and try again.";
        if (enfyAtsErr?.message) {
          try {
            const rawMsg = enfyAtsErr.message;
            const jsonStart = rawMsg.indexOf("{");
            if (jsonStart !== -1) {
              const parsed = JSON.parse(rawMsg.slice(jsonStart));
              if (parsed?.message) {
                userErrorMessage = Array.isArray(parsed.message) ? parsed.message.join(", ") : parsed.message;
              }
            } else {
              userErrorMessage = rawMsg;
            }
          } catch {
            userErrorMessage = enfyAtsErr.message;
          }
        }

        // Return HTTP 400 error to candidate and DO NOT send candidate confirmation email
        return NextResponse.json(
          { success: false, error: userErrorMessage },
          { status: 400 }
        );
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

      // Dispatch Confirmation to Candidate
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
    }

  } catch (err) {
    console.error("❌ /api/career/apply error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to submit application. Please try again." },
      { status: 500 }
    );
  }
}
