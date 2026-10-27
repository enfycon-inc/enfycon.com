# High-Scale Careers Architecture Plan: Search, Scalable Pagination, API Sync & SEO

## 1. Architectural Strategy: Handling High Volumes of Jobs (10 to 1,000+ Postings)

When scaling an enterprise recruitment portal (Enfycon + EnfyJobs), the system must handle 20, 100, or 1,000+ jobs with **instant search response (<15ms)**, seamless pagination, zero server overload, and Google for Jobs SEO compliance.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Candidate Browser                               │
│  - Instant Multi-Field Client Search (<5ms)                            │
│  - Instant Client Pagination (15 / 25 / 50 / All)                      │
│  - Dynamic Division Tabs (All: 35 | India: 20 | US/Global: 15)         │
└───────────────────────────────────▲────────────────────────────────────┘
                                    │ Fast JSON Stream (SWR Cached)
┌───────────────────────────────────┴────────────────────────────────────┐
│                  Next.js App Server (/api/career/jobs)                 │
│  - In-Memory Job Store & Indexer                                       │
│  - Server-Side Query Execution (q, division, location, sort, page)     │
│  - Short-Lived SWR Cache (60s TTL) with Instant Background Refresh     │
│  - Google for Jobs Schema.org JSON-LD Generator                        │
└──────────────────▲──────────────────────────────────▲──────────────────┘
                   │                                  │
       Bearer OAuth (Client Creds)         Ceipal V2 API Key
                   │                                  │
