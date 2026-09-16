/**
 * Ceipal ATS REST API V2 Client
 * Handles authenticated token generation, memory caching, and job listings retrieval
 */

let cachedAuthToken = null;
let tokenExpiresAt = 0;

let cachedJobs = null;
let jobsCachedAt = 0;
const JOBS_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes cache

/**
 * Get active Ceipal ATS V2 bearer token
 */
export async function getCeipalToken() {
  const now = Date.now();
  if (cachedAuthToken && now < tokenExpiresAt) {
    return cachedAuthToken;
  }

  const email = process.env.CEIPAL_API_EMAIL || "abhinav.m@enfycon.com";
  const password = process.env.CEIPAL_API_PASSWORD || "Aliva@7978";
  const apiKey = process.env.CEIPAL_API_KEY || "69d65b120531346886100e7eba4ff22dbed7e385825ca2ba00c898cb7ce51020";

  const res = await fetch("https://api.ceipal.com/v2/createAuthtoken/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, apiKey }),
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

  cachedAuthToken = token;
  // Expire cache in 50 minutes (tokens typically valid for 60+ mins)
  tokenExpiresAt = now + 50 * 60 * 1000;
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
 * Normalize raw Ceipal job object into unified schema
 */
export function normalizeCeipalJob(raw) {
  // Format location
  const locParts = [raw.primary_city, raw.primary_state, raw.country].filter(Boolean);
  let locationStr = locParts.join(", ");
  if (!locationStr && raw.country) locationStr = raw.country;
  if (!locationStr) locationStr = "Remote / Multiple Locations";

  if (raw.remote_opportunities && raw.remote_opportunities.toLowerCase() === "yes") {
    if (!locationStr.toLowerCase().includes("remote")) {
      locationStr = `${locationStr} (Remote)`;
    }
  }

  // Parse skills
  let skillsArr = [];
  if (raw.skills) {
    skillsArr = raw.skills
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 1 && s.length < 35)
      .slice(0, 6);
  }

  // Extract description snippet
  const summary = cleanHtmlSnippet(raw.requisition_description || raw.public_job_desc || "");

  // Parse pay rate if present
  let payRate = "Competitive / Market Rate";
  if (Array.isArray(raw.pay_rates) && raw.pay_rates[0]) {
    const pr = raw.pay_rates[0];
    if (pr.min_pay_rate && pr.max_pay_rate) {
      payRate = `${pr.pay_rate_currency || "$"} ${pr.min_pay_rate} - ${pr.max_pay_rate} ${pr.pay_rate_pay_frequency_type || "/ hr"}`;
    } else if (pr.pay_rate) {
      payRate = `${pr.pay_rate_currency || "$"} ${pr.pay_rate} ${pr.pay_rate_pay_frequency_type || "/ hr"}`;
    }
  }

  // Determine created / modified timestamp
  const rawDate = raw.modified || raw.created || "";
  let dateTimestamp = 0;
  if (rawDate) {
    const parsed = new Date(rawDate.replace(" ", "T") + "Z");
    dateTimestamp = isNaN(parsed.getTime()) ? 0 : parsed.getTime();
  }

  return {
    id: raw.id,
    jobCode: raw.job_code || "JPC",
    title: raw.position_title || "Technical Professional",
    location: locationStr,
    country: raw.country || "Global",
    city: raw.primary_city || "",
    state: raw.primary_state || "",
    isRemote: raw.remote_opportunities?.toLowerCase() === "yes",
    jobType: raw.job_type || raw.employment_type || "Contract / Full Time",
    taxTerms: raw.tax_terms || "",
    skills: skillsArr,
    summary: summary || "Explore role responsibilities, qualifications, and project details in Ceipal ATS.",
    created: raw.created || "",
    modified: raw.modified || "",
    dateTimestamp,
    relativeTime: raw.updated || "Recently posted",
    status: raw.job_status || "Active",
    applyUrl: raw.apply_job_without_registration || raw.apply_job || "https://candidateportal.ceipal.com",
    rawDescription: raw.requisition_description || raw.public_job_desc || "",
  };
}

/**
 * Fetch raw job postings list from Ceipal ATS
 */
export async function getLiveCeipalJobs({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedJobs && now - jobsCachedAt < JOBS_CACHE_TTL_MS) {
    return cachedJobs;
  }

  const token = await getCeipalToken();

  // Ceipal allows max limit of 50 per page. Fetch page 1 and page 2 concurrently for 100 recent jobs.
  const fetchPage = async (page) => {
    const res = await fetch(`https://api.ceipal.com/v2/getJobPostingsList/?page=${page}&limit=50`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Ceipal getJobPostingsList failed (${res.status}): ${errText}`);
    }
    return res.json();
  };

  const [page1Data, page2Data] = await Promise.all([fetchPage(1), fetchPage(2).catch(() => ({ results: [] }))]);

  const rawResults = [...(page1Data.results || []), ...(page2Data.results || [])];

  // Normalize all jobs
  let normalized = rawResults.map(normalizeCeipalJob);

  // Filter only active / open postings
  normalized = normalized.filter((job) => job.status.toLowerCase() === "active");

  // SORT BY RECENT UPLOAD FIRST (Descending by modified/created timestamp)
  normalized.sort((a, b) => {
    if (b.dateTimestamp !== a.dateTimestamp) {
      return b.dateTimestamp - a.dateTimestamp;
    }
    const codeA = parseInt(a.jobCode.replace(/\D/g, "") || "0", 10);
    const codeB = parseInt(b.jobCode.replace(/\D/g, "") || "0", 10);
    return codeB - codeA;
  });

  // Extract distinct locations for dropdown
  const locationSet = new Set();
  normalized.forEach((j) => {
    if (j.country) locationSet.add(j.country);
    if (j.state) locationSet.add(`${j.state}, ${j.country}`);
    if (j.city) locationSet.add(`${j.city}, ${j.state || j.country}`);
  });

  const distinctLocations = ["All Locations", "Remote", ...Array.from(locationSet).sort()];

  cachedJobs = {
    totalCount: page1Data.count || normalized.length,
    jobs: normalized,
    locations: distinctLocations,
    syncedAt: new Date().toISOString(),
  };
  jobsCachedAt = now;

  return cachedJobs;
}
