/**
 * Ceipal ATS REST API V2 Client
 * Features:
 * - Persistent globalThis in-memory caching (survives dev HMR reloads, Vercel-safe)
 * - Stale-While-Revalidate background refresh (zero-latency responses for users)
 * - AbortSignal timeouts so slow external ATS calls never block or crash requests
 * - 100% Enfycon branding sanitization
 */

import fallbackCeipalJobsData from "@/data/fallbackCeipalJobs.json";
import fallbackIndiaJobsData from "@/data/fallbackIndiaJobs.json";

/**
 * Universal timestamp extractor for sorting jobs: Latest/Newest first
 */
export function getJobSortTimestamp(job) {
  if (!job) return 0;
  if (typeof job.dateTimestamp === "number" && !isNaN(job.dateTimestamp) && job.dateTimestamp > 0) {
    return job.dateTimestamp;
  }
  const dateStr = job.created || job.createdAt || job.modified || job.startDate;
  if (dateStr) {
    const t = new Date(String(dateStr).replace(" ", "T")).getTime();
    if (!isNaN(t) && t > 0) return t;
  }
  const code = String(job.jobCode || job.cleanJobCode || "");
  const m = code.match(/IND-(\d{2})(\d{2})(\d{2})/);
  if (m) {
    const year = 2000 + parseInt(m[1], 10);
    const month = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    return new Date(year, month, day).getTime();
  }
  return 0;
}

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
const JOBS_CACHE_TTL_MS = 60 * 1000; // 60 seconds (1 minute) fresh TTL for near-realtime updates from EnfyJobs + Ceipal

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

  const rawDescString =
    raw.rawDescription ||
    raw.requisition_description ||
    raw.public_job_desc ||
    raw.job_description ||
    raw.description ||
    "";
  const cleanedRawDesc = sanitizeJobDescription(rawDescString);
  const rawSummary = raw.summary || cleanHtmlSnippet(cleanedRawDesc);
  const summary = (rawSummary || "").replace(/ceipal/gi, "Enfycon");

  let dateTimestamp = raw.dateTimestamp ? Number(raw.dateTimestamp) : 0;
  if (!dateTimestamp) {
    const rawDateStr = raw.modified || raw.created || raw.createdAt || raw.created_at;
    if (rawDateStr) {
      const parsed = new Date(String(rawDateStr).replace(" ", "T")).getTime();
      if (!isNaN(parsed) && parsed > 0) dateTimestamp = parsed;
    }
  }

  // Extract experience from raw fields or description text
  let experience = raw.experience || raw.work_experience || "";
  if (!experience && (rawDescString)) {
    const expMatch = rawDescString.match(/(\d+(?:\s*-\s*\d+)?\+?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+exp(?:erience)?)?)/i);
    if (expMatch) {
      experience = expMatch[1].trim();
    }
  }
  if (!experience) experience = "3+ Years / Mid-Senior";

  const rawCode = raw.jobCode || raw.job_code || raw.requisition_id || raw.position_id || "ENFY-OPEN";
  const cleanJobCode = raw.cleanJobCode || rawCode.replace(/\s+/g, "");
  const startDate = raw.startDate || raw.job_start_date?.trim() || "Immediate / N/A";
  const endDate = raw.endDate || raw.job_end_date?.trim() || raw.closing_date?.trim() || "N/A";
  const positionsCount = raw.positionsCount || raw.positions_count || raw.number_of_positions || "1";
  const rawStatus = raw.job_status || raw.status || raw.posting_status || "Active";

  return {
    id: raw.id || raw.job_id || raw.position_id || `enfycon-job-${Math.random().toString(36).slice(2, 9)}`,
    jobCode: rawCode,
    cleanJobCode,
    title: raw.title || raw.position_title || "Technical Professional",
    location: raw.location || locationStr,
    country: raw.country || "Global",
    city: raw.city || (raw.primary_city && !raw.primary_city.toLowerCase().includes("remote") ? raw.primary_city.trim() : ""),
    state: raw.state || raw.primary_state || "",
    isRemote: raw.isRemote !== undefined ? raw.isRemote : isRemote,
    jobType: raw.jobType || raw.job_type || raw.employment_type || "Contract / Full Time",
    taxTerms: raw.taxTerms || raw.tax_terms || "",
    startDate,
    endDate,
    positionsCount,
    experience: raw.experience || experience,
    skills: skillsArr,
    summary: summary || "Explore role responsibilities, required qualifications, and project details with Enfycon.",
    created: raw.created || "",
    modified: raw.modified || "",
    dateTimestamp,
    relativeTime: raw.updated || formatRelativeDate(raw.modified || raw.created),
    division: raw.division || ((raw.country && raw.country.toLowerCase().includes("india")) || (rawCode && rawCode.includes("IND")) ? "india" : "global"),
    salaryRange: raw.salaryRange || raw.salary || "",
    noticePeriod: raw.noticePeriod || "",
    status: rawStatus,
    applyUrl: "",
    rawDescription: cleanedRawDesc || summary,
  };
}

