# 07 — Target System & Security Architecture

## 1. High-Level Target Architecture Overview

The target architecture establishes a clean separation between **Public Content Delivery**, **Real-Time Indexing Automation**, and **Protected Operations**:

```mermaid
flowchart TD
    subgraph IngestionPlane ["1. Job Publishing & Lifecycle Plane"]
        ATS_US["Ceipal ATS (US Requisitions)"]
        ATS_IN["EnfyJobs ATS (India Staffing)"]
        WEBHOOK["/api/career/webhook (HMAC Authenticated)"]
    end

    subgraph CachePlane ["2. Next.js Data Cache & Edge Distribution"]
        DATA_CACHE["Next.js Shared Data Cache (tags: ['jobs'])"]
        SITEMAP["Dynamic sitemap.xml (<lastmod> & ISO Dates)"]
        FEED["Real-Time RSS Feed (/career/feed.xml)"]
        LLMS["Direct AI Knowledge Route (/llms.txt)"]
    end

    subgraph NotificationPlane ["3. Instant Search Engine Notification Engine"]
        INDEXNOW["IndexNow Client (api.indexnow.org) -> Bing & Perplexity"]
        G_INDEXING["Google Indexing API (Service Account OAuth) -> Google for Jobs"]
    end

    subgraph SecurityPlane ["4. Edge Shield & Bot Verification"]
        BOT_FILTER["Middleware Bot Filter (FCrDNS Verification)"]
        TURNSTILE["Cloudflare Turnstile Verification Gate"]
        RATE_LIMIT["Sliding Window Edge Rate Limiter"]
    end

    subgraph DeliveryPlane ["5. Public & Candidate Facing Endpoints"]
        SSR_CAREER["SSR Career Landing Page (Instant Initial HTML)"]
        SSR_JOB["SSR Job Detail Page (/career/[id] + Schema)"]
        APPLY_MODAL["Gated Application Modal (Turnstile + Exp Check)"]
        APPLY_ROUTE["POST /api/career/apply (Turnstile Verified)"]
    end

    ATS_US & ATS_IN -->|Job Published / Updated / Closed| WEBHOOK
    WEBHOOK -->|revalidateTag('jobs')| DATA_CACHE
    WEBHOOK -->|Trigger Batch Ping| INDEXNOW
    WEBHOOK -->|Trigger Job URL Notification| G_INDEXING

    DATA_CACHE --> SITEMAP & FEED & LLMS & SSR_CAREER & SSR_JOB

    BOT_FILTER -->|Legitimate Crawlers (Googlebot, Bingbot, Perplexity)| SSR_CAREER & SSR_JOB & SITEMAP & FEED & LLMS
    BOT_FILTER -->|Malicious Scrapers / Harvesters| BLOCK["403 Forbidden / Drop"]

    APPLY_MODAL --> TURNSTILE --> RATE_LIMIT --> APPLY_ROUTE
    APPLY_ROUTE -->|Verified Candidate| ATS_IN
```

---

## 2. Core Functional Improvements

### A. The Server-Rendered Hybrid Career Hub (`/career`)
- Convert `src/app/career/page.js` into an **async Server Component** that fetches the first 15 jobs directly on the server during initial request.
- Pass the initial 15 jobs to `CareerClientWrapper.js`.
- **Result**:
  - Googlebot and Perplexity see 15 rich job titles, locations, and descriptions in the **initial raw HTML response** ($< 100\text{ ms}$).
  - Human users get instant hydration with zero cumulative layout shift (CLS).
  - Client-side pagination and filters continue to operate seamlessly.

### B. Event-Driven Real-Time Indexing Flow
1. Recruiter updates a requisition in Ceipal or EnfyJobs.
2. Webhook triggers `/api/career/webhook` with security HMAC.
3. System executes:
   - `revalidateTag('jobs')` $\rightarrow$ Next.js flushes the cached job feed globally.
   - Pings `api.indexnow.org` with the changed job URL $\rightarrow$ Bing and Perplexity index the update.
   - Calls Google Indexing API with `URL_UPDATED` or `URL_DELETED` $\rightarrow$ Google for Jobs updates immediately.

### C. Shielded Candidate Application Pipeline
1. Candidate opens `IndiaStaffingApplyModal.js` or `CeipalApplyModal.js`.
2. Modal renders an invisible Cloudflare Turnstile token widget.
3. Relevant experience check validates against the JD minimum.
4. On submit, `/api/career/apply` validates:
   - Cloudflare Turnstile secret.
   - IP rate limit (max 5 submissions per hour).
   - Experience threshold $\ge \text{JD requirement}$.
   - PDF/DOCX binary header.
5. If valid, passes directly to Microsoft Graph and EnfyJobs ATS.

