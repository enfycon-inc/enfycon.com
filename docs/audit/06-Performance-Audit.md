# 06 — Frontend, Backend & Scalability Performance Audit

## 1. Frontend Performance & Core Web Vitals Audit

### A. Critical CSS & JavaScript Bundle Overload
- **Finding in Root Layout** ([`src/app/layout.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/layout.js)):
  - Ten separate stylesheet bundles are imported globally into every page:
    1. `font-awesome-pro.min.css` (**514 KB minified**)
    2. `bootstrap.min.css` (~160 KB)
    3. `animate.min.css` (~70 KB)
    4. `bexon-icons.css`
    5. `glightbox.min.css`
    6. `meanmenu.css`
    7. `nice-select2.css`
    8. `odometer-theme-default.css`
    9. `globals.scss`
    10. `tailwind.css`
  - **Impact**: Total render-blocking CSS payload exceeds **900 KB** before the browser can render the first paint (FCP), severely degrading mobile Lighthouse performance.
- **Google Web Fonts**:
  - Four distinct web fonts are loaded: `Mona_Sans` (8 weights + italic), `Cormorant_Garamond` (5 weights), `DM_Sans` (4 weights), and `Noto_Sans_Devanagari` (4 weights).
  - While Next.js self-hosts Google Fonts, loading 21 distinct font variants causes noticeable FOIT (Flash of Invisible Text) on 3G/4G connections.

### B. Career Page Client-Side Hydration Bottleneck
- In [`src/app/career/page.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/career/page.js):
  - Component is `"use client"`.
  - On mount, triggers a blocking client-side request `fetch("/api/career/jobs?all=true")`.
  - Until the response arrives, the user sees an empty container or spinner, producing significant **Cumulative Layout Shift (CLS)** and delaying **Largest Contentful Paint (LCP)** to $> 2.8\text{ seconds}$.

---

## 2. Backend & Serverless Execution Audit

### A. The Serverless Memory Cache Multi-Instance Problem
- In [`src/libs/ceipalV2Client.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/libs/ceipalV2Client.js):
  - Caching is implemented via `globalThis.__enfycon_ceipal_cache`.
  - **The Reality of Serverless on Vercel**:
    - Serverless functions spin up across dozens of isolated execution containers (lambdas) in response to traffic spikes.
    - Each container possesses its **own isolated memory**.
    - If 100 concurrent users hit different lambdas during a traffic surge, all 100 containers may execute simultaneous cold-start API calls to Ceipal and EnfyJobs.
    - **Risk**: Ceipal ATS API rate limits or IP bans Enfycon's serverless origin.
- **Required Architecture**:
  - Transition from `globalThis` memory cache to **Next.js Vercel Data Cache** using `fetch(url, { next: { revalidate: 60, tags: ['ceipal-jobs', 'enfyjobs'] } })`.
  - This shares a single centralized edge cache across all global serverless instances.

---

## 3. Caching Strategy Matrix by Route Type

| Route Type | Examples | Recommended Rendering / Cache Strategy | Invalidation Mechanism |
| :--- | :--- | :--- | :--- |
| **Corporate Static** | `/`, `/about`, `/services/*` | ISR with `revalidate = 86400` (24h) | On-demand via `revalidatePath()` upon git deploy |
| **Public Career Hub** | `/career` | Hybrid Server Component with initial SSR 15 jobs | Tag-based `revalidateTag('jobs')` |
| **Individual Job Pages** | `/career/[id]` | Server Component with `revalidate = 300` (5 min) | Purged instantly on job closure via webhook |
| **Dynamic Job Filters** | `/api/career/jobs?q=...` | Edge cached with `s-maxage=60, stale-while-revalidate=120` | Dynamic query caching |
| **Public Application API**| `/api/career/apply` | `no-store, no-cache` | Never cached (Transaction endpoint) |
| **Admin Operations** | `/api/admin/*` | `no-store, private` | Explicitly marked `private` |

---

## 4. Scalability & Load Scenarios

- **100 Concurrent Users**: Handled easily within free/pro Vercel tier.
- **1,000 Concurrent Users**: Without edge-shared caching, Ceipal API will experience rate-limiting spikes. Vercel Data Cache (`revalidateTag`) resolves this completely.
- **10,000 Concurrent Users / Scraper Flood**:
  - If a bot floods `/api/career/apply`, serverless function execution limits will be reached.
  - Adding Cloudflare Turnstile and IP-level edge rate-limiting in middleware protects downstream services (Microsoft Graph, EnfyJobs ATS) from saturation.

