import { NextResponse } from "next/server";
import { sendMail } from "@/libs/graphClient";
import fs from "fs";
import path from "path";

// Branded email wrapper matching enfycon brand
const getEmailTemplate = (content, previewText) => `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${previewText}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
        <div style="max-width: 600px; margin: 30px auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.15);">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #090e1a 0%, #0f172a 100%); padding: 32px 24px; text-align: center; border-bottom: 2px solid #38bdf8;">
                <img src="https://enfycon.com/images/logos/enfycon-white.png" alt="enfycon" style="height: 38px; width: auto; display: block; margin: 0 auto;">
                <p style="margin: 12px 0 0; color: #94a3b8; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase;">Growth & Go-To-Market Acceleration</p>
            </div>

            <!-- Content Area -->
            <div style="padding: 36px 32px; background-color: #ffffff;">
                ${content}
            </div>
           
            <!-- Footer -->
            <div style="background-color: #f8fafc; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
                    enfycon Inc • Global Technology & Growth Partner
                </p>
                <p style="margin: 0; color: #94a3b8; font-size: 12px;">
                    &copy; ${new Date().getFullYear()} enfycon. All rights reserved.
                </p>
            </div>
        </div>
    </body>
    </html>
`;

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, workEmail, company, website, challenge } = body;

        // Validation
        if (!name || !workEmail || !company || !website || !challenge) {
            return NextResponse.json(
                { success: false, error: "All required fields must be provided." },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(workEmail)) {
            return NextResponse.json(
                { success: false, error: "Please enter a valid work email." },
                { status: 400 }
            );
        }

        const submission = {
            id: `gtm_${Date.now()}`,
            name,
            workEmail,
            company,
            website,
            challenge,
            createdAt: new Date().toISOString(),
        };

        // 1. Persist lead locally to data/gtm-leads.json
        try {
            const leadsFilePath = path.join(process.cwd(), "public", "data", "gtm-leads.json");
            let existingLeads = [];
            if (fs.existsSync(leadsFilePath)) {
                const fileData = fs.readFileSync(leadsFilePath, "utf8");
                existingLeads = JSON.parse(fileData || "[]");
            }
            existingLeads.unshift(submission);
            fs.writeFileSync(leadsFilePath, JSON.stringify(existingLeads, null, 2), "utf8");
        } catch (fsErr) {
            console.warn("Could not save to local leads backup:", fsErr.message);
        }

        // 2. Terminal console log
        console.log("\x1b[36m%s\x1b[0m", "========================================");
        console.log("\x1b[32m%s\x1b[0m", "🚀 NEW GTM STRATEGY REQUEST RECEIVED:");
        console.log(`👤 Name:       ${name}`);
        console.log(`📧 Email:      ${workEmail}`);
        console.log(`🏢 Company:    ${company}`);
        console.log(`🌐 Website:    ${website}`);
        console.log(`🎯 Challenge:  ${challenge}`);
        console.log(`⏰ Time:       ${submission.createdAt}`);
        console.log("\x1b[36m%s\x1b[0m", "========================================");

        // 3. Email notifications via Azure Graph Client
        const hasAzure =
            process.env.AZURE_CLIENT_ID &&
            process.env.AZURE_CLIENT_SECRET &&
            process.env.AZURE_TENANT_ID &&
            process.env.AZURE_USER_ID;

        if (hasAzure) {
            const adminEmail = process.env.AZURE_USER_ID;

            // Exclusive recipient parser for GTM Strategy leads (sandy@enfycon.com and sahadeb@enfycon.com)
            const getRecipients = () => {
                const recipientsVar = process.env.GTM_ADMIN_EMAIL || '["sandy@enfycon.com,sahadeb@enfycon.com"]';

                let list = [];
                try {
                    const parsed = JSON.parse(recipientsVar);
                    if (Array.isArray(parsed)) {
                        list = parsed;
                    } else {
                        list = [String(parsed)];
                    }
                } catch (e) {
                    list = [recipientsVar];
                }

                const resolved = list
                    .flatMap((item) => String(item).split(","))
                    .map((email) => email.replace(/[\[\]"']/g, "").trim())
                    .filter((email) => email.length > 0 && email.includes("@"));

                return resolved.length > 0 ? resolved : ["sandy@enfycon.com", "sahadeb@enfycon.com"];
            };

            const recipients = getRecipients();

            // Admin Email Content
            const adminBody = `
                <h3 style="color: #0f172a; margin-top: 0; font-size: 18px; border-bottom: 2px solid #38bdf8; padding-bottom: 12px; margin-bottom: 20px;">
                    New GTM Strategy Lead Submission
                </h3>
                <p style="color: #475569; font-size: 14px; margin-bottom: 20px;">
                    A prospect has submitted the Free GTM Strategy form on <a href="https://enfycon.com/services/digital-marketing/gtm-strategy" style="color: #2563eb;">enfycon.com</a>:
                </p>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; width: 140px; font-size: 14px;">Name:</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600; font-size: 14px;">${name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Work Email:</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px;"><a href="mailto:${workEmail}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${workEmail}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Company / Brand:</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-size: 14px; font-weight: 500;">${company}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Website:</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px;"><a href="${website}" target="_blank" style="color: #2563eb; font-weight: 500;">${website}</a></td>
                    </tr>
                    <tr>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-weight: 600; font-size: 14px;">Primary Challenge:</td>
                        <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #e11d48; font-weight: 700; font-size: 14px;">${challenge}</td>
                    </tr>
                </table>
                <div style="background-color: #f8fafc; border-left: 4px solid #38bdf8; padding: 14px 16px; border-radius: 4px; font-size: 13px; color: #475569;">
                    <strong>Next Action:</strong> Review their website and assemble the tailored 30-60-90 day GTM briefing before scheduling the strategy call.
                </div>
            `;
            const adminEmailContent = getEmailTemplate(adminBody, `New GTM Strategy Lead: ${company}`);

            // Prospect Confirmation Email Content
            const userBody = `
                <h2 style="color: #0f172a; margin-top: 0; font-size: 20px; font-weight: 700;">
                    Thank you for applying, ${name}!
                </h2>
                <p style="color: #334155; font-size: 15px; line-height: 1.6;">
                    We have received your request for a customized <strong>Free Go-To-Market (GTM) Strategy</strong> for <strong>${company}</strong>.
                </p>
                <div style="background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%); border: 1px solid #bae6fd; border-radius: 8px; padding: 18px 20px; margin: 20px 0;">
                    <h4 style="margin: 0 0 10px; color: #0369a1; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">What We Are Building For You:</h4>
                    <ul style="margin: 0; padding-left: 20px; color: #1e293b; font-size: 14px; line-height: 1.6;">
                        <li><strong>01 — Ideal Customer:</strong> Identifying your Top 3 high-LTV customer segments.</li>
                        <li><strong>02 — Growth Channels:</strong> Pinpointing 3–5 validated channels to scale qualified demand.</li>
                        <li><strong>03 — Positioning:</strong> 1 defensible value proposition your customers instantly understand.</li>
                        <li><strong>04 — 30-60-90 Day Action Plan:</strong> Moving from strategy to weekly execution milestones.</li>
                    </ul>
                </div>
                <p style="color: #334155; font-size: 15px; line-height: 1.6;">
                    Our senior growth strategy team is analyzing your website (<strong><a href="${website}" style="color: #2563eb;">${website}</a></strong>) with a focus on your biggest challenge: <strong style="color: #0284c7;">${challenge}</strong>.
                </p>
                <p style="color: #334155; font-size: 15px; line-height: 1.6; margin-bottom: 24px;">
                    <strong>We will get back to you soon</strong> with your customized roadmap and to schedule your focused strategy briefing session.
                </p>
                <div style="border-top: 1px solid #e2e8f0; padding-top: 20px; margin-top: 24px; font-size: 14px; color: #64748b;">
                    <p style="margin: 0 0 4px; font-weight: 600; color: #0f172a;">enfycon Growth & Strategy Team</p>
                    <p style="margin: 0 0 4px;">Email: <a href="mailto:info@enfycon.com" style="color: #2563eb; text-decoration: none;">info@enfycon.com</a></p>
                    <p style="margin: 0;">Website: <a href="https://enfycon.com" style="color: #2563eb; text-decoration: none;">enfycon.com</a></p>
                </div>
            `;
            const userReceiptContent = getEmailTemplate(userBody, "Thank you for applying for your Free GTM Strategy");

            // Dispatch both emails independently with Promise.allSettled
            try {
                const results = await Promise.allSettled([
                    sendMail({
                        subject: `🚀 New GTM Strategy Request: ${company} (${name})`,
                        content: adminEmailContent,
                        toRecipients: recipients,
                        fromName: "enfycon GTM Team",
                    }),
                    sendMail({
                        subject: `Thank you for applying: Your Free GTM Strategy Roadmap – enfycon`,
                        content: userReceiptContent,
                        toRecipients: [workEmail],
                        fromName: "enfycon Growth Team",
                    }),
                ]);

                results.forEach((res, idx) => {
                    const label = idx === 0 ? "Admin Notification" : `User Confirmation (${workEmail})`;
                    if (res.status === "fulfilled") {
                        console.log(`\x1b[32m✔ [Email Sent]\x1b[0m ${label}`);
                    } else {
                        console.warn(`\x1b[33m⚠ [Email Warning]\x1b[0m ${label} failed:`, res.reason?.message || res.reason);
                    }
                });
            } catch (dispatchErr) {
                console.warn("Could not dispatch emails:", dispatchErr.message);
            }
        }

        return NextResponse.json(
            {
                success: true,
                message: "Your GTM Strategy request has been received! We will get back to you soon.",
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("GTM Strategy submission error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error. Please try again." },
            { status: 500 }
        );
    }
}
