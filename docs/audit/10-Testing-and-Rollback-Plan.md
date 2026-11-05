# 10 — Technical Testing, Validation & Rollback Procedures

## 1. Pre-Deployment Verification Protocol

Before any change is pushed to production, it must pass this 6-stage testing suite:

```mermaid
flowchart LR
    A["Stage 1: Type & Syntax (tsc --noEmit)"] --> B["Stage 2: Next.js Turbopack Build"]
    B --> C["Stage 3: Schema Validation (Rich Results Tool)"]
    C --> D["Stage 4: Turnstile & Security Test"]
    D --> E["Stage 5: Bot Emulation (Crawl /career)"]
    E --> F["Stage 6: Preview Deployment Check"]
```

### Stage 1: TypeScript & App Router Type Integrity
- Execute: `npm run type-check`
- Pass Criteria: `0 errors, 0 warnings`. Verifies route handler signatures and component prop contracts.

### Stage 2: Production Build Verification
- Execute: `npm run build`
- Pass Criteria: Static generation completes without uncaught runtime exceptions during sitemap generation.

### Stage 3: Schema.org & Google for Jobs Compliance
- Run Google Rich Results Test on sample job URLs (`/career/ENFY-IND-261026-015`).
- Pass Criteria:
  - Valid `JobPosting` schema.
  - Zero required field errors.
  - Correct `directApply: true`.
  - Numeric `QuantitativeValue` for base salary.
  - Accurate `unitText` (`MONTH` vs `YEAR`).

### Stage 4: Bot & Security Shield Verification
- **Turnstile Token Test**: Attempt POST to `/api/career/apply` without a valid token $\rightarrow$ verify `HTTP 400/403` rejection.
- **Experience Gating Test**: Submit application with relevant experience below JD threshold $\rightarrow$ verify rejection.
- **Rate Limit Test**: Send 10 rapid POST requests from the same IP $\rightarrow$ verify `HTTP 429 Too Many Requests`.

### Stage 5: Non-JavaScript Bot Crawlability
- Execute: `curl -s -A "Googlebot" https://www.enfycon.com/career`
- Pass Criteria: The raw HTML output must contain job cards, job titles, and links to `/career/[id]`.

---

## 2. Emergency Rollback Procedures

Every planned change is atomic and mapped to a specific git commit:

| Component Changed | Failure Trigger | Immediate Rollback Command | Time to Restore |
| :--- | :--- | :--- | :--- |
| **`/api/career/apply` Turnstile** | Legitimate candidates blocked by Turnstile handshake failure | `git revert <commit-hash>` & push to `main` | $< 2$ minutes via Vercel instant rollback |
| **`/career` SSR Migration** | SSR hydration mismatch or slow TTFB | Revert `src/app/career/page.js` to previous `"use client"` version | $< 2$ minutes |
| **Schema Refactor** | Google Search Console flags invalid schema | Revert `src/data/schema.js` | $< 2$ minutes |
| **IndexNow Client** | Upstream IndexNow API error (500) | Disable `INDEXNOW_ENABLED=false` environment flag | 0 code changes (Instant env toggle) |

---

## 3. Measurable Monitoring Targets

| Metric | Current Baseline (Audit) | 30-Day Target | Measurement Tool |
| :--- | :--- | :--- | :--- |
| **Indexed Job URLs** | Partial / Delayed (Days lag) | 100% Active Jobs indexed within 24 hours | Google Search Console (`Coverage` report) |
| **Soft 404 Errors** | Present on expired job links | **0 Soft 404 Errors** | Google Search Console |
| **Mobile LCP** | ~2.8s – 3.4s | $< 1.8\text{s}$ | Vercel Speed Insights / PageSpeed |
| **Job Application Spam** | Unshielded | Zero automated spam submissions | Cloudflare / Microsoft 365 logs |
| **AEO / AI Citations** | Unstructured | Listed with direct sources on Perplexity / ChatGPT Search | Perplexity & ChatGPT Search queries |

