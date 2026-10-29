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
  const dateStr = job.modified || job.updated || job.updatedAt || job.created || job.createdAt || job.startDate;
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
    enfyJobId: raw.enfyJobId || raw.id || raw.slug || "",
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
export async function getEnfyJobsToken() {
  const now = Date.now();
  if (enfyJobsToken && now < enfyJobsTokenExpiresAt - 60000) {
    return enfyJobsToken;
  }

  const clientId = process.env.ENFYJOBS_CLIENT_ID;
  const clientSecret = process.env.ENFYJOBS_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("EnfyJobs credentials not configured: Please set ENFYJOBS_CLIENT_ID and ENFYJOBS_CLIENT_SECRET in environment variables.");
  }

  const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const params = new URLSearchParams();
  params.append("grant_type", "client_credentials");

  const configuredBase = (process.env.ENFYJOBS_API_BASE || "").replace(/\/+$/, "");
  const candidateTokenUrls = Array.from(new Set([
    "https://api.enfyjobs.com/api/oauth/token",
    configuredBase ? `${configuredBase}/oauth/token` : null,
    "https://enfyjobs.com/api/oauth/token",
  ].filter(Boolean)));

  let lastError = null;
  for (const tokenUrl of candidateTokenUrls) {
    try {
      const res = await fetch(tokenUrl, {
        method: "POST",
        headers: {
          Authorization: `Basic ${basicAuth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
        signal: AbortSignal.timeout(6000),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.access_token) {
          enfyJobsToken = data.access_token;
          enfyJobsTokenExpiresAt = now + (data.expires_in || 900) * 1000;
          return enfyJobsToken;
        }
      } else {
        const errText = await res.text();
        lastError = new Error(`OAuth failed at ${tokenUrl} (${res.status}): ${errText}`);
      }
    } catch (e) {
      lastError = e;
    }
  }

  throw lastError || new Error("Failed to acquire EnfyJobs OAuth token from all endpoints.");
}

/**
 * Submit candidate application directly into EnfyJobs ATS "Submissions" pipeline for the assigned BDM
 */
export async function submitCandidateToEnfyJobsSubmissions({
  jobId,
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
  noticePeriod,
  workAuthorization,
  city,
  state,
  country = "India",
  location,
  address,
  zipCode,
  experience,
  qualification,
  linkedin,
  message,
  resumeFile,
  photoFile,
}) {
  const token = await getEnfyJobsToken();
  const apiBase = (process.env.ENFYJOBS_API_BASE || "https://enfycon.enfyjobs.com/api").replace(/\/+$/, "");

  const formData = new FormData();
  const targetJobId = enfyJobId || jobId || jobCode || "";
  formData.append("jobId", targetJobId);
  if (jobCode) formData.append("jobCode", jobCode);
  formData.append("name", name || [firstName, middleName, lastName].filter(Boolean).join(" "));
  if (firstName) formData.append("firstName", firstName);
  if (middleName) formData.append("middleName", middleName);
  if (lastName) formData.append("lastName", lastName);
  formData.append("email", email || "");
  formData.append("phone", phone || "");
  formData.append("currentCtc", currentCtc || "");
  formData.append("expectedCtc", expectedCtc || "");
  formData.append("noticePeriod", noticePeriod || "");
  formData.append("workAuthorization", workAuthorization || "Indian Citizen");
  formData.append("city", city || "");
  formData.append("state", state || "");
  formData.append("country", country || "India");
  formData.append("location", location || [city, state, country].filter(Boolean).join(", "));
  if (address) formData.append("address", address);
  if (zipCode) formData.append("zipCode", zipCode);
  if (experience) formData.append("experience", experience);
  if (qualification) formData.append("qualification", qualification);
  if (linkedin) formData.append("linkedin", linkedin);
  if (message) formData.append("message", message);
  if (message) formData.append("coverLetter", message);

  // Exact Remark & Source attribution for BDM Submissions section
  formData.append("source", "Website");
  formData.append("sourceName", "enfycon.com");
  formData.append("remark", "Candidate applied directly via enfycon.com website");
  formData.append("submissionType", "website_direct");
  formData.append("status", "New Submission");

  if (resumeFile && typeof resumeFile === "object" && resumeFile.size > 0) {
    formData.append("resume", resumeFile, resumeFile.name || "resume.pdf");
  }
  if (photoFile && typeof photoFile === "object" && photoFile.size > 0) {
    formData.append("photo", photoFile, photoFile.name || "photo.jpg");
  }

  // 1. Try standard submissions ingestion endpoint
  const candidateUrl = `${apiBase}/submissions`;
  const res = await fetch(candidateUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "x-tenant-domain": "enfycon",
    },
    body: formData,
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    const errText = await res.text();
    // 2. If /submissions is 404, try job-scoped submissions endpoint
    if (res.status === 404 && targetJobId) {
      const fallbackUrl = `${apiBase}/jobs/${encodeURIComponent(targetJobId)}/submissions`;
      const fallbackRes = await fetch(fallbackUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "x-tenant-domain": "enfycon",
        },
        body: formData,
        signal: AbortSignal.timeout(15000),
      });
      if (fallbackRes.ok) {
        return await fallbackRes.json();
      }
    }
    throw new Error(`EnfyJobs ATS rejected submission (${res.status}): ${errText}`);
  }

  return await res.json();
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

  let noticePeriod = raw.noticePeriod || raw.notice_period || raw.joiningTimeline || raw.joiningTime || "";
  if (!noticePeriod && cleanText) {
    const npMatch = cleanText.match(/(?:notice\s*period|joining\s*(?:time|timeline))[:\s]+([^.,\n\r]+)/i);
    if (npMatch) {
      noticePeriod = npMatch[1].trim();
    }
  }

  const rawEnfyId = raw.id || raw._id || raw.slug || `enfy-ind-${idx + 1}`;

  return normalizeCeipalJob({
    id: rawEnfyId,
    enfyJobId: rawEnfyId,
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
    noticePeriod: noticePeriod,
    startDate: raw.startDate || raw.start_date || "Immediate",
    endDate: raw.endDate || raw.end_date || "N/A",
    positionsCount: raw.positionsCount || raw.positions || "1",
    experience: expStr,
    skills: Array.isArray(raw.skillsRequired) && raw.skillsRequired.length > 0 ? raw.skillsRequired : [raw.jobTitle || "Indian Staffing"],
    created: raw.createdAt ? raw.createdAt.replace("T", " ").slice(0, 19) : "",
    modified: raw.updatedAt ? raw.updatedAt.replace("T", " ").slice(0, 19) : (raw.modifiedAt ? raw.modifiedAt.replace("T", " ").slice(0, 19) : ""),
    dateTimestamp: (raw.updatedAt || raw.modifiedAt || raw.createdAt) ? new Date(raw.updatedAt || raw.modifiedAt || raw.createdAt).getTime() : Date.now(),
    status: raw.status || "Active",
    applyUrl: "",
    rawDescription: raw.description || summary,
  });
}

/**
 * Fetch and load Indian domestic staffing jobs directly from live EnfyJobs ATS API
 * Supports multi-page dynamic traversal so all active Indian jobs are retrieved without 50-limit capping.
 */
export async function fetchIndiaDomesticJobs() {
  // 1. Try Live EnfyJobs API
  try {
    const token = await getEnfyJobsToken();
    const configuredBase = (process.env.ENFYJOBS_API_BASE || "").replace(/\/+$/, "");
    const candidateBases = Array.from(new Set([
      "https://api.enfyjobs.com/api",
      configuredBase,
      "https://enfycon.enfyjobs.com/api",
    ].filter(Boolean)));

    for (const apiBase of candidateBases) {
      try {
        // Fetch initial jobs batch: attempt limit=1000 & take=1000 first to fetch all active postings up to 1,000 in one request
        let page1Res = await fetch(`${apiBase}/public/jobs?limit=1000&take=1000`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "x-tenant-domain": "enfycon",
          },
          signal: AbortSignal.timeout(15000),
        });

        if (!page1Res.ok) {
          page1Res = await fetch(`${apiBase}/public/jobs?limit=250`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              "x-tenant-domain": "enfycon",
            },
            signal: AbortSignal.timeout(10000),
          });
        }

        if (!page1Res.ok) {
          page1Res = await fetch(`${apiBase}/public/jobs?page=1&limit=50`, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              "x-tenant-domain": "enfycon",
            },
            signal: AbortSignal.timeout(10000),
          });
        }

        if (page1Res.ok) {
          const page1Body = await page1Res.json();
          const list1 = Array.isArray(page1Body) ? page1Body : (page1Body.data || page1Body.jobs || []);

          const totalItems = page1Body.total || page1Body.totalCount || page1Body.meta?.total || page1Body.pagination?.total;
          const totalPages = page1Body.totalPages || page1Body.meta?.totalPages || page1Body.pagination?.totalPages || (totalItems ? Math.ceil(totalItems / 50) : null);

          let allRawJobs = [...list1];

          // 1. CURSOR-BASED PAGINATION: EnfyJobs ATS natively returns { data: [...], nextCursor: "..." }
          let currentCursor = page1Body.nextCursor || page1Body.meta?.nextCursor;
          let cursorBatches = 0;
          while (currentCursor && allRawJobs.length < 1000 && cursorBatches < 20) {
            cursorBatches++;
            try {
              const nextRes = await fetch(`${apiBase}/public/jobs?cursor=${encodeURIComponent(currentCursor)}&limit=50`, {
                method: "GET",
                headers: {
                  Authorization: `Bearer ${token}`,
                  "Content-Type": "application/json",
                  "x-tenant-domain": "enfycon",
                },
                signal: AbortSignal.timeout(10000),
              });
              if (!nextRes.ok) break;
              const nextBody = await nextRes.json();
              const nextList = Array.isArray(nextBody) ? nextBody : (nextBody.data || nextBody.jobs || []);
              if (nextList.length === 0) break;
              allRawJobs.push(...nextList);
              currentCursor = nextBody.nextCursor || nextBody.meta?.nextCursor || null;
            } catch (_) {
              break;
            }
          }

          // 2. FALLBACK PAGINATION: For page-based or totalPages if nextCursor is not present
          if (!currentCursor && totalPages && totalPages > 1) {
            const pagePromises = [];
            for (let p = 2; p <= Math.min(totalPages, 20); p++) {
              pagePromises.push(
                fetch(`${apiBase}/public/jobs?page=${p}&limit=50`, {
                  method: "GET",
                  headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                    "x-tenant-domain": "enfycon",
                  },
                  signal: AbortSignal.timeout(10000),
                })
                  .then((r) => (r.ok ? r.json() : null))
                  .then((b) => (b ? (Array.isArray(b) ? b : b.data || b.jobs || []) : []))
                  .catch(() => [])
              );
            }
            const remainingData = await Promise.all(pagePromises);
            allRawJobs.push(...remainingData.flat());
          } else if (!currentCursor && list1.length >= 50 && allRawJobs.length < 1000) {
            // Traverse remaining pages using skip/take offset
            for (let p = 2; p <= 20; p++) {
              if (allRawJobs.length >= 1000) break;
              try {
                const skipVal = (p - 1) * 50;
                const skipRes = await fetch(`${apiBase}/public/jobs?skip=${skipVal}&take=50`, {
                  method: "GET",
                  headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                    "x-tenant-domain": "enfycon",
                  },
                  signal: AbortSignal.timeout(8000),
                });
                if (!skipRes.ok) break;
                const skipBody = await skipRes.json();
                const skipList = Array.isArray(skipBody) ? skipBody : (skipBody.data || skipBody.jobs || []);
                if (skipList.length === 0) break;
                allRawJobs.push(...skipList);
                if (skipList.length < 50) break;
              } catch (_) {
                break;
              }
            }
          }

          // Deduplicate by job id or slug
          const seenIds = new Set();
          const uniqueRawJobs = allRawJobs.filter((j) => {
            const idKey = j.id || j._id || j.slug || j.jobCode;
            if (!idKey || seenIds.has(idKey)) return false;
            seenIds.add(idKey);
            return true;
          });

          const activeOnly = uniqueRawJobs.filter((j) => (j.status || "").toLowerCase() === "active");
          if (activeOnly.length > 0) {
            console.log(`[Careers] Live EnfyJobs returned ${activeOnly.length} active positions across all pages from ${apiBase}.`);
            return activeOnly.map((j, idx) => normalizeEnfyJob(j, idx));
          }
        }
      } catch (baseErr) {
        console.warn(`[Careers] Attempt to fetch jobs from ${apiBase} failed:`, baseErr.message);
      }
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
            signal: AbortSignal.timeout(10000),
          });
          if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Ceipal getJobPostingsList failed (${res.status}): ${errText}`);
          }
          return res.json();
        };

        const page1Data = await fetchPage(1);
        const totalRecords = page1Data?.total_records || page1Data?.totalCount || page1Data?.total || 100;
        const totalPages = Math.min(Math.ceil(totalRecords / 50), 20);

        const remainingPagesPromises = [];
        for (let p = 2; p <= totalPages; p++) {
          remainingPagesPromises.push(fetchPage(p).catch(() => ({ results: [] })));
        }

        const remainingPages = await Promise.all(remainingPagesPromises);
        const rawResults = [
          ...(page1Data.results || []),
          ...remainingPages.flatMap((d) => d.results || []),
        ];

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