let enfyJobsToken = null;
let enfyJobsTokenExpiresAt = 0;

/**
 * Acquire or refresh EnfyJobs OAuth2 Bearer Access Token
 */
async function getEnfyJobsToken() {
  const now = Date.now();
  if (enfyJobsToken && now < enfyJobsTokenExpiresAt - 60000) {
    return enfyJobsToken;
  }

  const clientId = process.env.ENFYJOBS_CLIENT_ID || "e1b5f6a2-6ed3-4248-bfaa-79cc31708c21";
  const clientSecret = process.env.ENFYJOBS_CLIENT_SECRET || "OnrQ4u59lGV5Gu1HGokBHU3cqURm6hY7NSX7XFvItUI";

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const params = new URLSearchParams();
  params.append("grant_type", "client_credentials");

  const res = await fetch("https://api.enfyjobs.com/api/oauth/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basicAuth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`EnfyJobs OAuth token failed (${res.status}): ${errText}`);
  }

  const data = await res.json();
  enfyJobsToken = data.access_token;
  enfyJobsTokenExpiresAt = now + (data.expires_in || 900) * 1000;
  return enfyJobsToken;
}

/**
 * Normalize an EnfyJobs raw posting from https://api.enfyjobs.com/api/public/jobs
 */
function normalizeEnfyJob(raw, idx = 0) {
  let jobCode = `IND - ${101 + idx}`;
  const slugCodeMatch = (raw.slug || "").match(/enfy-ind-\d{6}-\d{3}/i) || (raw.slug || "").match(/enfy-ind-\d+-\d+/i);
  if (slugCodeMatch) {
    jobCode = slugCodeMatch[0].toUpperCase().replace(/-+$/, "");
  } else if (raw.jobCode) {
    jobCode = String(raw.jobCode).toUpperCase().replace(/-+$/, "");
  }

  const isRemote = (raw.workMode || "").toLowerCase().includes("remote");
  const city = raw.city?.trim() || "";
  const state = raw.state?.trim() || "";
  let location = "India";
  if (city && state) {
    location = `${city}, ${state} (${raw.workMode || "Onsite"})`;
  } else if (city) {
    location = `${city}, India (${raw.workMode || "Onsite"})`;
  } else if (isRemote) {
    location = "India (Remote)";
  } else {
    location = `India (${raw.workMode || "In Office"})`;
  }

  const cleanText = (raw.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  const summary = cleanText.length > 220 ? cleanText.slice(0, 220) + "..." : cleanText;

  let expStr = "";
  if (raw.expMin !== undefined && raw.expMax !== undefined) {
    expStr = `${raw.expMin}-${raw.expMax} Years of exp`;
  } else if (raw.expMin !== undefined) {
    expStr = `${raw.expMin}+ Years of exp`;
  } else {
    expStr = "2+ Years of exp";
  }

  let salaryRange = "";
  const budgetMatch = cleanText.match(/(?:budget|ctc|salary|package)[:\s]+(₹?\s*\d+(?:\.\d+)?\s*(?:lpa|lac|lakhs?|cr))/i);
  if (budgetMatch) {
    salaryRange = budgetMatch[1].toUpperCase();
  }

  return normalizeCeipalJob({
    id: raw.id || raw.slug || `enfy-ind-${idx + 1}`,
    jobCode: jobCode,
    cleanJobCode: jobCode.replace(/\s+/g, ""),
    division: "india",
    title: raw.jobTitle || raw.title || "Specialist",
    location: location,
    country: "India",
    city: city || (isRemote ? "Remote" : "India"),
    state: state || "",
    isRemote: isRemote,
    jobType: raw.jobType || "Full Time",
    taxTerms: "Direct Hire",
    salaryRange: salaryRange,
    noticePeriod: "Immediate to 30 Days",
    startDate: "Immediate",
    endDate: "N/A",
    positionsCount: "1",
    experience: expStr,
    skills: Array.isArray(raw.skillsRequired) && raw.skillsRequired.length > 0 ? raw.skillsRequired : [raw.jobTitle || "Indian Staffing"],
    summary: summary,
    created: raw.createdAt ? raw.createdAt.replace("T", " ").slice(0, 19) : "",
    dateTimestamp: raw.createdAt ? new Date(raw.createdAt).getTime() : Date.now(),
    status: raw.status || "Active",
    applyUrl: "",
    rawDescription: raw.description || summary,
  });
}

/**
 * Fetch and load Indian domestic staffing jobs directly from live EnfyJobs ATS API
 */
export async function fetchIndiaDomesticJobs() {
  // 1. Try Live EnfyJobs API
  try {
    const token = await getEnfyJobsToken();
    const res = await fetch("https://api.enfyjobs.com/api/public/jobs?limit=250", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "x-tenant-domain": "enfycon",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      const body = await res.json();
      const rawList = Array.isArray(body) ? body : (body.data || body.jobs || []);
      const activeOnly = rawList.filter((j) => (j.status || "").toLowerCase() === "active");
      if (activeOnly.length > 0) {
        console.log(`[Careers] Live EnfyJobs returned ${activeOnly.length} active positions.`);
        return activeOnly.map((j, idx) => normalizeEnfyJob(j, idx));
      }
    } else {
      console.warn(`[Careers] EnfyJobs API returned status ${res.status}`);
    }
  } catch (err) {
    console.warn("[Careers] Could not fetch live from EnfyJobs API:", err.message);
  }

  // 2. Backup: Load strictly synced real snapshot if API temporarily offline
  try {
    const list = Array.isArray(fallbackIndiaJobsData) ? fallbackIndiaJobsData : (fallbackIndiaJobsData?.jobs || []);
    return list
      .filter((j) => {
        const s = (j.status || j.job_status || "active").toLowerCase();
        return s === "active" || s === "open";
      })
      .map((j) => normalizeCeipalJob({ ...j, division: "india", country: j.country || "India" }));
  } catch (err) {
    console.warn("[Careers] Could not load fallbackIndiaJobs data:", err.message);
  }
  return [];
}

/**
 * Fetch and refresh jobs directly from Ceipal ATS + EnfyJobs India ATS
 */
async function refreshCeipalJobsFromApi(isForce = false) {
  if (cache.isRefreshing && !isForce) return;
  cache.isRefreshing = true;

  try {
    // Parallel fetch: US Ceipal ATS jobs + India Domestic staffing jobs
    const [usJobsRes, indiaJobs] = await Promise.allSettled([
      (async () => {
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
        let normalized = rawResults.map((r) => normalizeCeipalJob({ ...r, division: "global", country: r.country || "United States" }));
        return normalized.filter((job) => {
          const s = (job.status || "").toLowerCase();
          return s === "active" || s === "open";
        });
      })(),
      fetchIndiaDomesticJobs(),
    ]);

    const usNormalized = usJobsRes.status === "fulfilled" ? usJobsRes.value : [];
    const inNormalized = indiaJobs.status === "fulfilled" ? indiaJobs.value : [];

    // Fallback for US jobs if API fails
    let finalUsJobs = usNormalized;
    if (finalUsJobs.length === 0) {
      try {
        const fallbackList = Array.isArray(fallbackCeipalJobsData) ? fallbackCeipalJobsData : (fallbackCeipalJobsData?.jobs || []);
        finalUsJobs = fallbackList
          .filter((j) => {
            const s = (j.status || j.job_status || "active").toLowerCase();
            return s === "active" || s === "open";
          })
          .map((j) => normalizeCeipalJob({ ...j, division: "global", country: j.country || "United States" }));
      } catch (_) {}
    }

    const merged = [...inNormalized, ...finalUsJobs];

    merged.sort((a, b) => {
      const timeA = getJobSortTimestamp(a);
      const timeB = getJobSortTimestamp(b);
      if (timeB !== timeA) {
        return timeB - timeA;
      }
      const codeA = parseInt(String(a.jobCode || "").replace(/\D/g, "") || "0", 10);
      const codeB = parseInt(String(b.jobCode || "").replace(/\D/g, "") || "0", 10);
      return codeB - codeA;
    });

    const canonicalLocationMap = new Map();
    merged.forEach((j) => {
      if (j.isRemote || (j.location || "").toLowerCase().includes("remote") || (j.city || "").toLowerCase().includes("remote")) {
        canonicalLocationMap.set("Remote", (canonicalLocationMap.get("Remote") || 0) + 1);
        return;
      }
      const full = `${j.city || ""} ${j.state || ""} ${j.location || ""} ${j.title || ""}`.toLowerCase();
      let key = "";
      if (full.includes("bangalore") || full.includes("bengaluru")) {
        key = "Bengaluru / Bangalore, Karnataka";
      } else if (full.includes("hyderabad") || full.includes("telangana")) {
        key = "Hyderabad, Telangana";
      } else if (full.includes("chandigarh") || full.includes("mohali") || full.includes("punjab")) {
        key = "Chandigarh / Mohali (Punjab)";
      } else if (full.includes("pune")) {
        key = "Pune, Maharashtra";
      } else if (full.includes("delhi") || full.includes("gurugram") || full.includes("noida")) {
        key = "Delhi NCR / Gurugram";
      } else if (full.includes("bhubaneswar") || full.includes("odisha")) {
        key = "Bhubaneswar, Odisha";
      } else if (j.division === "india" || (j.country || "").toLowerCase() === "india") {
        key = "Across India (Multiple Hubs)";
      } else if ((j.country || "").toLowerCase().includes("united states") || j.division === "global") {
        key = "United States";
      } else if (j.country) {
        key = j.country;
      }
      if (key) {
        canonicalLocationMap.set(key, (canonicalLocationMap.get(key) || 0) + 1);
      }
    });

    const distinctLocations = [
      "All Locations",
      "Remote",
      ...Array.from(canonicalLocationMap.keys()).filter((k) => k !== "Remote").sort(),
    ];

    const counts = {
      all: merged.length,
      india: inNormalized.length,
      global: finalUsJobs.length,
    };

    const refreshedData = {
      totalCount: merged.length,
      counts,
      jobs: merged,
      locations: distinctLocations,
      syncedAt: new Date().toISOString(),
    };

    cache.cachedJobs = refreshedData;
    cache.jobsCachedAt = Date.now();
    console.log(`[Careers] Successfully refreshed ${merged.length} jobs (India: ${inNormalized.length}, US/Global: ${finalUsJobs.length}).`);
  } catch (err) {
    console.warn("[Careers] Ceipal/EnfyJobs background refresh encountered issue:", err.message);
  } finally {
    cache.isRefreshing = false;
  }
}

/**
 * Fetch raw job postings list from Ceipal ATS with Stale-While-Revalidate.
 * Vercel-safe: pure in-memory cache, no filesystem reads or writes.
 */
export async function getLiveCeipalJobs({ forceRefresh = false } = {}) {
  const now = Date.now();

  // 1. Force refresh requested: wait for fresh fetch
  if (forceRefresh) {
    cache.isRefreshing = false;
    await refreshCeipalJobsFromApi(true);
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

  // 4. Cold start: no cache at all — await real Ceipal + EnfyJobs API call
  await refreshCeipalJobsFromApi();
  if (cache.cachedJobs && Array.isArray(cache.cachedJobs.jobs) && cache.cachedJobs.jobs.length > 0) return cache.cachedJobs;

  // 5. Fallback if live ATS credentials are missing or API fails
  try {
    const rawUs = Array.isArray(fallbackCeipalJobsData) ? fallbackCeipalJobsData : (fallbackCeipalJobsData?.jobs || []);
    const fallbackUS = rawUs
      .filter((j) => {
        const s = (j.status || j.job_status || "active").toLowerCase();
        return s === "active" || s === "open";
      })
      .map((j) => normalizeCeipalJob({ ...j, division: "global", country: j.country || "United States" }));

    const rawIn = Array.isArray(fallbackIndiaJobsData) ? fallbackIndiaJobsData : (fallbackIndiaJobsData?.jobs || []);
    const fallbackIN = rawIn
      .filter((j) => {
        const s = (j.status || j.job_status || "active").toLowerCase();
        return s === "active" || s === "open";
      })
      .map((j) => normalizeCeipalJob({ ...j, division: "india", country: j.country || "India" }));

    const mergedFallback = [...fallbackIN, ...fallbackUS];

    mergedFallback.sort((a, b) => {
      const timeA = getJobSortTimestamp(a);
      const timeB = getJobSortTimestamp(b);
      if (timeB !== timeA) {
        return timeB - timeA;
      }
      const codeA = parseInt(String(a.jobCode || "").replace(/\D/g, "") || "0", 10);
      const codeB = parseInt(String(b.jobCode || "").replace(/\D/g, "") || "0", 10);
      return codeB - codeA;
    });

    const fallbackData = {
      totalCount: mergedFallback.length,
      counts: {
        all: mergedFallback.length,
        india: fallbackIN.length,
        global: fallbackUS.length,
      },
      jobs: mergedFallback,
      locations: ["All Locations", "Remote", "India", "United States"],
      syncedAt: new Date().toISOString(),
    };
    cache.cachedJobs = fallbackData;
    cache.jobsCachedAt = Date.now();
    return fallbackData;
  } catch (fallbackErr) {
    console.warn("[CeipalClient] Could not load fallback jobs:", fallbackErr.message);
  }

  // 6. Absolute fallback if everything fails
  return {
    totalCount: 0,
    counts: { all: 0, india: 0, global: 0 },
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