┌──────────────────┴─────────────┐  ┌─────────────────┴──────────────────┐
│   EnfyJobs ATS (India Staffing) │  │  Ceipal ATS (US & Global Staffing)  │
│   https://api.enfyjobs.com     │  │  https://api.ceipal.com            │
│   /api/public/jobs             │  │  /v2/getJobPostingsList            │
└────────────────────────────────┘  └────────────────────────────────────┘
```

---

## 2. Deep Dive: How Search Will Work & Why It Scales

### A. How Search Currently Operates vs. The Scaled Engine
- **Current State**: Search only scans `title`, `summary`, and `location`. If a recruiter enters a job code like `ENFY-IND-261026-014` or a candidate searches for a technology only mentioned in the description (like *Playwright*, *Databricks*, *Workato*, *K21*, or *Mohali*), it misses.
- **The Scaled Solution: Weighted Multi-Field Search Engine**:
  Each job is tokenized across 6 distinct searchable layers:
  1. **Job ID Match (Weight: 100%)**: Exact match on `ENFY-IND-261026-014`, `261026-014`, or `IND-014`.
  2. **Job Title Match (Weight: 90%)**: Matches on `System Engineer`, `SAP ABAP`, `Social Media Specialist`, etc.
  3. **Primary Skills Array (Weight: 80%)**: Direct match on skills tags.
  4. **Location / City / Work Mode (Weight: 75%)**: `Bangalore`, `Hyderabad`, `Remote`, `Hybrid`, `Onsite`.
  5. **Company / Client Entity (Weight: 70%)**: `K21 Academy`, `Workspace Metal`, `Enfycon`.
  6. **Deep Description Body (Weight: 60%)**: Search across the full HTML/plain text job description.

### B. High-Volume API Search vs. Fast In-Memory Index
When there are hundreds of jobs:
- If every keystroke in the search box hits an external API across the internet to EnfyJobs, there is a **300ms–800ms network lag** for every letter typed.
- **Industry Standard Solution (Algolia/Elastic Pattern)**:
  1. The server fetches all active jobs in the background once every 60 seconds and builds an **in-memory indexed lookup map**.
  2. When the candidate opens the page, the dataset is cached via SWR.
  3. Search runs **locally in the candidate's browser in <5ms** with zero server roundtrips, providing an Apple/Google-grade instantaneous typing experience.
  4. For external API consumers, `/api/career/jobs?q=...` performs server-side filtering using the exact same weighted index.

---

## 3. Scalable Pagination Architecture

When the number of Indian staffing positions grows from 20 to 50, 100, or 250+:

### A. Dynamic Page Size Selector
Candidates and recruiters need control over how many postings they view at once:
- **`20 per page` (Default)** — Fits all current 20 active jobs on a single clean screen.
- **`50 per page`** — For rapid scanning.
- **`100 per page`** — For power users and recruiters.
- **`All Openings`** — Infinite view without page jumps.

### B. Clear Pagination Bar (Top & Bottom)
- Top bar counter: `Showing 1–20 of 20 Active Opportunities`
- Bottom navigation:
  - `« Previous`
  - Numbered page pills (`1`, `2`, `3` ... `N`) with active state highlight.
  - `Next »`
  - Quick Jump to Page.
  - Automatic smooth scroll to the top of the job list when changing pages (`scrollIntoView({ behavior: 'smooth' })`).

---

## 4. Real-Time Sync & Fast Cache Strategy

### Why Jobs Previously Took Time to Show
The previous cache TTL was set to **30 minutes**, meaning when a recruiter published a job in EnfyJobs, it took up to half an hour to reflect on Enfycon.

### The Real-Time Strategy
1. **Reduce TTL to 60 Seconds**:
   - In-memory cache is fresh for 60 seconds.
   - Any new job posted on EnfyJobs will appear on Enfycon within 1 minute automatically.
2. **Stale-While-Revalidate (SWR)**:
   - When a candidate visits the page, they receive an immediate cached response (0ms latency).
   - In the background, Next.js checks EnfyJobs for new postings and silently refreshes the data without page reloads.
3. **Manual Instant "↻ Sync Live Openings" Button**:
   - Positioned next to the division counter.
   - When clicked, it passes `?refresh=true` to the server, invalidates the cache instantly, and pulls the newest jobs with **zero wait time**.

---

## 5. Clean Job ID Standardization

### Strict Regex Pattern
Every job from EnfyJobs will strictly conform to:
$$\text{ENFY-IND-YYMMDD-XXX}$$

- `system-engineer-enfy-ind-261026-014-cb9b45d7...` $\rightarrow$ **`ENFY-IND-261026-014`**
- `social-media-specialist-enfy-ind-261026-013-219c...` $\rightarrow$ **`ENFY-IND-261026-013`**
- `sr-staff-software-engineer-...-enfy-ind-261026-012-00bd...` $\rightarrow$ **`ENFY-IND-261026-012`**
- `email-marketing-specialist-enfy-ind-261023-004` $\rightarrow$ **`ENFY-IND-261023-004`**

Zero trailing dashes, zero partial UUIDs, and zero artificial `IND - 101` numbers.

---

## 6. SEO & Google for Jobs Optimization (Industry Standard)

To rank on Google, LinkedIn, and Google for Jobs search engines:

### A. Schema.org `JobPosting` Structured Data
For every active job returned by EnfyJobs and Ceipal, inject a structured JSON-LD entity:
```json
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Social Media Specialist",
  "description": "<p>Job Description: Social Media Specialist...</p>",
  "identifier": {
    "@type": "PropertyValue",
    "name": "Enfycon / EnfyJobs",
    "value": "ENFY-IND-261026-013"
  },
  "datePosted": "2026-10-26T11:09:39.432Z",
  "validThrough": "2026-11-26T23:59:59.000Z",
  "employmentType": "FULL_TIME",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "Enfycon Inc.",
    "sameAs": "https://enfycon.com"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
      "addressLocality": "India"
    }
  },
  "jobLocationType": "TELECOMMUTE",
  "applicantLocationRequirements": {
    "@type": "Country",
    "name": "India"
  }
}
```

### B. Canonical URLs & Deep Linking
- Every job gets an accessible direct link: `enfycon.com/career#ENFY-IND-261026-014`
- When a candidate clicks this link from Google or LinkedIn, the page opens, scrolls smoothly to that exact job card, and highlights it with a radiant blue pulse glow.

### C. Open Graph & Social Cards
- Pre-rendered meta tags (`og:title`, `og:description`, `og:image`) for seamless sharing on LinkedIn, WhatsApp, and Twitter.

---

## 7. Step-by-Step Implementation Roadmap

| Step | Action Item | Affected Files | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **1** | Clean Job ID Regex Enforcement | `ceipalV2Client.js`, `fallbackIndiaJobs.json` | Exact `ENFY-IND-YYMMDD-XXX` badges with 0 extra characters. |
| **2** | Deep Multi-Field Search Engine | `page.js`, `api/career/jobs/route.js` | Searching title, JD text, skills, location, client name, or ID works in <5ms. |
| **3** | Scalable Pagination & Size Selector | `page.js` | Default 25 jobs per page, dynamic 15/25/50/All selector, clear counter. |
| **4** | Near-Realtime 60s Cache & Sync Button | `ceipalV2Client.js`, `page.js` | New jobs appear within 60s; instant 0-second manual sync button. |
| **5** | Google for Jobs JSON-LD SEO Generator | `schema.js`, `page.js` | Complete structured schema for indexing on Google Jobs. |
| **6** | End-to-End Verification | Browser test & node API suite | Verified live search, pagination, and real-time refresh. |
