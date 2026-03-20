import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";
import { sanitizeContactForm } from "@/libs/security";

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const GCC_AUTO_REPLY_SUBJECT = "GCC Setup in Odisha (Bhubaneswar) – enfycon India";

const verifyTurnstile = async ({ token, ip }) => {
    const secret = process.env.TURNSTILE_SECRET_KEY;

    if (!secret) {
        if (process.env.NODE_ENV === "production") {
            return "Turnstile is not configured.";
        }

        console.warn("TURNSTILE_SECRET_KEY is missing. Skipping Turnstile verification in non-production.");
        return null;
    }

    if (!token) {
        return "Missing Turnstile token.";
    }

    if (secret.startsWith("6L")) {
        const message = "TURNSTILE_SECRET_KEY appears to be a reCAPTCHA secret. Use your Cloudflare Turnstile secret key.";
        console.warn(message);
        return message;
    }

    const body = new URLSearchParams({
        secret,
        response: token,
    });

    if (ip) {
        body.set("remoteip", ip);
    }

    const verifyResponse = await fetch(TURNSTILE_VERIFY_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
    });

    const verification = await verifyResponse.json();

    if (!verification.success) {
        const errorCodes = Array.isArray(verification["error-codes"])
            ? verification["error-codes"].join(", ")
            : "unknown_error";
        console.warn("Turnstile verification failed:", verification);

        return `Turnstile verification failed (${errorCodes}).`;
    }

    return null;
};

const escapeHtml = (value = "") =>
    String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const formatErrorForLogs = (error) => {
    const response = error?.response || {};
    const responseBody = response?.body || error?.body;
    const parsedResponseBody =
        typeof responseBody === "string" ? responseBody : JSON.stringify(responseBody || {});

    return {
        name: error?.name || null,
        message: error?.message || null,
        code: error?.code || response?.code || null,
        statusCode: error?.statusCode || response?.statusCode || null,
        requestId:
            error?.requestId ||
            responseBody?.error?.innerError?.["request-id"] ||
            responseBody?.error?.innerError?.requestId ||
            null,
        responseBody: parsedResponseBody,
        stack: error?.stack || null,
    };
};

const buildEmailShell = (content, title) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: 'Segoe UI', Arial, sans-serif; color: #1f2937;">
    <div style="max-width: 700px; margin: 32px auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);">
        <div style="background-color: #0f172a; background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); padding: 24px 32px;">
            <img src="https://enfycon.com/images/logos/enfycon-white.png" alt="enfycon" style="height: 36px; width: auto; display: block;">
        </div>
        <div style="padding: 32px;">
            ${content}
        </div>
        <div style="background-color: #f8fafc; padding: 16px 24px; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0; font-size: 12px; color: #64748b;">
                © ${new Date().getFullYear()} enfycon. All rights reserved.
            </p>
        </div>
    </div>
