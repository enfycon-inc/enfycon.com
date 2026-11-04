import { NextResponse } from "next/server";
import * as cheerio from "cheerio";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { generateBatchEmbeddings } from "@/libs/gemini";
import sitemap from "@/app/sitemap";
import { syncCompanyKnowledge } from "@/libs/knowledgeExtractor";

export async function GET(request) {
    const authHeader = request.headers.get("authorization");
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;
    const { searchParams } = new URL(request.url);
    const querySecret = searchParams.get("secret");
    const providedSecret = bearerToken || querySecret;
    const force = searchParams.get("force") === "true";
    const expectedSecret = process.env.REVALIDATE_SECRET;

    if (!expectedSecret || providedSecret !== expectedSecret) {
        return NextResponse.json({ message: "Unauthorized. Valid Bearer token or secret required." }, { status: 401 });
    }

    // Use Service Role Key to bypass RLS for administrative indexing
    const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );

    try {
        // 0. Automatically sync company_knowledge database table first
        try {
            console.log("[Indexer] Auto-syncing company_knowledge table...");
            const knowledgeSyncResult = await syncCompanyKnowledge();
            console.log(`[Indexer] Synced ${knowledgeSyncResult.count} company knowledge items.`);
        } catch (syncErr) {
            console.warn("[Indexer] Knowledge sync warning:", syncErr.message);
        }

        // 1. Get all URLs from the dynamic sitemap
        const sitemapEntries = await sitemap();
        const results = [];

        for (const entry of sitemapEntries) {
            const url = entry.url;
            console.log(`[Indexer] Processing: ${url}`);

            try {
                // 2. Fetch and Scrape the page
                const response = await fetch(url);
                if (!response.ok) {
                    console.warn(`[Indexer] Skipping page (status ${response.status}): ${url}`);
                    results.push({ url, status: "skipped", reason: `HTTP status ${response.status}` });
                    continue;
                }
                const html = await response.text();
                const $ = cheerio.load(html);

                // Remove scripts, styles, and navigation to get clean text
                $("script, style, nav, footer, header, .chatbot-container, .cookie-consent").remove();
                
                // Target the main content area (adjust selector as needed)
                const mainContent = $("main").text() || $("body").text();
                const cleanText = mainContent.replace(/\s+/g, " ").trim();
                
                const contentHash = crypto.createHash("md5").update(cleanText).digest("hex");

                // 3. Check if we need to re-index (Incremental Indexing)
                if (!force) {
                    const { data: existing } = await supabaseAdmin
                        .from("site_indices")
                        .select("content_hash")
                        .eq("url", url)
                        .single();

                    if (existing && existing.content_hash === contentHash) {
                        results.push({ url, status: "skipped", reason: "content unchanged" });
                        continue;
                    }
                }

                // 4. Chunk the text (Simple chunking)
                const chunks = chunkText(cleanText, 1000, 200);

                // 5. Generate Embeddings for chunks
                // To save API quota, we'll process chunks in batches
                const embeddings = await generateBatchEmbeddings(chunks);

                // 6. Store in Supabase
                // First, remove old entries for this URL
                await supabaseAdmin.from("site_indices").delete().eq("url", url);

                const insertData = chunks.map((chunk, i) => ({
                    url,
                    content: chunk,
                    content_hash: contentHash,
                    embedding: embeddings[i],
                    metadata: { chunk_index: i, total_chunks: chunks.length }
                }));

                const { error: insertError } = await supabaseAdmin.from("site_indices").insert(insertData);
                if (insertError) throw insertError;

                results.push({ url, status: "indexed", chunks: chunks.length });

                // Rate limiting to stay within Gemini Free Tier (1s delay)
                await new Promise(r => setTimeout(r, 1000));

            } catch (err) {
                console.error(`[Indexer] Error indexing ${url}:`, err.message);
                results.push({ url, status: "error", error: err.message });
            }
        }

        return NextResponse.json({ message: "Indexing complete", results });

    } catch (error) {
        console.error("[Indexer] Global error:", error);
        return NextResponse.json({ message: "Indexing failed", error: error.message }, { status: 500 });
    }
}

// Helper: Split text into overlapping chunks
function chunkText(text, size, overlap) {
    const chunks = [];
    let i = 0;
    while (i < text.length) {
        chunks.push(text.slice(i, i + size));
        i += size - overlap;
    }
    return chunks;
}
