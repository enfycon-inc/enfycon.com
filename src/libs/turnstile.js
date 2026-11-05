/**
 * Server-side Cloudflare Turnstile Verification Helper
 * Enforces token success, single-use, expected hostname, and expected action.
 * Strictly in-application (Zero Database Dependency).
 */

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

// In-memory token store to guard against replay within the token's active lifetime
const consumedTokens = new Map();
const TOKEN_TTL_MS = 5 * 60 * 1000; // 5 minutes

function cleanupConsumedTokens() {
  const now = Date.now();
  for (const [t, ts] of consumedTokens.entries()) {
    if (now - ts > TOKEN_TTL_MS) {
      consumedTokens.delete(t);
    }
  }
}

export async function verifyTurnstileToken({
  token,
  ip = null,
  expectedAction = null,
  expectedHostname = null,
}) {
  const isProd = process.env.NODE_ENV === "production";
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (isProd) {
      console.error("[Turnstile] TURNSTILE_SECRET_KEY missing in production environment.");
      return { success: false, error: "Security service configuration error. Please contact administrator." };
    }
    console.warn("[Turnstile] TURNSTILE_SECRET_KEY missing. Bypassing Turnstile verification in non-production.");
    return { success: true };
  }

  if (!token || typeof token !== "string" || !token.trim()) {
    return { success: false, error: "Security verification required. Please complete the captcha." };
  }

  const cleanToken = token.trim();

  // In-memory single-use replay check
  cleanupConsumedTokens();
  if (consumedTokens.has(cleanToken)) {
    return { success: false, error: "This security token has already been used. Please refresh the captcha." };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: cleanToken,
    });
    if (ip) {
      body.set("remoteip", ip);
    }

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      console.error(`[Turnstile] Cloudflare siteverify HTTP error: ${response.status}`);
      return { success: false, error: "Security verification service temporarily unavailable. Please retry." };
    }

    const verification = await response.json();

    if (!verification.success) {
      const errCodes = Array.isArray(verification["error-codes"])
        ? verification["error-codes"].join(", ")
        : "verification_failed";
      console.warn(`[Turnstile] Verification failed (${errCodes}):`, verification);
      return { success: false, error: "Security verification failed. Please try again." };
    }

    // Hostname check
    if (expectedHostname && verification.hostname) {
      const vHost = verification.hostname.toLowerCase();
      const allowedHosts = (Array.isArray(expectedHostname) ? expectedHostname : [expectedHostname])
        .map((h) => h.toLowerCase());
      // In development, also accept localhost
      if (!isProd) {
        allowedHosts.push("localhost", "127.0.0.1");
      }

      const isHostAllowed = allowedHosts.some(
        (h) => vHost === h || vHost.endsWith(`.${h}`)
      );

      if (!isHostAllowed) {
        console.warn(`[Turnstile] Hostname mismatch. Expected: ${allowedHosts.join(",")}, Received: ${vHost}`);
        return { success: false, error: "Security verification failed: origin hostname mismatch." };
      }
    }

    // Action check
    if (expectedAction && verification.action && verification.action !== expectedAction) {
      console.warn(`[Turnstile] Action mismatch. Expected: ${expectedAction}, Received: ${verification.action}`);
      return { success: false, error: "Security verification failed: action mismatch." };
    }

    // Mark token as consumed
    consumedTokens.set(cleanToken, Date.now());

    return { success: true };
  } catch (err) {
    console.error("[Turnstile] Verification exception:", err?.message || err);
    return { success: false, error: "Security verification timed out. Please check your connection and retry." };
  }
}

