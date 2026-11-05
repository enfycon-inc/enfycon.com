/**
 * Experience parser utility
 * Extracts minimum required experience years from job descriptions or experience strings.
 */

export function parseMinExperience(expStr) {
  if (!expStr || typeof expStr !== "string") return 0;
  const str = expStr.trim().toLowerCase();

  // Fresher, trainee, intern checks
  if (
    str.includes("fresher") ||
    str.includes("entry level") ||
    str.includes("trainee") ||
    str.includes("intern")
  ) {
    return 0;
  }

  // Range patterns: "2-5", "2 - 5", "2 to 5", "6–8" (handles en-dash and em-dash)
  const rangeMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:-|to|–|—)\s*(\d+(?:\.\d+)?)/i);
  if (rangeMatch) {
    const val = parseFloat(rangeMatch[1]);
    return isNaN(val) ? 0 : val;
  }

  // Plus notation: "5+ years", "5 + yrs"
  const plusMatch = str.match(/(\d+(?:\.\d+)?)\s*\+/);
  if (plusMatch) {
    const val = parseFloat(plusMatch[1]);
    return isNaN(val) ? 0 : val;
  }

  // Prefix notation: "min 5 years", "minimum 5", "at least 5"
  const minMatch = str.match(/(?:min|minimum|at\s+least)\s*(\d+(?:\.\d+)?)/i);
  if (minMatch) {
    const val = parseFloat(minMatch[1]);
    return isNaN(val) ? 0 : val;
  }

  // Number followed by year / years / yrs
  const yearMatch = str.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?)/i);
  if (yearMatch) {
    const val = parseFloat(yearMatch[1]);
    return isNaN(val) ? 0 : val;
  }

  // Standalone number as fallback
  const numMatch = str.match(/\b(\d+(?:\.\d+)?)\b/);
  if (numMatch) {
    const val = parseFloat(numMatch[1]);
    return isNaN(val) ? 0 : val;
  }

  return 0;
}

/**
 * Extracts minimum required experience from a job object.
 * Checks job.experience, job.summary, and job.rawDescription.
 */
export function getJobMinExperience(job) {
  if (!job) return 0;

  if (job.experience && typeof job.experience === "string") {
    const parsed = parseMinExperience(job.experience);
    if (parsed > 0 || job.experience.toLowerCase().includes("fresher") || job.experience.toLowerCase().includes("0-")) {
      return parsed;
    }
  }

  // Fallback: check summary or rawDescription if experience not explicitly provided
  const descText = (job.summary || "") + " " + (job.rawDescription || "");
  if (descText.trim()) {
    const expMatch = descText.match(/(\d+(?:\s*[-–—to]\s*\d+)?\+?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+exp(?:erience)?)?)/i);
    if (expMatch) {
      return parseMinExperience(expMatch[1]);
    }
  }

  return 0;
}

