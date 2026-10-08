/**
 * Ceipal ATS REST API V2 Client
 * Features:
 * - Persistent globalThis in-memory caching (survives dev HMR reloads, Vercel-safe)
 * - Stale-While-Revalidate background refresh (zero-latency responses for users)
 * - AbortSignal timeouts so slow external ATS calls never block or crash requests
 * - 100% Enfycon branding sanitization
 */

// Attach to globalThis so Next.js dev server reloads don't discard the in-memory cache
// This is Vercel-safe: no filesystem writes, pure in-memory per serverless instance
if (!globalThis.__enfycon_ceipal_cache) {
  globalThis.__enfycon_ceipal_cache = {
    cachedAuthToken: null,
    tokenExpiresAt: 0,
    cachedJobs: null,
    jobsCachedAt: 0,
    isRefreshing: false,
  };
}

const cache = globalThis.__enfycon_ceipal_cache;
const JOBS_CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes fresh TTL — fewer Ceipal API calls under load

/**
 * Get active Ceipal ATS V2 bearer token with timeout protection
 */
export async function getCeipalToken() {
  const now = Date.now();
  if (cache.cachedAuthToken && now < cache.tokenExpiresAt) {
    return cache.cachedAuthToken;
  }

  const email = process.env.CEIPAL_API_EMAIL;
  const password = process.env.CEIPAL_API_PASSWORD;
  const apiKey = process.env.CEIPAL_API_KEY;

  if (!email || !password || !apiKey) {
    throw new Error("[CeipalClient] Missing required CEIPAL API credentials (CEIPAL_API_EMAIL, CEIPAL_API_PASSWORD, CEIPAL_API_KEY).");
  }

  const res = await fetch("https://api.ceipal.com/v2/createAuthtoken/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, apiKey }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Ceipal Auth Failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const token = data.access_token || data.token;
  if (!token) {
    throw new Error(`Ceipal Auth returned no token: ${JSON.stringify(data)}`);
  }

  cache.cachedAuthToken = token;
  // Expire cache in 50 minutes (tokens typically valid for 60+ mins)
  cache.tokenExpiresAt = now + 50 * 60 * 1000;
  return token;
}

/**
 * Strip HTML tags and clean whitespace
 */
function cleanHtmlSnippet(html, maxLen = 220) {
  if (!html) return "";
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLen) return text;
  return text.substring(0, maxLen).trim() + "...";
}

/**
 * Sanitize job descriptions: replace Wingdings / PUA characters with standard bullet circles
 */
