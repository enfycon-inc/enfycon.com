/**
 * IndexNow Protocol Dispatcher for Enfycon.com
 * Notifies participating search engines (Microsoft Bing, Yandex, Naver, Seznam).
 *
 * NOTE: Google does NOT participate in IndexNow (use Google Indexing API instead).
 */

const CANONICAL_HOST = "www.enfycon.com";
const DEFAULT_KEY = "3f98c8e1a4d24b2b918f0c2e4d6a8b1c";

/**
 * Submits a batch of URLs to the IndexNow API.
 *
 * @param {string[]} urls - Array of canonical URLs to submit
 * @returns {Promise<{ success: boolean; status?: number; error?: string }>}
 */
export async function submitToIndexNow(urls = []) {
  if (!Array.isArray(urls) || urls.length === 0) {
    return { success: true, count: 0 };
  }

  const key = process.env.INDEXNOW_KEY || DEFAULT_KEY;
  const keyLocation = `https://${CANONICAL_HOST}/${key}.txt`;

  // Filter and ensure all URLs belong strictly to the canonical host
  const validUrls = urls.filter((u) => {
    try {
      const parsed = new URL(u);
      return parsed.hostname === CANONICAL_HOST || parsed.hostname === "enfycon.com";
    } catch {
      return false;
    }
  });

  if (validUrls.length === 0) {
    return { success: false, error: "No valid URLs matching canonical host" };
  }

  // Batch up to 10,000 URLs per call (IndexNow limit)
  const batch = validUrls.slice(0, 10000);

  const payload = {
    host: CANONICAL_HOST,
    key,
    keyLocation,
    urlList: batch,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });

    // HTTP 200 (OK) or HTTP 202 (Accepted)
    if (res.status === 200 || res.status === 202) {
      console.log(`[IndexNow] Successfully submitted ${batch.length} URLs to api.indexnow.org.`);
      return { success: true, status: res.status, count: batch.length };
    }

    if (res.status === 429) {
      console.warn("[IndexNow] Rate limit exceeded (HTTP 429). Will retry on next sync.");
      return { success: false, status: 429, error: "Rate limit exceeded" };
    }

    const errText = await res.text();
    console.warn(`[IndexNow] Submission rejected (${res.status}): ${errText}`);
    return { success: false, status: res.status, error: errText };
  } catch (err) {
    console.warn("[IndexNow] Network error connecting to api.indexnow.org:", err.message);
    return { success: false, error: err.message };
  }
}

