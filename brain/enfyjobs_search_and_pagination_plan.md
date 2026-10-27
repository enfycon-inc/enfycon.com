# Implementation Plan: Search, Clean Job IDs, Pagination & Real-Time Sync

## 1. Problem Diagnosis & Findings

### Issue A: Extra Characters in Job IDs
- **Root Cause**: The slug from EnfyJobs has the format `system-engineer-enfy-ind-261026-014-cb9b45d7...`. The previous regex extracted `ENFY-IND-261026-014-` (including the trailing dash and partial hash `ENFY-IND-261026-015-357496`).
- **Fix**: Use strict regex `/enfy-ind-\d{6}-\d{3}/i` so it extracts the **exact clean Job ID**:
  - `ENFY-IND-261026-015`
  - `ENFY-IND-261026-014`
  - `ENFY-IND-261026-013`
  - `ENFY-IND-261026-012`
  - Zero trailing dashes, zero extra characters, matching your exact screenshot.

### Issue B: Current Jobs Not Showing Actively / Taking Time to Appear
- **Root Cause**: `JOBS_CACHE_TTL_MS` in `src/libs/ceipalV2Client.js` was set to **30 minutes**, and the API route had `Cache-Control: s-maxage=300`. When your recruiters created `System Engineer` and `SAP ABAP Developer` on EnfyJobs today, the website was serving the cached 30-minute snapshot.
- **Fix**:
  1. Reduce in-memory cache TTL to **60 seconds** (1 minute) for near-instant updates.
  2. Reduce HTTP caching headers to `s-maxage=10, stale-while-revalidate=30`.
  3. Add a dedicated **"↻ Sync Live Openings"** button next to the job count so recruiters can instantly force-fetch the newest postings without any delay.

### Issue C: Pagination Hiding New Jobs
- **Root Cause**: `PAGE_SIZE` was hardcoded to `15`. Since there are now **20 active jobs** on EnfyJobs, jobs 16 to 20 were placed on Page 2, causing users to think only 15 jobs existed.
- **Fix**:
  1. Increase default page size to **25** so all current 20 active jobs appear on a single clean page.
  2. Add an intuitive Page Size Selector (`15 | 25 | 50 | All`) so users can choose.
  3. Display an unambiguous counter: `"Showing 1–20 of 20 positions"`.

### Issue D: Search Functionality Enhancements
- **Root Cause**: Search in `page.js` was only checking `title`, `summary`, `jobCode`, and `skills`. It was missing `rawDescription` and `cleanJobCode`. If someone typed `261026-014` (without ENFY-IND) or searched for a client/technology mentioned inside the JD text (e.g. `K21`, `Workato`, `MOT`, `Mohali`, `SAP`), it didn't find all matches.
- **Fix**:
  1. Expand search predicate to check:
     - `title`
     - `jobCode` (both formatted and raw)
     - `cleanJobCode`
     - `location`
     - `summary`
     - `skills`
     - `rawDescription` (full text of JD)
  2. Instant 0ms debounce and clear button.

---

## 2. Step-by-Step Execution Plan

### Step 1: Clean Job ID Normalization
- Update `normalizeEnfyJob` in `src/libs/ceipalV2Client.js` with regex `/(enfy-ind-\d{6}-\d{3})/i`.
- Resync `src/data/fallbackIndiaJobs.json` to have exact clean Job IDs with no extra suffix.

### Step 2: Instant Cache Expiry (Near-Realtime Feed)
- Change `JOBS_CACHE_TTL_MS` from 30 minutes to 60 seconds in `src/libs/ceipalV2Client.js`.
- Update API headers in `src/app/api/career/jobs/route.js`.

### Step 3: Upgrade Pagination & Counter
- Update `PAGE_SIZE` to 25 (covering all 20+ active positions).
- Add `Showing X–Y of Z positions` indicator.
- Add dynamic "All" option.

### Step 4: Expand Search Scope
- Update `filteredJobs` `useMemo` in `src/app/career/page.js` to search across `rawDescription`, `cleanJobCode`, `jobCode`, `title`, and `skills`.

### Step 5: Verification & Browser Test
- Verify in browser that searching "261026-014", "SAP", "Workato", "Mohali", "Sales" works instantly.
- Verify all 20 positions are visible.
- Verify clean Job ID badges without extra characters.
