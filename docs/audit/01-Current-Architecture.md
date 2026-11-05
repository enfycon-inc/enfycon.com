# 01 — Current System Architecture Audit

## 1. Executive Summary & Stack Discovery

| Dimension | Discovered Implementation | Status / Notes |
| :--- | :--- | :--- |
| **Framework & Version** | Next.js `16.0.7` | Production App Router (`src/app`) running with Turbopack |
| **Runtime & Core Library** | React `19.2.1` / Node.js 22 LTS | Modern React 19 concurrent features |
| **Router Architecture** | Next.js App Router exclusively | `src/pages` is non-existent (`Test-Path: False`) |
| **Frontend Styling & UI** | Tailwind CSS `v4.1.18`, SASS (`1.94.2`), Bootstrap `5.3.7` (CSS), GSAP `3.13.0`, Lucide, FontAwesome Pro | Multi-layer CSS with large bundle footprint |
| **Backend Architecture** | Next.js Route Handlers (`src/app/api/*`) | Serverless Node.js functions on Vercel |
| **Primary Database** | Supabase (PostgreSQL with `pgvector`) | Used for site search embeddings, company knowledge, chat history |
| **Content Management** | Headless WordPress (`wp.enfycon.com/graphql`) | GraphQL-based blog and insights fetching |
| **ATS Integrations** | **Ceipal ATS** (US) + **EnfyJobs ATS** (India) | Multi-vendor ATS architecture |
| **Hosting & Deployment** | Vercel Serverless Edge + GitHub Actions | Automated CI on push to `main` (`.github/workflows/ci.yml`) |
| **Edge Security & WAF** | Vercel Edge Network + Cloudflare Turnstile | Turnstile active on contact forms; missing on job applications |
| **Caching Layer** | Process Memory Cache (`globalThis`) + ISR | 60-second SWR memory cache for ATS; 1 hr sitemap ISR |

---

## 2. End-to-End Architectural Data Flow

```mermaid
flowchart TD
    subgraph Clients ["Public Users, Crawlers & Bots"]
        A1["Browser Visitors (Global / India)"]
        A2["Verified Search Bots (Googlebot, Bingbot)"]
        A3["AI Answer Engines (Perplexity, GPTBot)"]
        A4["Malicious Scrapers & Unverified Bots"]
    end

    subgraph Edge ["Vercel Edge & Middleware"]
        B1["Vercel Global CDN / Edge Cache"]
        B2["src/middleware.js (Security Headers & In-Memory Rate Limiter)"]
    end

    subgraph AppServer ["Next.js 16 Application Server (Vercel Serverless)"]
        C1["Public Static / ISR Pages (Home, About, Services, Products)"]
        C2["Client-Rendered Career Hub (src/app/career/page.js)"]
        C3["Server-Rendered Job Detail (src/app/career/[id]/page.js)"]
        C4["API Route Handlers (src/app/api/*)"]
    end

    subgraph DataSources ["Data Layer & External Services"]
        D1["Supabase PostgreSQL (site_indices, company_knowledge)"]
        D2["Headless WordPress (wp.enfycon.com/graphql)"]
        D3["Ceipal ATS API (api.ceipal.com/v2) - US/Global Jobs"]
        D4["EnfyJobs ATS API (api.enfyjobs.com/api) - India Domestic Staffing"]
        D5["Local Static Fallbacks (fallbackCeipalJobs.json, fallbackIndiaJobs.json)"]
        D6["Microsoft Graph API (Azure Identity / M365 Email Dispatch)"]
    end

    A1 & A2 & A3 & A4 --> B1
    B1 --> B2
    B2 --> C1 & C2 & C3 & C4
    
    C1 --> D2
    C2 -->|Client-side fetch /api/career/jobs| C4
    C3 -->|Server-side getJobByIdOrCode| D3 & D4 & D5
    C4 -->|ATS Ingestion & Mail| D3 & D4 & D6
    C4 -->|Search Embeddings & RAG| D1
```

---

## 3. Deep Architectural Discovery Answers

### 1. Framework and Version
- **Next.js 16.0.7** with Turbopack bundler (`next dev --turbopack`, `next build --turbopack`).
- React `19.2.1` and React-DOM `19.2.1`.

### 2. Router Model
- Exclusively **Next.js App Router** (`src/app/`). No legacy Pages Router files exist.

### 3. Frontend Technologies & Libraries
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`), SASS (`_cookie-consent.scss`, `globals.scss`), Bootstrap 5 CSS components, Animate.css.
- **Iconography**: Font Awesome 6 Pro (heavy 514KB minified CSS + fonts), Lucide React (`^1.8.0`), Bexon Icons.
- **Animation & Interactivity**: GSAP (`^3.13.0`), Swiper (`^11.2.10`), GLightbox, Odometer, Nice-Select2, SweetAlert2.
- **Form Controls**: `react-phone-number-input` (`3.4.18`), `react-phone-input-2`.

### 4. Backend Architecture
- Serverless Route Handlers (`src/app/api/.../route.js`).
- Modular libraries located in `src/libs/` handling ATS communication, security, Microsoft Graph, and Gemini AI.

### 5. Database
- **Supabase PostgreSQL**:
  - Connection configured via `@supabase/supabase-js` using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY`.
  - Tables: `site_indices` (stores chunked vector embeddings for site search), `company_knowledge` (corporate entities and facts), `qa_cache` (cached chatbot responses), `chat_sessions`, `chat_leads`, `chat_messages`.
