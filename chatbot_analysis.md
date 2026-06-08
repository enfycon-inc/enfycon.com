# Chatbot Database & RAG Configuration Analysis

This report analyzes the state of your chatbot database tables based on the screenshots provided and explains how the system handles company details, identifying critical issues and providing solutions.

---

## 1. How the Chatbot Handles Company Questions

When a user asks a question (e.g., about company details, CEO, services, etc.), the system processes it in the following order:

```mermaid
graph TD
    A[User Asks Question] --> B(Check In-Memory Cache)
    B -- Miss --> C(Check Local JSON FAQ Rules)
    C -- Miss --> D(Check Supabase qa_cache Table)
    D -- Miss --> E(Generate Query Embedding using Gemini)
    E --> F(Vector Search on site_indices)
    F -- Chunks Found --> G(Inject Chunks into Prompt)
    F -- No Chunks Found --> H(Fallback: Fetch all rows from company_knowledge)
    G --> I(Generate Answer using AI Model)
    H --> I
    I --> J(Save Answer to qa_cache & Stream to User)
```

### The Key Issue with this Setup
1. **AI vs. Context**: The AI model (Gemini or Groq) **generates** the conversational response, but it is strictly grounded in the **company knowledge context** injected into the system prompt.
2. **Ignored Core Knowledge**: Because `company_knowledge` is only used as a *fallback* when vector search returns 0 results, any match in `site_indices` (even if irrelevant or partial) will prevent the chatbot from reading the structured data in `company_knowledge` (like CEO, founding year, HQ address).

---

## 2. Identified Issues & Solutions

### Issue A: Cached Error Responses in `public.qa_cache` (Image 1)
*   **The Problem**: Rows 14 and 15 in the `qa_cache` table contain raw error messages: `ERROR [gemini-2.0-flash]: [GoogleGenerativeAI Error]: ...`. Because the system checks this cache first to save API quota, anyone asking similar questions (like *"tell me about your services"*) will instantly receive the cached error string without calling the AI.
*   **The Cause**: Historical API failures during development were mistakenly saved to the database.
*   **The Solution**:
    1.  **Database Action**: Delete the error rows from the `qa_cache` table in the Supabase Table Editor.
    2.  **Code Action**: Modify `saveToQACache` to check if the answer starts with `"ERROR"` or contains error indicators, and skip saving if it does.

### Issue B: Crawled 404 Pages in `public.site_indices` (Image 5)
*   **The Problem**: Row 524 (`https://www.enfycon.com/our-culture/life`) has content indexed as `"Error 404 Error 404 Home Error 404..."`. If a user asks about culture, the vector search will return this "404 Error" text, and the AI will hallucinate or output error messages.
*   **The Cause**: The indexing pipeline script [index-site/route.js](file:///C:/Users/hp/Projects/enfycon.com/src/app/api/admin/index-site/route.js#L37-L46) fetches pages but does not check if the response status is 200 (`response.ok`). It indexes whatever HTML is returned, including Next.js error pages.
*   **The Solution**:
    1.  **Database Action**: Delete row 524 (and any other 404 entries) from the `site_indices` table.
    2.  **Code Action**: Update the crawler to check `if (!response.ok)` and skip indexing non-200 pages.

### Issue C: `company_knowledge` Ignored in Vector Search (Image 2)
*   **The Problem**: High-quality structured company data is ignored if the crawler has indexed sitemap pages.
*   **The Solution**: Combine the RAG context. We should query/load the core facts from the `company_knowledge` table and append them to the system prompt along with vector search chunks so the AI always has both.

---

## 3. Recommended Code Updates

### Fix for Crawler (`src/app/api/admin/index-site/route.js`)
Update the fetch step to ignore non-200 pages:
```javascript
// 2. Fetch and Scrape the page
const response = await fetch(url);
if (!response.ok) {
    console.warn(`[Indexer] Skipping page (status ${response.status}): ${url}`);
    results.push({ url, status: "skipped", reason: `HTTP status ${response.status}` });
    continue;
}
const html = await response.text();
```

### Fix for Cache Saver (`src/app/api/chat/route.js`)
Prevent error responses from being cached:
```javascript
function saveToQACache(question, answer) {
  if (!answer || answer.startsWith("ERROR") || answer.toLowerCase().includes("generativeai error")) {
    console.warn("[QA Cache] Skipped saving error response to cache");
    return;
  }
  supabase.from("qa_cache").insert([{ question, answer }])
    .then(({ error }) => { if (error) console.error("QA cache save error:", error.message); });
}
```

---

## 4. Supabase Security Advisor Warnings & Fixes

Your Supabase dashboard indicates **8 warnings** related to **RLS Policy Always True** and **Extension in Public**. Here is what they mean and how to secure them.

### Issue A: `Extension in Public` for `public.vector`
*   **What it means**: The `pgvector` database extension (used for storing page search embeddings) is installed inside the `public` schema. Supabase warns about this because it prefers database extensions to be isolated in an `extensions` schema to keep the public schema clean.
*   **Impact**: **Low/None**. This is a design/cleanliness warning and does not expose your data or affect app performance. You can safely ignore it.

### Issue B: `RLS Policy Always True` (Critical Security Risk)
*   **What it means**: You have Row Level Security (RLS) enabled on your tables, but the policies are set to **"Always True"** (i.e., `USING (true)` or `WITH CHECK (true)`).
*   **The Risk**:
    *   **`chat_leads` (High Risk)**: Allows anyone with your public Anon Key to **download, modify, or delete** the names, emails, and phone numbers of all leads submitted through the site.
    *   **`chat_messages` & `chat_sessions` (Medium-High Risk)**: Allows anyone to download the entire chat history and session logs of all website visitors.
    *   **`qa_cache` (Low-Medium Risk)**: Allows public inserts/updates to your QA cache, which could lead to database spam.

---

### Step-by-Step Security Fixes in Supabase

Go to **Supabase Dashboard** -> **Database** -> **Policies**, and apply these adjustments:

#### 1. Secure the `chat_leads` Table
*   **Target**: Prevent public users from reading or deleting lead information, while still allowing them to submit forms.
*   **Action**:
    *   **Keep / Create** an **INSERT** policy: Set allowed roles to `anon` and check expression to `true` (so anyone can submit the lead form).
    *   **Delete / Disable** any **SELECT**, **UPDATE**, and **DELETE** policies for `anon` / public roles.

#### 2. Secure the `chat_messages` & `chat_sessions` Tables
*   **Target**: Prevent visitors from downloading other people's chats.
*   **Action**:
    *   **Keep / Create** an **INSERT** policy: Allowed roles `anon`, check expression `true` (so users can send messages).
    *   **Delete** any **UPDATE** or **DELETE** policies (visitors should never modify or delete history).
    *   **Restricted SELECT**: If you retrieve chat history in the frontend using a session ID, change the **SELECT** policy from `true` to check the session ID. 
        *   Example Policy: `USING (session_id = session_id)` (or matching the column UUID). This ensures a client can only fetch rows that match their active session.

#### 3. Secure the `qa_cache` Table
*   **Target**: Allow anyone to read cached answers, but restrict inserts to the backend server.
*   **Action**:
    *   **SELECT**: Keep policy as `USING (true)` (so the public can fetch fast answers).
    *   **INSERT / UPDATE**: Remove the public `anon` policy. Only allow writes if using the server's admin client (`SUPABASE_SERVICE_ROLE_KEY`).

