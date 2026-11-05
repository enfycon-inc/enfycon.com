# 03 — Dynamic Job SEO & Real-Time Indexing Audit

## 1. Daily Job Lifecycle Analysis

Because recruiting teams open and close positions daily, static build-time generation creates serious search lag. 

### Current Lifecycle vs. Target Event-Driven Flow

```mermaid
sequenceDiagram
    autonumber
    actor Recruiter as Recruiter (Ceipal / EnfyJobs)
    participant ATS as External ATS System
    participant Webhook as /api/career/webhook (Proposed)
    participant Site as Enfycon Next.js Server
    participant Cache as Memory / Edge Cache
    participant Engine as Search Engines (Google / Bing / Perplexity)

    Recruiter->>ATS: Publish New Role (e.g. SAP ABAP, 6 yrs exp)
    Note over ATS: Job is Marked Active
    alt Current Implementation (Polling & Delay)
        ATS-->>Site: No notification sent (Passive)
        Site->>Site: Waits for 60s memory cache to expire
        Site->>Site: Rebuilds sitemap every 3600s (1 hour)
        Engine->>Site: Crawls days/weeks later (High Lag)
    else Target Implementation (Real-Time Event-Driven)
        ATS->>Webhook: POST /api/career/webhook { event: "job.published", code: "IND-015" }
        Webhook->>Site: Revalidate /career and /career/IND-015
        Webhook->>Cache: Purge Stale Job Cache
        Webhook->>Engine: IndexNow Ping (Instant Handshake with Bing & Perplexity)
        Webhook->>Engine: Google Indexing API (URL_UPDATED Notification)
        Engine-->>Site: Fetches Fresh SSR Job Page Within Minutes
    end
```

---

## 2. Technical Indexing Mechanisms Audit

| Mechanism | Current Project Status | Audit Evaluation & Recommendation |
| :--- | :--- | :--- |
| **Dynamic XML Sitemap** | Present in [`src/app/sitemap.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/sitemap.js) (`revalidate = 3600`) | Works, but queries only `getLiveCeipalJobs()`. If ATS is slow during sitemap generation, fallback jobs are emitted. Needs automated cache tagging (`revalidateTag`). |
| **Accurate `<lastmod>`** | Semi-Implemented | Uses `new Date(job.created)` for jobs. If an existing job's description or rate is modified, `<lastmod>` does not reflect `job.modified`, preventing search engines from recognizing updates. |
| **RSS / Atom Feed (`/career/feed.xml`)** | **Missing** | Search engine crawlers, job aggregators (Indeed, LinkedIn, Google Alerts), and AI bots rely heavily on RSS feeds for near-instant discovery. |
| **IndexNow Protocol** | **Missing** | Backed by Microsoft Bing, Perplexity, Yandex, and Seznam. Allows firing a lightweight JSON payload whenever a job URL is added or updated. |
| **Google Indexing API** | **Missing** | **Crucial Policy Clarification**: Google officially restricts the Indexing API strictly to pages containing **`JobPosting`** or **`BroadcastEvent`** structured data. Enfycon's public job URLs are 100% eligible, but corporate service pages are not. |
| **Canonical URL Consistency** | Present in `/career/[id]` | Well-implemented, but lacks automated 301 redirects from non-canonical ID formats. |

---

## 3. JobPosting Structured Data Deep-Dive

Google for Jobs and AI Answer Engines require exact field-level precision. Below is an audit of the existing generator in [`src/data/schema.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/data/schema.js):

### A. Current Implementation Strengths
1. **`directApply: true`**: Correctly declared. Informs Google for Jobs that candidates complete applications directly on enfycon.com without third-party redirects.
2. **`jobLocationType: "TELECOMMUTE"`**: Properly set when `isRemote === true`, complete with `applicantLocationRequirements`.
3. **`hiringOrganization`**: Differentiates between US ("enfycon Inc") and India ("enfycon Domestic Staffing").

### B. Identified Schema Errors & Warnings
1. **Hardcoded Annual Unit on Contract Roles**:
   - Current Code: `"unitText": "YEAR"` is hardcoded for all roles.
   - Impact: If a contractual job has a monthly rate (e.g. ₹90,000 / month), Google interprets it as ₹90,000 *per year*, displaying inaccurate compensation rich snippets.
   - Fix: Must dynamically assign `"unitText": isContract ? "MONTH" : "YEAR"`.
2. **String Value in QuantitativeValue**:
   - Current Code: `"value": job.salaryRange` passes raw strings like `"4.00 LPA"` or `"85000"`.
   - Google for Jobs requirement: Expects a numeric float or structured `minValue` / `maxValue`. Raw strings trigger Google Search Console parsing warnings.
3. **`validThrough` Calculation**:
   - Current Code: Generates a 60-day window from `datePosted`.
   - Gap: When an ATS marks a requisition as "Closed" or "Filled", `validThrough` is not updated to the past, causing Google to keep dead listings active until the original 60 days lapse.

---

## 4. Production-Ready Target JobPosting Schema Specification

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "JobPosting",
      "@id": "https://www.enfycon.com/career/ENFY-IND-261026-015/#jobposting",
      "title": "SAP ABAP Developer",
      "description": "<p>Project Start Date: Immediate...</p>",
      "datePosted": "2026-10-26T12:13:03Z",
      "validThrough": "2026-12-25T23:59:59Z",
      "employmentType": "CONTRACTOR",
      "directApply": true,
      "identifier": {
        "@type": "PropertyValue",
        "name": "enfycon / EnfyJobs",
        "value": "ENFY-IND-261026-015"
      },
      "hiringOrganization": {
        "@type": "Organization",
        "name": "enfycon Domestic Staffing",
        "sameAs": "https://www.enfycon.com",
        "logo": "https://www.enfycon.com/images/logos/logo-large.webp"
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bangalore Urban",
          "addressRegion": "Karnataka",
          "addressCountry": "IN"
        }
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": {
          "@type": "QuantitativeValue",
          "value": 90000,
          "unitText": "MONTH"
        }
      },
      "skills": "ricef, OData, s4 Hana, CDs, work flow, idoc, proxy",
      "experienceRequirements": {
        "@type": "OccupationalExperienceRequirements",
        "monthsOfExperience": 72
      }
    }
  ]
}
```

