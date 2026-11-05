# 05 — Bot Management, Crawler Classification & Application Security Audit

## 1. Official Crawler Classification & Policy Matrix

A critical mistake in web architecture is treating all bots identically. Crawlers must be distinguished by their operational purpose:

| Crawler Identity | User-Agent Token | Operator | Primary Function | Business Value for Enfycon | Recommended Policy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Googlebot** | `Googlebot`, `Googlebot-Image` | Google | Traditional Search & Google for Jobs | **Critical** (Primary organic applicant source) | **Allow Zone 1**; Verify via Reverse DNS |
| **Bingbot** | `bingbot` | Microsoft | Bing Search & Copilot Answers | **High** (Drives Microsoft ecosystem & IndexNow) | **Allow Zone 1**; Verify via Reverse DNS |
| **OAI-SearchBot** | `OAI-SearchBot` | OpenAI | Live web search in ChatGPT Search | **High** (Surfaces jobs in ChatGPT web answers) | **Allow Zone 1** |
| **PerplexityBot** | `PerplexityBot` | Perplexity AI | Real-time answer generation | **High** (Extracts live answers & job openings) | **Allow Zone 1** |
| **Claude-SearchBot**| `Claude-SearchBot` | Anthropic | Live web grounding for Claude | **Medium-High** (Answers queries about Enfycon) | **Allow Zone 1** |
| **GPTBot** | `GPTBot` | OpenAI | Offline LLM model pre-training | **Low** (Does not produce direct search referrals) | **Allow with Rate Limits** or restrict |
| **ClaudeBot** | `ClaudeBot` | Anthropic | Offline LLM model pre-training | **Low** (Scrapes corpus for training data) | **Allow with Rate Limits** or restrict |
| **Ahrefs / Semrush**| `AhrefsBot`, `SemrushBot` | Commercial SEO | Commercial SEO audits | **Internal Only** (Consumes serverless execution) | **Strict Rate Limit** (Max 5 req/min) |
| **Scrapers & Harvesters**| `Bytespider`, `CCBot`, `Scrapy` | Aggregators / Unknown | Candidate scraping & email harvesting | **Harmful** (Scrapes candidate PII, floods APIs) | **Block at Edge / WAF** |

> [!IMPORTANT]
> **OAI-SearchBot vs. GPTBot Distinction**:
> `OAI-SearchBot` is OpenAI's dedicated search crawler used *only* when a user actively performs a search in ChatGPT. Blocking it removes Enfycon from ChatGPT Search results.
> `GPTBot` is OpenAI's training scraper used to build future foundation models. The two must be managed separately.

---

## 2. Three-Tier Security Zone Architecture

```mermaid
flowchart TD
    subgraph Zone1 ["Zone 1: Public Content (Open to Verified Crawlers)"]
        Z1_1["Homepage, About, Services, Products, Blogs"]
        Z1_2["Public Career Hub & Job Detail Pages"]
        Z1_3["/llms.txt, /sitemap.xml, /career/feed.xml"]
    end

    subgraph Zone2 ["Zone 2: Controlled Public Endpoints (Shielded & Rate-Limited)"]
        Z2_1["/api/career/apply (Application & Resume Submissions)"]
        Z2_2["/api/contact, /api/gcc-contact (Lead Forms)"]
        Z2_3["/api/chat, /api/analyze-resume (AI Computational Routes)"]
    end

    subgraph Zone3 ["Zone 3: Private Operations (Zero Anonymous Access)"]
        Z3_1["/api/admin/index-site (Site Indexer & Vector Sync)"]
        Z3_2["/api/admin/sync-knowledge (Corporate Knowledge Extractor)"]
        Z3_3["/api/revalidate (Cache Purge Webhook)"]
        Z3_4["Supabase Database Credentials & External ATS Secrets"]
    end
```

### Zone 1: Public Content
- Accessible by all legitimate search and AI discovery bots.
- Cached at the Edge with high TTL.

### Zone 2: Controlled Public Endpoints
- **Audit Findings**:
  - `/api/contact` and `/api/gcc-contact` validate Cloudflare Turnstile tokens.
  - **CRITICAL VULNERABILITY**: `/api/career/apply` accepts multipart form submissions with resume file uploads **WITHOUT Cloudflare Turnstile verification** and **WITHOUT rate limiting**!
  - Any bot can POST unlimited fake resumes, consuming server execution time, flooding the Microsoft 365 recruiter inbox, and injecting fake applicants into the EnfyJobs ATS pipeline.
- **Required Protection**:
  - Integrate Turnstile verification into `IndiaStaffingApplyModal.js` and `CeipalApplyModal.js`.
  - Enforce IP-based rate limiting on `/api/career/apply` (e.g. max 5 submissions per hour per IP).

### Zone 3: Private Operations & Secrets
- **Audit Findings**:
  - `/api/admin/index-site` and `/api/admin/sync-knowledge` require `REVALIDATE_SECRET`.
  - **Vulnerability**: Secret can be passed as a plaintext GET query parameter (`?secret=...`), which is recorded in browser history, proxy server logs, and Vercel execution logs.
  - **Required Fix**: Enforce strict `Authorization: Bearer <secret>` header only; disallow URL query secret transmission.
  - Confirm that `robots.txt` never discloses private endpoints.

---

## 3. Bot Verification Strategy (Anti-Spoofing)

Because any malicious bot can set its `User-Agent` to `"Googlebot/2.1"`, User-Agent filtering alone is insecure.

### Recommended Verification Pipeline:
1. **Edge Reverse DNS Check (FCrDNS)**:
   - For incoming requests claiming to be Googlebot or Bingbot:
     - Perform reverse DNS lookup on the client IP $\rightarrow$ must resolve to `*.googlebot.com` or `*.search.msn.com`.
     - Perform forward DNS lookup on that hostname $\rightarrow$ must resolve back to the originating IP.
2. **Vercel Edge Bot Protection**:
   - Enable Vercel Attack Challenge Mode / Managed Challenge for automated headless browsers (Puppeteer, Playwright, Selenium).

