# 08 — Detailed Project Implementation Roadmap

## Overview of Roadmap Phases

| Phase | Title | Focus Area | Priority | Estimated Effort |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1** | Critical Security & Bot Shield | Protect `/api/career/apply`, Turnstile, Admin Auth | **CRITICAL** | 1.5 Days |
| **Phase 2** | Career Platform SEO & Indexing | Convert `/career` to SSR, Fix Soft 404s, IndexNow | **HIGH** | 2 Days |
| **Phase 3** | JobPosting Schema & Feed Refactor | Dynamic contract units, `/career/feed.xml`, accurate `<lastmod>` | **HIGH** | 1.5 Days |
| **Phase 4** | AEO & GEO Knowledge Layer | `/llms.txt`, `robots.js` bot rules, Entity schema | **MEDIUM** | 1 Day |
| **Phase 5** | Frontend CSS & Font Optimization | Font Awesome tree-shaking, Font reduction, Core Web Vitals | **MEDIUM** | 2 Days |
| **Phase 6** | Monitoring & Continuous Auditing | Search Console, Bing Webmaster, IndexNow Logs | **LOW** | 1 Day |

---

## Detailed Phase Breakdown

### Phase 1: Critical Security & Bot Shield (Priority: CRITICAL)
- **Objective**: Prevent automated bot spam on the application pipeline and eliminate secret exposure in admin URLs.
- **Problems Discovered**:
  - `/api/career/apply` has zero CAPTCHA protection and no rate limiting.
  - `/api/admin/index-site` accepts secret tokens as URL query strings (`?secret=`).
- **Files Affected**:
  - [`src/app/api/career/apply/route.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/api/career/apply/route.js)
  - [`src/components/sections/careers/IndiaStaffingApplyModal.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/components/sections/careers/IndiaStaffingApplyModal.js)
  - [`src/components/sections/careers/CeipalApplyModal.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/components/sections/careers/CeipalApplyModal.js)
  - [`src/middleware.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/middleware.js)
  - [`src/app/api/admin/index-site/route.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/api/admin/index-site/route.js)
- **Changes Required**:
  - Integrate Cloudflare Turnstile verification into `IndiaStaffingApplyModal` and `CeipalApplyModal`.
  - Add server-side Turnstile verification in `/api/career/apply`.
  - Add rate limiting in `src/middleware.js` for `/api/career/apply` (5 requests / hour / IP).
  - Enforce `Authorization: Bearer <secret>` only for admin routes.
- **Rollback**: Revert route handler and modal commits.

---

### Phase 2: Career Platform Crawlability & Real-Time Indexing (Priority: HIGH)
- **Objective**: Make the `/career` landing page crawlable without JavaScript execution and eliminate Soft 404s.
- **Problems Discovered**:
  - `/career/page.js` is `"use client"`; raw HTML has zero job listings for bots.
  - Expired / missing jobs return `200 OK` with "Requisition Not Found" (Soft 404).
- **Files Affected**:
  - [`src/app/career/page.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/career/page.js)
  - [`src/app/career/[id]/page.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/career/[id]/page.js)
  - [`src/libs/indexNow.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/libs/indexNow.js) (New)
- **Changes Required**:
  - Refactor `/career/page.js` to an async Server Component that fetches initial jobs server-side and passes them to a client interactive shell.
  - In `/career/[id]/page.js`, call `notFound()` when `!job` to return proper HTTP 404.
  - Create `src/libs/indexNow.js` to dispatch IndexNow pings to `api.indexnow.org`.
- **Rollback**: Restore previous `page.js` client layout.

---

### Phase 3: JobPosting Schema Refactoring & Live RSS Feed (Priority: HIGH)
- **Objective**: Eliminate schema warnings in Google for Jobs and provide a real-time RSS feed.
- **Problems Discovered**:
  - Schema hardcodes `"unitText": "YEAR"` on contract roles.
  - Schema passes string values (e.g. `"4.00 LPA"`) inside `QuantitativeValue`.
  - Missing `/career/feed.xml`.
- **Files Affected**:
  - [`src/data/schema.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/data/schema.js)
  - `src/app/career/feed.xml/route.js` (New)
  - [`src/app/sitemap.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/sitemap.js)
- **Changes Required**:
  - Update `generateJobSchema`: dynamic unit (`MONTH` for contract, `YEAR` for permanent), extract numeric values for `baseSalary`.
  - Build route handler `src/app/career/feed.xml/route.js` returning active openings in RSS 2.0 format.
  - Update sitemap `<lastmod>` to use `job.modified || job.created`.

---

### Phase 4: AEO & GEO AI Knowledge Layer (Priority: MEDIUM)
- **Objective**: Enable direct citation and understanding by Perplexity, ChatGPT Search, and Claude.
- **Files Affected**:
  - `src/app/llms.txt/route.js` (New)
  - `src/app/llms-full.txt/route.js` (New)
  - [`src/app/robots.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/robots.js)
- **Changes Required**:
  - Deploy `/llms.txt` and `/llms-full.txt` routes with curated corporate Markdown.
  - Add explicit rules in `robots.js` allowing `OAI-SearchBot`, `PerplexityBot`, and `Claude-SearchBot`.

---

### Phase 5: Frontend CSS & Core Web Vitals Optimization (Priority: MEDIUM)
- **Objective**: Cut initial CSS payload by 60% and improve Mobile LCP.
- **Problems Discovered**:
  - 514 KB Font Awesome Pro CSS + 9 other global CSS files in root layout.
- **Files Affected**:
  - [`src/app/layout.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/layout.js)
  - [`src/app/assets/css/...`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/assets/css/)
- **Changes Required**:
  - Replace heavy Font Awesome Pro with scoped Lucide React icons or subsetted FA icons.
  - Remove unused font weights from `Mona_Sans` (reduce from 8 weights to 3: 400, 600, 700).

