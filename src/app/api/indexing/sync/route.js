import { NextResponse } from "next/server";
import crypto from "crypto";
import { getNormalizedCareerJobs } from "@/libs/jobNormalizer";
import { notifyGoogleIndexing } from "@/libs/googleIndexing";
import { submitToIndexNow } from "@/libs/indexNow";

// In-memory fingerprint cache (process lifetime)
const fingerprintCache = global.__indexingFingerprints || (global.__indexingFingerprints = new Map());

function computeJobFingerprint(job) {
  const payload = `${job.cleanJobCode}|${job.title}|${job.dateModified || job.datePosted}|${job.status}|${job.isEligibleForJobPosting}|${job.compensation?.value || job.compensation?.minValue || ""}`;
  return crypto.createHash("sha256").update(payload).digest("hex");
}

export async function POST(request) {
  const authHeader = request.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;
  const { searchParams } = new URL(request.url);
  const querySecret = searchParams.get("secret");
  const providedSecret = bearerToken || querySecret;

  const expectedSecret = process.env.INDEXING_TRIGGER_SECRET || process.env.REVALIDATE_SECRET;

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ message: "Unauthorized. Valid Bearer token or secret required." }, { status: 401 });
  }

  try {
    const data = await getNormalizedCareerJobs({ forceRefresh: true });
    const currentJobs = Array.isArray(data?.jobs) ? data.jobs : [];

    if (currentJobs.length === 0) {
      console.warn("[IndexingSync] No jobs retrieved from ATS. Aborting sync to prevent false deletions.");
      return NextResponse.json({ success: false, reason: "ATS returned 0 jobs; sync aborted for safety." }, { status: 503 });
    }

    const isColdStart = fingerprintCache.size === 0;
    const currentMap = new Map();
    const updatedUrls = [];
    const deletedUrls = [];

    // Process current active/known jobs
    for (const job of currentJobs) {
      const hash = computeJobFingerprint(job);
      currentMap.set(job.cleanJobCode, { job, hash });

      if (isColdStart) {
        // Cold start baseline
        fingerprintCache.set(job.cleanJobCode, hash);
        if (job.status === "active" && job.isEligibleForJobPosting) {
          updatedUrls.push(job.canonicalUrl);
        }
      } else {
        const cached = fingerprintCache.get(job.cleanJobCode);
        if (!cached || cached !== hash) {
          // New or modified requisition
          fingerprintCache.set(job.cleanJobCode, hash);
          if (job.status === "active" && job.isEligibleForJobPosting) {
            updatedUrls.push(job.canonicalUrl);
          } else if (job.status === "closed" || job.status === "expired" || !job.isEligibleForJobPosting) {
            // Page remains 200 but schema stripped: send URL_UPDATED so Google re-crawls and removes schema
            updatedUrls.push(job.canonicalUrl);
          }
        }
      }
    }

    // Check for jobs that completely vanished from the ATS feed
    if (!isColdStart) {
      for (const [code] of fingerprintCache) {
        if (!currentMap.has(code)) {
          // Requisition completely purged/removed (returns 404)
          fingerprintCache.delete(code);
          deletedUrls.push(`https://www.enfycon.com/career/${code}`);
        }
      }
    }

    // 1. Dispatch Google Indexing API notifications (throttled)
    const googleResults = [];
    for (const url of updatedUrls.slice(0, 50)) {
      const res = await notifyGoogleIndexing(url, "URL_UPDATED");
      googleResults.push({ url, type: "URL_UPDATED", ...res });
    }
    for (const url of deletedUrls.slice(0, 50)) {
      const res = await notifyGoogleIndexing(url, "URL_DELETED");
      googleResults.push({ url, type: "URL_DELETED", ...res });
    }

    // 2. Dispatch IndexNow notification (batched)
    let indexNowResult = null;
    const allChangedUrls = [...updatedUrls, ...deletedUrls];
    if (allChangedUrls.length > 0) {
      indexNowResult = await submitToIndexNow(allChangedUrls);
    }

    return NextResponse.json({
      success: true,
      coldStart: isColdStart,
      totalActiveJobs: currentJobs.length,
      updatedCount: updatedUrls.length,
      deletedCount: deletedUrls.length,
      googleDispatched: googleResults.length,
      indexNow: indexNowResult,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[IndexingSync] Unhandled error during sync:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// Allow GET for simple automated monitoring triggers
export async function GET(request) {
  return POST(request);
}