</body>
</html>
`;

export async function POST(request) {
    let failedStep = "init";
    let requestContext = {};

    try {
        const rawData = await request.json();
        const { isValid, cleanedData, errors } = sanitizeContactForm(rawData);

        if (!isValid) {
            return NextResponse.json(
                { success: false, error: errors.join(" ") },
                { status: 400 }
            );
        }

        const {
            firstName,
            lastName,
            email,
            mobile,
            subject,
            company,
            requirement,
            message,
        } = cleanedData;

        const turnstileToken = rawData.turnstileToken;
        const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
        const turnstileError = await verifyTurnstile({
            token: turnstileToken,
            ip,
        });

        if (turnstileError) {
            return NextResponse.json({ success: false, error: turnstileError }, { status: 400 });
        }

        const isBrochureLead = rawData.subject === "Brochure Download";

        const primaryAdminEmail = process.env.AZURE_USER_ID;
        const senderMailbox = process.env.AZURE_GCC_SENDER_EMAIL || primaryAdminEmail;
        const receiverMailbox = process.env.AZURE_GCC_RECEIVER_EMAIL || senderMailbox;
        const graphMailboxUserId = senderMailbox; // Force using the alias as the account identifier
        
        requestContext = {
            senderMailbox,
            graphMailboxUserId,
            receiverMailbox,
            primaryAdminEmail,
            ip: ip || null,
            email,
            subject,
        };

        if (!process.env.AZURE_CLIENT_ID || !process.env.AZURE_CLIENT_SECRET || !process.env.AZURE_TENANT_ID) {
            console.log("\x1b[33m%s\x1b[0m", "--- GCC Contact Demo Mode ---");
            console.log("Data received:", { firstName, lastName, email, mobile, subject, company, requirement, message });
            console.log("To enable real emails, set AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET, AZURE_GCC_SENDER_EMAIL, and AZURE_GCC_MAILBOX_OWNER.");
            console.log("\x1b[33m%s\x1b[0m", "------------------------------");

            return NextResponse.json({
                success: true,
                message: "Form submitted (DEMO MODE). To receive real emails, please configure Azure credentials."
            });
        }

        if (!senderMailbox || !graphMailboxUserId) {
            return NextResponse.json(
                {
                    success: false,
                    error: "GCC email sender is not configured. Set AZURE_GCC_SENDER_EMAIL and AZURE_GCC_MAILBOX_OWNER.",
                },
                { status: 500 }
            );
        }

        const plainSubject = isBrochureLead ? "Brochure Download Lead" : (subject || "GCC Setup");
        const safeName = escapeHtml(`${firstName} ${lastName}`.trim() || firstName || "Client");
        const safeEmail = escapeHtml(email);
        const safePhone = escapeHtml(mobile || "-");
        const safeSubject = escapeHtml(plainSubject);
        const safeMessage = escapeHtml(message || "-").replace(/\n/g, "<br>");

        const adminBody = `
            <h2 style="margin-top: 0; font-size: 22px; color: #0f172a;">${isBrochureLead ? "New Brochure Download Lead" : "New GCC Inquiry"}</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 18px;">
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 140px;">Name</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${safeName}</td>
                </tr>
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${safeEmail}" style="color: #1d4ed8; text-decoration: none;">${safeEmail}</a></td>
                </tr>
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Phone</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${safePhone}</td>
                </tr>
                ${company && company !== "-" ? `
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Company</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${escapeHtml(company)}</td>
                </tr>` : ""}
                ${requirement ? `
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Requirement</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${escapeHtml(requirement)}</td>
                </tr>` : ""}
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Subject</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${safeSubject}</td>
                </tr>
                ${message ? `
                <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; vertical-align: top;">Details</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #1f2937; line-height: 1.6;">${safeMessage}</td>
                </tr>` : ""}
            </table>
        `;

        const userBody = `
            <p style="margin-top: 0; color: #0f172a;">Dear ${safeName},</p>
            <p style="line-height: 1.75; color: #334155;">
                Thank you for contacting enfycon regarding your Global Capability Center (GCC) expansion plans.
            </p>
            <p style="line-height: 1.75; color: #334155;">
                enfycon supports multinational enterprises in establishing secure, compliant, and scalable GCC operations in India, with a strategic presence in Odisha, specifically Bhubaneswar — an emerging technology and innovation hub. The region provides access to a strong STEM graduate ecosystem, stable workforce retention metrics, competitive cost structures (20–35% lower than Tier-1 IT cities), and supportive state-level IT policies.
            </p>
            <p style="line-height: 1.75; color: #334155;">
                Our end-to-end GCC framework covers entity setup, regulatory compliance, enterprise-grade infrastructure, cybersecurity alignment, talent acquisition, payroll governance, and ongoing operational management — ensuring seamless integration with global headquarters.
            </p>
            <p style="line-height: 1.75; color: #334155;">
                Odisha's evolving digital ecosystem allows enterprises to diversify delivery risk while maintaining operational efficiency and long-term scalability.
            </p>
            <p style="line-height: 1.75; color: #334155;">
                A senior member of our leadership team will respond within one business day to initiate a structured discovery discussion.
            </p>
            <p style="line-height: 1.75; color: #334155;">
                We appreciate the opportunity to support your global expansion strategy.
            </p>
            
            <div style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 24px; font-size: 14px; color: #1e293b; line-height: 1.6;">
                <p style="margin: 0;">With Warm Regards,</p>
                <p style="margin: 10px 0 0 0; font-weight: 700; color: #0f172a; font-size: 16px;">GCC Team</p>
                <p style="margin: 0;">enfycon Inc.</p>
                <p style="margin: 0; color: #64748b;">USA | INDIA | UAE</p>
                <p style="margin: 10px 0 0 0;"><span style="font-weight: 600;">A:</span> N4/345, IRC Village, Bhubaneswar, Odisha 751015, India</p>
                <p style="margin: 10px 0 0 0;">
                    <span style="font-weight: 600;">E:</span> <a href="mailto:gcc@enfycon.com" style="color: #1e3a8a; text-decoration: none;">gcc@enfycon.com</a>
                    <span style="color: #cbd5e1; margin: 0 8px;">|</span>
                    <span style="font-weight: 600;">W:</span> <a href="https://www.enfycon.com" style="color: #1e3a8a; text-decoration: none;">www.enfycon.com</a>
                </p>
                <p style="margin: 5px 0 0 0;"><span style="font-weight: 600;">P:</span> +91 674 351 3070</p>
            </div>
            
            <div style="margin-top: 20px; border-radius: 8px; overflow: hidden;">
                <img src="https://enfycon.com/images/email/email-branding.jpeg" alt="Empowering Business with Technology" style="display: block; width: 100%; height: auto; max-width: 600px;">
            </div>
        `;

        failedStep = "send-admin-email";
        await sendMail({
            subject: `New GCC Inquiry: ${plainSubject}`,
            content: buildEmailShell(adminBody, "New GCC Inquiry"),
            toRecipients: [receiverMailbox],
            fromName: "enfycon GCC",
            mailboxUserId: graphMailboxUserId,
            fromAddress: senderMailbox,
        });

        let autoReplyFailed = false;

        try {
            failedStep = "send-auto-reply";
            console.log(`Attempting GCC auto-reply to: ${email}`);
            await sendMail({
                subject: GCC_AUTO_REPLY_SUBJECT,
                content: buildEmailShell(userBody, GCC_AUTO_REPLY_SUBJECT),
                toRecipients: [email],
                fromName: "enfycon GCC",
                mailboxUserId: graphMailboxUserId,
                fromAddress: senderMailbox,
            });
            console.log(`GCC auto-reply successfully sent to: ${email}`);
        } catch (autoReplyError) {
            autoReplyFailed = true;
            console.error(`GCC auto-reply failed for ${email}:`, autoReplyError?.message || autoReplyError);
        }

        return NextResponse.json({
            success: true,
            message: autoReplyFailed
                ? "Thank you. Your GCC inquiry has been received. Our team will contact you shortly."
                : "Thank you. Your GCC inquiry has been received.",
        });
    } catch (error) {
        const safeErrorMessage = error?.message || "Failed to send GCC inquiry email.";
        const errorDetails = formatErrorForLogs(error);

        console.error("GCC contact API error:", {
            failedStep,
            requestContext,
            error: errorDetails,
        });

        return NextResponse.json(
            {
                success: false,
                error: process.env.NODE_ENV === "production"
                    ? "Failed to send GCC inquiry email."
                    : `Failed to send GCC inquiry email. ${safeErrorMessage}`,
            },
            { status: 500 }
        );
    }
}