- **WordPress**: MySQL database behind `wp.enfycon.com` accessed via GraphQL.

### 6. Where and How Job Records Are Stored
- **Job records are NOT stored in Supabase or a local SQL database.**
- Jobs originate from two external ATS systems:
  1. **Ceipal ATS**: US / Global staffing requisitions via `https://api.ceipal.com/v2/getJobPostingsList/?page=X&limit=50`.
  2. **EnfyJobs ATS**: Indian domestic staffing requisitions via `https://api.enfyjobs.com/api` (OAuth2 client credentials).
- **Fallback Datasets**: Local JSON files in the repository:
  - `src/data/fallbackCeipalJobs.json` (US jobs)
  - `src/data/fallbackIndiaJobs.json` (India jobs)
- **Memory Cache**: `globalThis.__enfycon_ceipal_cache` caches active jobs in serverless memory for `60` seconds (`JOBS_CACHE_TTL_MS = 60 * 1000`).

### 7. How Jobs Are Created, Published, Updated, and Archived
- Managed out-of-band by recruiting teams inside the Ceipal and EnfyJobs vendor portals.
- Public site polls these ATS endpoints on demand or serves from memory cache / fallback JSON.
- **There is currently NO webhook receiver** on `enfycon.com` to receive real-time push events when a job is closed or updated.

### 8. Connection Between Public Career Pages and Internal ATS
- **Discovery**: Public career API `/api/career/jobs` executes `getLiveCeipalJobs()`, which queries Ceipal and EnfyJobs in parallel.
- **Application Flow**:
  - Global roles: `CeipalApplyModal.js` posts to `/api/career/apply`.
  - India domestic roles: `IndiaStaffingApplyModal.js` posts to `/api/career/apply`.
  - Server route `/api/career/apply/route.js` forwards candidate data and uploaded resume directly to EnfyJobs ATS pipeline (`submitCandidateToEnfyJobsSubmissions`) and dispatches notification emails via Microsoft Graph API.

### 9. Hosting Provider & Deployment Architecture
- **Vercel** serverless platform (Node.js runtime).
- CI/CD pipeline configured via GitHub Actions (`.github/workflows/ci.yml`) performing automated `type-check` and `build` on Ubuntu runners before deployment.

### 10. CDN, Cloudflare, WAF, and Security Layers
- **Vercel Edge Network**: Acts as initial CDN and edge proxy.
- **Cloudflare Turnstile**: Integrated into contact forms (`Contact2.js`, `GCCContactFormGlobal.js`), but **completely missing on the job application modals**.
- **WAF**: Standard Vercel default edge DDoS mitigation.

### 11. Caching Strategy Implemented
- In-memory Node.js global object (`globalThis.__enfycon_ceipal_cache`) with 60-second TTL.
- Dynamic HTTP caching headers on `/api/career/jobs`: `"public, s-maxage=30, stale-while-revalidate=60"`.
- Sitemap caching: `export const revalidate = 3600` (1 hour) on `/sitemap.xml`.
- Individual job pages: Dynamic Server Components.

### 12. Route Classification
- **Public Routes**: `/`, `/about`, `/services/*`, `/products/*`, `/industries/*`, `/blogs/*`, `/career`, `/career/[id]`, `/contact-us`, `/sitemap.xml`, `/robots.txt`.
- **Controlled Public APIs**: `/api/contact`, `/api/gcc-contact`, `/api/career/jobs`, `/api/career/apply`, `/api/chat`.
- **Internal / Protected APIs**: `/api/admin/index-site`, `/api/admin/sync-knowledge`, `/api/revalidate`.
- **Internal ATS Operations**: Fully offloaded to external vendor platforms (`enfyjobs.com`, `ceipal.com`).

### 13. Anonymous API Exposure
- `/api/career/jobs?all=true` allows anonymous users to dump the entire ATS active job feed without pagination limits or authentication.
- `/api/career/apply` accepts multipart form submissions without rate limiting or CAPTCHA verification.

### 14. Authentication, Authorization & File Uploads
- Admin endpoints protected via shared token: `REVALIDATE_SECRET` passed via Bearer header or query parameter `?secret=`.
- File uploads: Processed in-memory in Next.js Route Handler, capped at 8 MB, validating extensions (`.pdf`, `.docx`) and magic bytes (PDF `%PDF`, DOCX `PK\x03\x04`). Files are converted to base64 for Microsoft Graph and forwarded as binary multipart streams to EnfyJobs.

