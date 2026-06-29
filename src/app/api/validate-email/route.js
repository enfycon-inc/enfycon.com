import { NextResponse } from "next/server";
import dns from "dns/promises";

// Expanded list of known disposable/fake email domains
const BLOCKED_DOMAINS = new Set([
  // Disposable services
  "mailinator.com", "yopmail.com", "guerrillamail.com", "guerrillamail.net",
  "temp-mail.org", "tempmail.com", "10minutemail.com", "10minutemail.net",
  "dispostable.com", "sharklasers.com", "guerrillamailblock.com",
  "grr.la", "guerrillamail.info", "spam4.me", "trashmail.com",
  "trashmail.me", "trashmail.net", "trashmail.org", "trash-mail.at",
  "throwam.com", "throwam.net", "throwaway.email", "mailnesia.com",
  "mailnull.com", "mailnull.net", "maildrop.cc", "spamgourmet.com",
  "spamgourmet.net", "spamgourmet.org", "spamgourmet.com",
  "fakeinbox.com", "fakeinbox.net", "filzmail.com", "spambox.us",
  "spamfree24.org", "spamhereplease.com", "spammotel.com",
  "mytrashmail.com", "spoofmail.de", "sogetthis.com",
  "meltmail.com", "tempinbox.com", "tempinbox.co.uk", "tempr.email",
  "discard.email", "crazymailing.com", "discardmail.com",
  "mt2015.com", "mt2016.com", "mt2017.com", "getairmail.com",
  "gishpuppy.com", "spamfree.eu", "spamfree24.de", "spamfree24.org",
  "zzrgg.com", "eatmydirt.com", "spaml.de", "spaml.com",
  // Clearly fake/test patterns (common abuse)
  "rrr.com", "aaa.com", "bbb.com", "ccc.com", "xxx.com",
  "test.com", "example.com", "example.net", "example.org",
  "fucmail.com", "fucamil.com", "fuckmail.com",
  "shit.com", "mailme.lv", "spam.la", "spam.com",
]);

// Known legitimate domains — always allow these without MX check
const ALWAYS_ALLOWED = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.in", "yahoo.co.uk",
  "outlook.com", "hotmail.com", "hotmail.co.uk", "live.com", "msn.com",
  "icloud.com", "me.com", "mac.com", "protonmail.com", "proton.me",
  "zoho.com", "aol.com", "rediffmail.com", "ymail.com",
  "enfycon.com", "microsoft.com", "google.com", "amazon.com", "apple.com",
]);

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ valid: false, reason: "Email is required." }, { status: 400 });
    }

    const trimmed = email.trim().toLowerCase();

    // ── 1. Basic format check ─────────────────────────────────────────────────
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return NextResponse.json({ valid: false, reason: "Invalid email format." });
    }

    const [localPart, domain] = trimmed.split("@");

    // ── 2. Local-part quality checks ─────────────────────────────────────────
    // Must be at least 2 characters
    if (localPart.length < 2) {
      return NextResponse.json({ valid: false, reason: "Email local part is too short." });
    }
    // Reject repetitive patterns like rrr@, aaa@, 111@, zzz@
    if (/^(.)\1{2,}$/.test(localPart)) {
      return NextResponse.json({ valid: false, reason: "Please enter a real email address." });
    }
    // Reject local parts that are all the same 1-2 chars repeated: rrr, rrrr, etc.
    if (localPart.length <= 5 && /^([a-z])\1+$/i.test(localPart)) {
      return NextResponse.json({ valid: false, reason: "Please enter a real email address." });
    }

    // ── 3. Blocked domain check ───────────────────────────────────────────────
    if (BLOCKED_DOMAINS.has(domain)) {
      return NextResponse.json({
        valid: false,
        reason: "Please use your professional or personal email (Gmail, Outlook, work email, etc.)."
      });
    }

    // ── 4. Domain TLD check — must have a real TLD (≥ 2 chars) ───────────────
    const tld = domain.split(".").pop();
    if (!tld || tld.length < 2) {
      return NextResponse.json({ valid: false, reason: "Email domain has an invalid TLD." });
    }

    // ── 5. Trusted domains — skip MX check ───────────────────────────────────
    if (ALWAYS_ALLOWED.has(domain)) {
      return NextResponse.json({ valid: true });
    }

    // ── 6. MX Record check (server-side DNS lookup) ───────────────────────────
    try {
      const dnsTimeout = new Promise((resolve) => setTimeout(() => resolve("timeout"), 800));
      const result = await Promise.race([
        dns.resolveMx(domain),
        dnsTimeout
      ]);

      if (result === "timeout") {
        console.warn(`[validate-email] DNS resolveMx timed out for domain: ${domain}. Assuming valid.`);
        return NextResponse.json({ valid: true });
      }

      const mxRecords = result;
      if (!mxRecords || mxRecords.length === 0) {
        return NextResponse.json({
          valid: false,
          reason: "This email domain cannot receive emails. Please check and try again."
        });
      }
      return NextResponse.json({ valid: true });
    } catch (dnsError) {
      // DNS lookup failed — domain likely doesn't exist
      return NextResponse.json({
        valid: false,
        reason: "This email domain does not exist. Please enter a valid email address."
      });
    }

  } catch (error) {
    console.error("Email validation error:", error);
    // On server error, allow through (don't block legit users)
    return NextResponse.json({ valid: true });
  }
}
