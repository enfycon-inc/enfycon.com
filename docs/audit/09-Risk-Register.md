# 09 — Project Technical Risk Register

| Risk ID | Risk Description | Category | Severity | Probability | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RSK-01** | **Application Route Bot Flooding**: `/api/career/apply` receives automated spam resumes, exhausting Vercel serverless execution limits and spamming Microsoft 365. | Security | **CRITICAL** | High | Implement Cloudflare Turnstile token verification on apply modals + IP-based rate limiting in middleware. |
| **RSK-02** | **Soft 404 Penalties**: Closed jobs return HTTP 200 with "Not Found" HTML, degrading domain-wide search quality scores. | SEO | **HIGH** | High | Trigger Next.js `notFound()` inside `src/app/career/[id]/page.js` to return proper HTTP 404/410 status. |
| **RSK-03** | **Ceipal / EnfyJobs ATS Rate Limiting**: Concurrent serverless cold starts flood ATS APIs, resulting in HTTP 429 and missing jobs on the website. | Architecture | **HIGH** | Medium | Migrate from isolated memory cache to Next.js Vercel Data Cache (`revalidateTag`) to share cached results across lambdas. |
| **RSK-04** | **Google Indexing API Misuse**: Calling Google Indexing API for non-job corporate pages violates Google TOS and risks API revocation. | Compliance | **HIGH** | Low | Strictly isolate Google Indexing API calls to verified `JobPosting` URLs only. |
| **RSK-05** | **Heavy CSS Render-Blocking (Mobile FCP/LCP)**: 900+ KB of CSS loaded in root layout causes mobile visitors on 4G to bounce before paint. | Performance | **MEDIUM** | High | Subset Font Awesome icons, remove unused Google Font weights, and defer non-critical CSS. |
| **RSK-06** | **Search Engine Bot Blocking**: Overly aggressive WAF or Disallow rules block legitimate crawlers (`Googlebot`, `PerplexityBot`), dropping rankings. | SEO | **CRITICAL** | Low | Implement Reverse DNS verification (FCrDNS) to guarantee legitimate search bots are never challenged or blocked. |
| **RSK-07** | **ATS Field Inconsistency (Salary/Exp)**: Live ATS returns unexpected salary formats, breaking Schema generation or candidate validation. | Data | **MEDIUM** | Medium | Utilize the defensive `experienceParser.js` and wrap salary schema generation in robust try-catch extractors. |

