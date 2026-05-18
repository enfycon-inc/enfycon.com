import { NextResponse } from "next/server";
import * as cheerio from "cheerio";

export async function POST(request) {
  try {
    const { url } = await request.json();

    if (!url || !url.startsWith("http")) {
      return NextResponse.json({ error: "Please provide a valid URL starting with http/https." }, { status: 400 });
    }

    let cleanText = "";
    let methodUsed = "none";

    // --- STRATEGY 1: Use Jina Reader (Handles JS Rendering + Anti-Scraping) ---
    // This is excellent for job boards like LinkedIn/Indeed
    try {
      const readerUrl = `https://r.jina.ai/${url}`;
      const readerResponse = await fetch(readerUrl, {
        headers: {
          "Accept": "text/plain",
          "X-No-Cache": "true",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        },
        next: { revalidate: 0 } // Don't cache
      });

      if (readerResponse.ok) {
        const content = await readerResponse.text();
        // If content looks like valid markdown/text and isn't just a "Please wait" page
        if (content && content.length > 300 && !content.includes("Cloudflare") && !content.includes("Access Denied")) {
          cleanText = content;
          methodUsed = "jina";
        }
      }
    } catch (e) {
      console.warn("Jina Reader failed, falling back to direct fetch:", e.message);
    }

    // --- STRATEGY 2: Fallback to direct fetch + Cheerio (For simple/blog sites) ---
    if (!cleanText) {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch the page. Status: ${response.status}`);
      }

      const html = await response.text();
      const $ = cheerio.load(html);

      // Remove noise
      $("script, style, noscript, iframe, svg, nav, footer, header").remove();

      const selectors = [
        "main",
        "article",
        ".job-description",
        "#job-description",
        ".description",
        ".show-more-less-html__markup",
        "[class*='jobDescription']",
        "[id*='jobDescription']",
        "body"
      ];

      for (const selector of selectors) {
        const text = $(selector).text().trim();
        if (text.length > 250) {
          cleanText = text;
          methodUsed = "cheerio";
          break;
        }
      }
    }

    // --- FINAL CLEANUP ---
    if (!cleanText || cleanText.length < 150) {
      throw new Error("This job site is highly protected or uses complex JavaScript. Please copy and paste the job description manually into the box below.");
    }

    // Remove excessive whitespace but keep some structure
    cleanText = cleanText
      .replace(/\s+/g, " ")
      .replace(/\n+/g, " ")
      .trim()
      .substring(0, 10000); // Allow more context for AI

    return NextResponse.json({
      text: cleanText,
      source: methodUsed
    });

  } catch (error) {
    console.error("Scraping error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to read the link. Please copy and paste the job description manually." },
      { status: 500 }
    );
  }
}