export function sanitizeJobDescription(text) {
  if (!text) return "";
  return text
    // Replace Wingdings / PUA bullet points (e.g. \uF0B7 / &#61623;) with clean circle bullet •
    .replace(/[\uF000-\uF2FF]/g, "• ")
    .replace(/&#61623;/g, "• ")
    .replace(/&#xf0b7;/gi, "• ")
    .replace(/&bull;/gi, "• ")
    .replace(/ceipal/gi, "Enfycon");
}

/**
 * Format timestamps into relative date string
 */
function formatRelativeDate(dateStr) {
  if (!dateStr) return "Recently posted";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "Recently posted";
    const now = new Date();
    const diffDays = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return "Posted today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  } catch {
    return "Recently posted";
  }
}

/**
 * Normalize and sanitize Ceipal job item
 */
export function normalizeCeipalJob(raw) {
  const city = raw.primary_city?.trim();
  const state = raw.primary_state?.trim();
  const country = raw.country?.trim() || "United States";
  const isRemote =
    raw.remote_opportunities?.toLowerCase() === "yes" ||
    raw.work_type?.toLowerCase().includes("remote") ||
    raw.position_title?.toLowerCase().includes("remote");

  let locationStr = isRemote ? `${country} (Remote)` : [city, state, country].filter(Boolean).join(", ");
  if (!locationStr) locationStr = isRemote ? "Remote" : "Hybrid / Onsite";

  let skillsArr = [];
  if (Array.isArray(raw.skills)) {
    skillsArr = raw.skills.map((s) => (typeof s === "object" ? s.skill_name || s.name : String(s)));
  } else if (typeof raw.skills === "string" && raw.skills.trim()) {
    skillsArr = raw.skills
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  if (skillsArr.length === 0 && raw.primary_skills) {
    skillsArr = String(raw.primary_skills)
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  const cleanedRawDesc = sanitizeJobDescription(raw.requisition_description || raw.public_job_desc || "");
  const rawSummary = cleanHtmlSnippet(cleanedRawDesc);
  const summary = rawSummary.replace(/ceipal/gi, "Enfycon");

  let dateTimestamp = 0;
  if (raw.modified) {
    dateTimestamp = new Date(raw.modified).getTime() || 0;
  } else if (raw.created) {
    dateTimestamp = new Date(raw.created).getTime() || 0;
  }

  // Extract experience from raw fields or description text
  let experience = raw.experience || raw.work_experience || "";
  if (!experience && (raw.requisition_description || raw.public_job_desc)) {
    const textDesc = raw.requisition_description || raw.public_job_desc;
    const expMatch = textDesc.match(/(\d+(?:\s*-\s*\d+)?\+?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+exp(?:erience)?)?)/i);
    if (expMatch) {
      experience = expMatch[1].trim();
    }
  }
  if (!experience) experience = "3+ Years / Mid-Senior";

  const rawCode = raw.job_code || raw.requisition_id || raw.position_id || "ENFY-OPEN";
  const cleanJobCode = rawCode.replace(/\s+/g, "");
  const startDate = raw.job_start_date?.trim() || "Immediate / N/A";
  const endDate = raw.job_end_date?.trim() || raw.closing_date?.trim() || "N/A";
  const positionsCount = raw.positions_count || raw.number_of_positions || "1";

  return {
    id: raw.id || raw.job_id || raw.position_id || `enfycon-job-${Math.random().toString(36).slice(2, 9)}`,
    jobCode: rawCode,
    cleanJobCode,
    title: raw.position_title || "Technical Professional",
    location: locationStr,
    country: raw.country || "Global",
    city: raw.primary_city && !raw.primary_city.toLowerCase().includes("remote") ? raw.primary_city.trim() : "",
    state: raw.primary_state || "",
    isRemote: isRemote,
    jobType: raw.job_type || raw.employment_type || "Contract / Full Time",
    taxTerms: raw.tax_terms || "",
    startDate,
    endDate,
    positionsCount,
    experience,
    skills: skillsArr,
    summary: (summary || "Explore role responsibilities, required qualifications, and project details with Enfycon.").replace(/ceipal/gi, "Enfycon"),
    created: raw.created || "",
    modified: raw.modified || "",
    dateTimestamp,
    relativeTime: raw.updated || formatRelativeDate(raw.modified || raw.created),
    status: raw.job_status || "Active",
    applyUrl: "",
    rawDescription: cleanedRawDesc,
  };
}

/**
 * Fetch and refresh jobs directly from Ceipal API
 */
async function refreshCeipalJobsFromApi() {
  if (cache.isRefreshing) return;
  cache.isRefreshing = true;

  try {
    const token = await getCeipalToken();

    const fetchPage = async (page) => {
      const res = await fetch(`https://api.ceipal.com/v2/getJobPostingsList/?page=${page}&limit=50`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Ceipal getJobPostingsList failed (${res.status}): ${errText}`);
      }
      return res.json();
    };

    const [page1Data, page2Data] = await Promise.all([
      fetchPage(1),
      fetchPage(2).catch(() => ({ results: [] })),
    ]);

    const rawResults = [...(page1Data.results || []), ...(page2Data.results || [])];
    let normalized = rawResults.map(normalizeCeipalJob);
    normalized = normalized.filter((job) => job.status.toLowerCase() === "active");

    normalized.sort((a, b) => {
      if (b.dateTimestamp !== a.dateTimestamp) {
        return b.dateTimestamp - a.dateTimestamp;
      }
      const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
      const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
      return codeB - codeA;
    });

    const locationSet = new Set();
    normalized.forEach((j) => {
      if (j.country) locationSet.add(j.country);
      if (j.state && !j.isRemote) locationSet.add(`${j.state}, ${j.country}`);
      if (j.city && !j.isRemote && !j.city.toLowerCase().includes("remote")) {
        locationSet.add(`${j.city}, ${j.state || j.country}`);
      }
    });

    const distinctLocations = [
      "All Locations",
      "Remote",
      ...Array.from(locationSet)
        .filter((loc) => !loc.toLowerCase().includes("remote"))
        .sort(),
    ];

    const refreshedData = {
      totalCount: page1Data.count || normalized.length,
      jobs: normalized,
      locations: distinctLocations,
      syncedAt: new Date().toISOString(),
    };

    cache.cachedJobs = refreshedData;
    cache.jobsCachedAt = Date.now();
    console.log(`[Careers] Successfully refreshed ${normalized.length} jobs from Ceipal ATS.`);
  } catch (err) {
    console.warn("[Careers] Ceipal background refresh encountered issue:", err.message);
  } finally {
    cache.isRefreshing = false;
  }
}

/**
 * Fetch raw job postings list from Ceipal ATS with Stale-While-Revalidate.
 * Vercel-safe: pure in-memory cache, no filesystem reads or writes.
 * 
 * Cache behaviour:
 *   1. Force refresh  → awaits fresh Ceipal fetch
 *   2. Cache fresh    → instant return (0ms)
 *   3. Cache stale    → instant return + background refresh triggered
 *   4. Cache cold     → awaits Ceipal API directly (first request per serverless instance)
 */
export async function getLiveCeipalJobs({ forceRefresh = false } = {}) {
  const now = Date.now();

  // 1. Force refresh requested: wait for fresh fetch
  if (forceRefresh) {
    await refreshCeipalJobsFromApi();
    if (cache.cachedJobs) return cache.cachedJobs;
  }

  // 2. Memory cache is fresh: return immediately (0ms)
  if (cache.cachedJobs && Array.isArray(cache.cachedJobs.jobs) && cache.cachedJobs.jobs.length > 0 && now - cache.jobsCachedAt < JOBS_CACHE_TTL_MS) {
    return cache.cachedJobs;
  }

  // 3. Memory cache is stale: return current data immediately and refresh in background
  if (cache.cachedJobs && Array.isArray(cache.cachedJobs.jobs) && cache.cachedJobs.jobs.length > 0) {
    refreshCeipalJobsFromApi().catch(() => {});
    return cache.cachedJobs;
  }

  // 4. Cold start: no cache at all — await real Ceipal API call
  await refreshCeipalJobsFromApi();
  if (cache.cachedJobs && Array.isArray(cache.cachedJobs.jobs) && cache.cachedJobs.jobs.length > 0) return cache.cachedJobs;

  // 5. Fallback to fallbackCeipalJobs.json if live ATS credentials are missing or API fails
  try {
    const fs = require("fs");
    const path = require("path");
    const filePath = path.join(process.cwd(), "src", "data", "fallbackCeipalJobs.json");
    if (fs.existsSync(filePath)) {
      const fallback = JSON.parse(fs.readFileSync(filePath, "utf8"));
      const fallbackList = Array.isArray(fallback) ? fallback : (fallback.jobs || []);
      const fallbackData = {
        totalCount: fallbackList.length,
        jobs: fallbackList,
        locations: ["All Locations", "Remote"],
        syncedAt: new Date().toISOString(),
      };
      cache.cachedJobs = fallbackData;
      cache.jobsCachedAt = Date.now();
      return fallbackData;
    }
  } catch (fallbackErr) {
    console.warn("[CeipalClient] Could not load fallbackCeipalJobs.json:", fallbackErr.message);
  }

  // 6. Absolute fallback if everything fails
  return {
    totalCount: 0,
    jobs: [],
    locations: ["All Locations", "Remote"],
    syncedAt: new Date().toISOString(),
  };
}

/**
 * Lookup single job by ID or Code (e.g. JPC-1699 or cHJpdFpxST...)
 */
export async function getJobByIdOrCode(idOrCode) {
  if (!idOrCode) return null;
  const data = await getLiveCeipalJobs();
  const normalizedSearch = decodeURIComponent(idOrCode).trim().toLowerCase();
  const cleanSearch = normalizedSearch.replace(/[\s-_]/g, "");

  return (
    data.jobs.find((j) => {
      if (j.id && j.id.toLowerCase() === normalizedSearch) return true;
      if (j.cleanJobCode && j.cleanJobCode.toLowerCase() === cleanSearch) return true;
      if (j.jobCode && j.jobCode.toLowerCase().replace(/[\s-_]/g, "") === cleanSearch) return true;
      return false;
    }) || null
  );
}
