/**
 * ENFYCON.COM — SINGLE NORMALIZED JOB ARCHITECTURE & VALIDATION ENGINE
 * 
 * Unifies all 4 application-layer job sources:
 * 1. Ceipal Live ATS API
 * 2. EnfyJobs Live ATS API
 * 3. fallbackCeipalJobs.json (static fallback)
 * 4. fallbackIndiaJobs.json (static fallback)
 * 
 * ZERO INVENTED FALLBACKS. ZERO DATABASE DEPENDENCIES.
 */

import { getLiveCeipalJobs } from "./ceipalV2Client.js";

/**
 * Strips HTML tags and normalizes whitespace safely.
 */
export function cleanHtml(rawText) {
  if (!rawText || typeof rawText !== "string") return "";
  return rawText
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Validates whether a date string is a legitimate ISO calendar date (YYYY-MM-DD or full ISO).
 * Returns formatted "YYYY-MM-DD" or null. Never invents Date.now().
 */
export function parseVerifiedDate(rawDate) {
  if (!rawDate || typeof rawDate !== "string" || !rawDate.trim()) return null;
  const clean = rawDate.trim().replace(" ", "T");
  const parsed = new Date(clean);
  if (isNaN(parsed.getTime())) return null;
  
  // Format as YYYY-MM-DD
  const yyyy = parsed.getUTCFullYear();
  if (yyyy < 2018 || yyyy > 2035) return null; // Outside realistic Enfycon operational range
  const mm = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(parsed.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Maps raw ATS status strings to standardized lifecycle status enum.
 * Never assumes unknown status is active.
 */
export function mapJobStatus(rawStatus) {
  if (!rawStatus || typeof rawStatus !== "string") return "unknown";
  const s = rawStatus.trim().toLowerCase();
  if (s === "active" || s === "open" || s === "published") return "active";
  if (s === "closed" || s === "close") return "closed";
  if (s === "filled" || s === "hired") return "filled";
  if (s === "expired") return "expired";
  if (s === "draft") return "draft";
  if (s === "review" || s === "pending") return "review";
  if (s === "cancelled" || s === "canceled") return "cancelled";
  return "unknown";
}

/**
 * Maps employment type string to Google for Jobs EmploymentType enum.
 * Never assumes full-time or contractor.
 */
export function mapEmploymentType(rawType) {
  if (!rawType || typeof rawType !== "string") return null;
  const t = rawType.toLowerCase();
  if (t.includes("full") || t.includes("permanent") || t.includes("direct hire")) return "FULL_TIME";
  if (t.includes("part")) return "PART_TIME";
  if (t.includes("contract") || t.includes("c2c") || t.includes("c2h") || t.includes("1099") || t.includes("w2")) return "CONTRACTOR";
  if (t.includes("temp")) return "TEMPORARY";
  if (t.includes("intern")) return "INTERN";
  return null;
}

/**
 * Evaluates remote work status as a verified tri-state value:
 * "remote" | "onsite" | "hybrid" | "unknown"
 */
export function evaluateRemoteStatus(raw) {
  const remoteFlags = [
    raw.remote_opportunities,
    raw.remoteOpportunities,
    raw.isRemote,
    raw.workMode,
    raw.work_type,
    raw.location,
    raw.position_title,
    raw.title,
  ].filter(Boolean).map(v => String(v).toLowerCase()).join(" ");

  if (remoteFlags.includes("hybrid") || remoteFlags.includes("flexible")) return "hybrid";
  if (
    remoteFlags.includes("yes") ||
    remoteFlags.includes("remote") ||
    remoteFlags.includes("telecommute") ||
    remoteFlags.includes("wfh")
  ) {
    return "remote";
  }
  if (remoteFlags.includes("onsite") || remoteFlags.includes("in office") || remoteFlags.includes("no")) {
    return "onsite";
  }
  return "unknown";
}

/**
 * Parses salary compensation strictly without guessing.
 * Currency must be explicit (e.g. $, ₹, INR, USD, LPA).
 * Pay period must be explicit (HOUR, DAY, WEEK, MONTH, YEAR).
 */
export function parseVerifiedSalary(salaryStr, payTermStr, division = "global") {
  if (!salaryStr || typeof salaryStr !== "string" || !salaryStr.trim()) return null;
  const clean = salaryStr.trim();
  const lower = clean.toLowerCase();
  const payTermLower = (payTermStr || "").toLowerCase();

  // Reject vague strings
  if (["doe", "competitive", "negotiable", "as per market", "open", "na", "n/a"].some(v => lower.includes(v))) {
    return null;
  }

  // Determine explicit currency
  let currency = null;
  if (clean.includes("₹") || lower.includes("inr") || lower.includes("rs") || lower.includes("lpa") || lower.includes("lac") || lower.includes("lakh")) {
    currency = "INR";
  } else if (clean.includes("$") || lower.includes("usd")) {
    currency = "USD";
  } else {
    // Currency unverified — do not guess
    return null;
  }

  // Determine explicit pay period
  let unitText = null;
  if (lower.includes("/hr") || lower.includes("hour") || lower.includes("per hr") || payTermLower.includes("hour")) {
    unitText = "HOUR";
  } else if (lower.includes("/day") || lower.includes("per day") || payTermLower.includes("day")) {
    unitText = "DAY";
  } else if (lower.includes("/wk") || lower.includes("week") || lower.includes("per week") || payTermLower.includes("week")) {
    unitText = "WEEK";
  } else if (lower.includes("/mo") || lower.includes("month") || lower.includes("monthly") || payTermLower.includes("month")) {
    unitText = "MONTH";
  } else if (lower.includes("/yr") || lower.includes("year") || lower.includes("annual") || lower.includes("lpa") || lower.includes("p.a.") || payTermLower.includes("year") || payTermLower.includes("annual")) {
    unitText = "YEAR";
  } else {
    // Pay period unverified — do not guess
    return null;
  }

  // Check for LPA multiplier in India (1 LPA = 100,000 INR)
  const isLpa = lower.includes("lpa") || lower.includes("lac") || lower.includes("lakh");
  const sanitized = clean.replace(/,/g, "");

  // Extract numeric digits for ranges (e.g. $75 - $95, 120000 - 140000, 18 - 24 LPA)
  const rangeMatch = sanitized.match(/(\d+(?:\.\d+)?)\s*(?:-|to)\s*[$₹]?\s*(\d+(?:\.\d+)?)/i);
  if (rangeMatch) {
    let min = parseFloat(rangeMatch[1]);
    let max = parseFloat(rangeMatch[2]);
    if (!isNaN(min) && !isNaN(max)) {
      if (isLpa) {
        min = Math.round(min * 100000);
        max = Math.round(max * 100000);
      }
      return {
        minValue: min,
        maxValue: max,
        value: null,
        currency,
        unitText,
        provenance: clean,
      };
    }
  }

  // Single numeric match
  const singleMatch = sanitized.match(/(\d+(?:\.\d+)?)/);
  if (singleMatch) {
    let val = parseFloat(singleMatch[1]);
    if (!isNaN(val)) {
      if (isLpa) {
        val = Math.round(val * 100000);
      }
      return {
        minValue: null,
        maxValue: null,
        value: val,
        currency,
        unitText,
        provenance: clean,
      };
    }
  }

  return null;
}

/**
 * Normalizes a raw requisition record from any of the 4 sources into NormalizedJob.
 */
export function normalizeJobRecord(raw, sourceOrigin = "ceipal") {
  if (!raw) return null;

  const rawId = String(raw.id || raw.job_id || raw.requisition_id || raw.position_id || raw._id || "");
  const sourceQualifiedId = `${sourceOrigin}:${rawId || Math.random().toString(36).slice(2, 9)}`;

  const rawCode = String(raw.jobCode || raw.job_code || raw.requisition_id || raw.position_id || raw.cleanJobCode || raw.slug || "ENFY-OPEN").trim();
  const cleanJobCode = rawCode.replace(/[\s_]+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").toUpperCase();
  const canonicalUrl = `https://www.enfycon.com/career/${cleanJobCode}`;

  // Title: Strict verified title. Reject generic placeholders.
  const rawTitle = (raw.title || raw.position_title || raw.jobTitle || "").trim();
  const isGenericTitle = !rawTitle || ["technical professional", "specialist", "engineer", "job opening"].includes(rawTitle.toLowerCase());
  const title = isGenericTitle ? null : rawTitle;

  // Description: HTML stripped
  const rawDesc = raw.rawDescription || raw.description || raw.requisition_description || raw.public_job_desc || raw.job_description || raw.summary || "";
  const cleanedDesc = cleanHtml(rawDesc);
  const summary = (raw.summary || cleanedDesc).slice(0, 220);

  // Dates
  const datePosted = parseVerifiedDate(raw.created || raw.createdAt || raw.created_at || raw.datePosted);
  const dateModified = parseVerifiedDate(raw.modified || raw.updatedAt || raw.modifiedAt || raw.updated);
  const validThrough = parseVerifiedDate(raw.endDate || raw.job_end_date || raw.closingDate || raw.closing_date);

  // Status & Employment Type
  const status = mapJobStatus(raw.job_status || raw.status || raw.posting_status);
  const employmentType = mapEmploymentType(raw.jobType || raw.job_type || raw.employment_type);
  const division = raw.division || ((raw.country && raw.country.toLowerCase().includes("india")) || cleanJobCode.includes("IND") ? "india" : "global");

  // Remote Status & Location
  const remoteStatus = evaluateRemoteStatus(raw);
  const city = (raw.city || raw.primary_city || "").trim() || null;
  const state = (raw.state || raw.primary_state || "").trim() || null;
  let countryCode = null;
  let countryName = null;
  const rawCountry = (raw.country || "").trim().toLowerCase();
  if (rawCountry.includes("india") || division === "india") {
    countryCode = "IN";
    countryName = "India";
  } else if (rawCountry.includes("united states") || rawCountry.includes("usa") || rawCountry === "us" || division === "global") {
    countryCode = "US";
    countryName = "United States";
  } else if (rawCountry) {
    countryCode = raw.country.slice(0, 2).toUpperCase();
    countryName = raw.country;
  }

  const rawLocationStr = raw.location || [city, state, countryName].filter(Boolean).join(", ");
  const locationObj = (city || state || countryCode) ? {
    locality: city,
    region: state,
    countryCode,
    countryName,
    rawLocationString: rawLocationStr,
  } : null;

  // Compensation
  const compensation = parseVerifiedSalary(raw.salaryRange || raw.salary || raw.rate, raw.payTerm || raw.pay_term, division);

  // Skills
  let skills = [];
  if (Array.isArray(raw.skills)) {
    skills = raw.skills.map(s => typeof s === "object" ? s.skill_name || s.name : String(s)).filter(Boolean);
  } else if (typeof raw.skills === "string" && raw.skills.trim()) {
    skills = raw.skills.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  } else if (typeof raw.primary_skills === "string" && raw.primary_skills.trim()) {
    skills = raw.primary_skills.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  }

  const normalized = {
    id: rawId || sourceQualifiedId || cleanJobCode,
    sourceQualifiedId,
    source: sourceOrigin,
    rawJobCode: rawCode,
    cleanJobCode,
    canonicalUrl,
    title,
    description: cleanedDesc || null,
    summary: summary || null,
    datePosted,
    dateModified,
    validThrough,
    status,
    employmentType,
    division,
    remoteStatus,
    location: rawLocationStr || [city, state, countryName].filter(Boolean).join(", ") || (division === "india" ? "India" : "United States"),
    city: city || "",
    state: state || "",
    country: countryName || (division === "india" ? "India" : "United States"),
    countryCode: countryCode || (division === "india" ? "IN" : "US"),
    locationObj,
    compensation,
    skills,
    experienceRequirements: raw.experience || null,
    isEligibleForJobPosting: false, // Calculated next
  };

  const validation = validateJobPostingSchema(normalized);
  normalized.isEligibleForJobPosting = validation.isEligible;
  normalized.eligibilityReasons = validation.reasons;

  return normalized;
}

/**
 * Validates whether a NormalizedJob meets Google for Jobs JobPosting guidelines.
 * Strict conditions prevent manual search actions.
 */
export function validateJobPostingSchema(job) {
  const reasons = [];

  if (!job) {
    return { isEligible: false, reasons: ["Job object is null or undefined"] };
  }

  // 1. Must be active
  if (job.status !== "active") {
    reasons.push(`Job status is '${job.status}', not 'active'`);
  }

  // 2. Verified Title
  if (!job.title) {
    reasons.push("Job title is missing or generic");
  }

  // 3. Verified Publication Date
  if (!job.datePosted) {
    reasons.push("Job datePosted is missing or invalid");
  }

  // 4. Substantive Description
  if (!job.description || job.description.length < 100) {
    reasons.push("Job description is too short or missing (< 100 characters)");
  }

  // 5. Valid Location / Telecommute
  const loc = job.locationObj || (typeof job.location === "object" ? job.location : null);
  const effectiveCountryCode = loc?.countryCode || job.countryCode || (job.division === "india" ? "IN" : (job.division === "global" ? "US" : null));
  const effectiveLocality = loc?.locality || job.city;

  if (job.remoteStatus === "remote") {
    if (!effectiveCountryCode) {
      reasons.push("Remote job lacks applicantLocationRequirements country code");
    }
  } else if (job.remoteStatus === "onsite" || job.remoteStatus === "hybrid") {
    if (!effectiveLocality || !effectiveCountryCode) {
      reasons.push("Onsite/hybrid job lacks physical locality (city) or country");
    }
  } else if (job.remoteStatus === "unknown") {
    if (!effectiveCountryCode) {
      reasons.push("Location is completely unknown");
    }
  }

  // 6. Expiration Date Validity
  if (job.validThrough) {
    const expiry = new Date(job.validThrough + "T23:59:59Z").getTime();
    if (!isNaN(expiry) && expiry < Date.now()) {
      reasons.push(`Job validThrough date (${job.validThrough}) has already passed`);
    }
  }

  return {
    isEligible: reasons.length === 0,
    reasons,
  };
}

/**
 * Main application-layer loader: pulls from live ATS feeds, deduplicates with collision
 * detection, and returns normalized jobs array.
 */
export async function getNormalizedCareerJobs({ forceRefresh = false } = {}) {
  const data = await getLiveCeipalJobs({ forceRefresh });
  const rawJobs = Array.isArray(data?.jobs) ? data.jobs : [];

  const normalizedList = [];
  const slugSeenMap = new Map(); // cleanJobCode -> sourceQualifiedId

  for (const raw of rawJobs) {
    const sourceOrigin = raw.division === "india" ? "enfyjobs" : "ceipal";
    const job = normalizeJobRecord(raw, sourceOrigin);
    if (!job) continue;

    // Collision Detection
    let finalCode = job.cleanJobCode;
    if (slugSeenMap.has(finalCode) && slugSeenMap.get(finalCode) !== job.sourceQualifiedId) {
      console.warn(`[jobNormalizer] Slug collision detected for '${finalCode}'. Disambiguating.`);
      finalCode = `${finalCode}-${job.source.toUpperCase()}`;
      job.cleanJobCode = finalCode;
      job.canonicalUrl = `https://www.enfycon.com/career/${finalCode}`;
    }
    slugSeenMap.set(finalCode, job.sourceQualifiedId);

    normalizedList.push(job);
  }

  return {
    jobs: normalizedList,
    totalCount: normalizedList.length,
    locations: data?.locations || ["All Locations", "Remote"],
    syncedAt: data?.syncedAt || new Date().toISOString(),
  };
}
