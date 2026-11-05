# 02 — Comprehensive Website SEO Audit (Corporate & Career)

## PART A: Corporate Website Audit

### 1. Title Tags, Meta Descriptions & Headings Structure
- **Global Metadata Helper** ([`src/libs/seo.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/libs/seo.js)):
  - Centralized `constructMetadata` generates standardized titles, descriptions, Open Graph, Twitter Cards, and canonical tags.
  - **Issue Identified**: Several static pages (e.g. `src/app/page.js`, `/about/page.js`) define lightweight inline metadata objects without invoking `constructMetadata`, resulting in missing Open Graph tags or inconsistent canonical alternates.
- **Heading Hierarchy (H1, H2, H3)**:
  - Homepage: Primary H1 is rendered inside `Hero2.js` ("Empowering Global Enterprises with Next-Gen AI & Digital Transformation").
  - Service detail pages: Properly use page title as H1 and sub-capabilities as H2.
  - **Risk**: Several components nest decorative sub-headings inside `<h5>` or `<h4>` before an `<h2>` appears, causing minor document outline skips.

### 2. Canonical URLs & Alternates
- Generated via `metadataBase: new URL(https://www.enfycon.com)`.
- Alternates include `en-US`, `en`, and `x-default`.
- **Finding**: URL trailing slashes are consistently stripped (`.replace(/\/$/, "")`), preventing self-referential trailing-slash duplicate loops.

### 3. Structured Data / Schema Architecture
- Unified schema generator in [`src/data/schema.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/data/schema.js):
  - Emits `@graph` structure with `Organization`, `WebSite`, `SiteNavigationElement`, `FAQPage`, and `Service`.
  - **Strength**: Includes verified corporate addresses in Flower Mound (US), Bhubaneswar (IN), Visakhapatnam (IN), and Hyderabad (IN).
  - **Weakness**: `dateModified` is hardcoded as `"2026-03-19"` in `HOMEPAGE_SCHEMA` instead of dynamic Git or build timestamps.

### 4. Technical Indexability & Thin Content Risk
- Pages analyzed: `/`, `/about`, `/services`, `/products`, `/industries`, `/csr`, `/corporate-sustainability`, `/our-culture`, `/philosophy`.
- **Low-Value / Thin Content Audit**:
  - `/philosophy` and `/our-culture` contain narrative marketing copy with high design flair but low informational density for technical search queries.
  - **Recommendation**: Avoid creating hundreds of programmatic doorway pages. Instead, enrich the 6 core service pages (`/services/digital-engineering`, `/services/ai-services`, etc.) with real technical architecture diagrams, tech stacks used, and real-world case scenarios.

---

## PART B: Career Platform SEO Audit

### 1. The Critical Crawlability Bottleneck on `/career`
- **Root Cause**: [`src/app/career/page.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/career/page.js) is marked with `"use client"`.
- **How Crawlers Experience It**:
  1. A search engine bot (Googlebot, Bingbot, PerplexityBot, or candidate aggregators) requests `GET https://www.enfycon.com/career`.
  2. The initial server-rendered HTML contains **zero job titles, zero job descriptions, and zero job links**.
  3. Job cards are only mounted *after* React hydrates and issues a client-side `fetch("/api/career/jobs?all=true")`.
  4. Non-JavaScript crawlers (Bingbot under low budget, Perplexity, GPTBot, and RSS readers) index `/career` as a completely empty page.
- **Impact**: Major loss of keyword rankings for "technology careers", "SAP contract jobs", and regional hiring phrases.

### 2. Individual Job Detail Pages (`/career/[id]`)
- **Server Component**: [`src/app/career/[id]/page.js`](file:///c:/Users/Sambit%20Mohapatra/Projects/enfycon.com/src/app/career/[id]/page.js) is an async Server Component.
- **SSR Metadata**: Emits complete `<title>`, `<meta name="description">`, Open Graph, and `<script type="application/ld+json">`.
- **The "Soft 404" Flaw**:
  - When an expired or invalid job ID is requested (e.g. `/career/closed-job-999`):
  - The server renders: `<div className="...">Requisition Not Found</div>`.
  - **HTTP Status Code Returned**: `200 OK` (Success).
  - **SEO Penalty**: Google flags this as a **Soft 404 error** in Google Search Console, which degrades crawl reputation across the entire domain.
  - **Required Fix**: Must invoke Next.js `notFound()` from `next/navigation` to return a true `404 Not Found` or `410 Gone`.

### 3. Canonical Job URLs & Slug Duplication
- **Current Slug Mappings**:
  - A single job can be reached by:
    - Clean job code: `/career/ENFY-IND-261026-016`
    - Raw ID: `/career/branch-sales-manager-enfy-ind-261026-016-53e730ba...`
    - ATS code: `/career/IND-116`
- **Status**: The server component currently resolves canonicals to `https://www.enfycon.com/career/${cleanCode}`.
- **Finding**: While canonical is present, search bots discovering the long ID or legacy slug will waste crawl budget unless permanent 301 redirects enforce the single clean canonical URL.

### 4. Job Category & Location Indexability
- Currently, location filters (Bengaluru, Hyderabad, Pune, Remote) and track filters (India Domestic, US Global) operate strictly in client-side state without indexable URL parameters or dedicated landing pages.
- Search users searching for *"IT staffing roles in Hyderabad"* cannot land on a pre-filtered server-rendered page.

