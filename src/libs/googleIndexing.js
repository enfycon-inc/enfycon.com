import crypto from "crypto";

/**
 * Creates a signed Google OAuth 2.0 JWT for the Google Indexing API.
 * Uses native Node.js crypto; requires no external dependencies.
 */
function createGoogleJwt(clientEmail, privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const header = {
    alg: "RS256",
    typ: "JWT",
  };
  const claimSet = {
    iss: clientEmail,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const encodeBase64Url = (obj) =>
    Buffer.from(JSON.stringify(obj))
      .toString("base64")
      .replace(/=/g, "")
      .replace(/\+/g, "-")
      .replace(/\//g, "_");

  const unsignedToken = `${encodeBase64Url(header)}.${encodeBase64Url(claimSet)}`;

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedToken);
  const signature = signer
    .sign(privateKey, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  return `${unsignedToken}.${signature}`;
}

/**
 * Exchanges a signed JWT for a Google OAuth access token.
 */
async function getGoogleAccessToken(clientEmail, privateKey) {
  const jwt = createGoogleJwt(clientEmail, privateKey);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth token exchange failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  return data.access_token;
}

/**
 * Dispatches a URL notification to the Google Indexing API.
 *
 * @param {string} url - Canonical URL of the job posting
 * @param {"URL_UPDATED" | "URL_DELETED"} type - Event type
 * @returns {Promise<{ success: boolean; status?: number; error?: string }>}
 */
export async function notifyGoogleIndexing(url, type = "URL_UPDATED") {
  const clientEmail = process.env.GOOGLE_INDEXING_CLIENT_EMAIL;
  const rawKey = process.env.GOOGLE_INDEXING_PRIVATE_KEY;

  if (!clientEmail || !rawKey) {
    console.warn("[GoogleIndexing] Credentials missing in environment (GOOGLE_INDEXING_CLIENT_EMAIL / GOOGLE_INDEXING_PRIVATE_KEY). Notification skipped.");
    return { success: false, error: "Credentials missing in environment" };
  }

  // Handle escaped newlines in environment variable
  const privateKey = rawKey.includes("\\n") ? rawKey.replace(/\\n/g, "\n") : rawKey;

  try {
    const accessToken = await getGoogleAccessToken(clientEmail, privateKey);

    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        url,
        type,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.warn(`[GoogleIndexing] API responded with HTTP ${res.status}: ${errText}`);
      return { success: false, status: res.status, error: errText };
    }

    const data = await res.json();
    return { success: true, status: res.status, data };
  } catch (err) {
    console.warn(`[GoogleIndexing] Dispatch error for ${url}:`, err.message);
    return { success: false, error: err.message };
  }
}

