import { getNormalizedCareerJobs } from "@/libs/jobNormalizer";
import { SHOW_CAREERS } from "@/config/siteConfig";

export const revalidate = 3600; // Hourly revalidation

function escapeCdata(str) {
  if (!str) return "";
  // Split on ]]> to prevent premature CDATA block termination
  return String(str).replace(/\]\]>/g, "]]]]><![CDATA[>");
}

export async function GET() {
  if (!SHOW_CAREERS) {
    return new Response("Not Found", { status: 404 });
  }

  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");

  let jobs = [];
  try {
    const data = await getNormalizedCareerJobs();
    jobs = Array.isArray(data?.jobs) ? data.jobs : [];
  } catch (err) {
    console.warn("[RSS] Failed to fetch jobs for RSS feed:", err?.message || err);
  }

  // Active, eligible jobs only
  const activeJobs = jobs.filter(
    (j) => j && j.status === "active" && j.isEligibleForJobPosting && j.cleanJobCode && j.datePosted
  );

  const itemsXml = activeJobs
    .map((job) => {
      const canonicalUrl = `${baseUrl}/career/${job.cleanJobCode}`;
      const pubDate = new Date(job.datePosted + "T00:00:00Z").toUTCString();
      const locationStr = job.location?.rawLocationString || (job.remoteStatus === "remote" ? "Remote" : "Hybrid / Onsite");
      const category = job.division === "india" ? "India Domestic Staffing" : "Global Enterprise Staffing";

      return `    <item>
      <title><![CDATA[${escapeCdata(job.title)}]]></title>
      <link>${canonicalUrl}</link>
      <guid isPermaLink="true">${canonicalUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <category><![CDATA[${escapeCdata(category)}]]></category>
      <description><![CDATA[${escapeCdata(
        `${job.title} — Location: ${locationStr}. ${job.summary || "Explore responsibilities and requirements with Enfycon."}`
      )}]]></description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[Enfycon Careers — Enterprise Opportunities]]></title>
    <link>${baseUrl}/career</link>
    <description><![CDATA[Active enterprise technology and digital consulting career opportunities across the US and India with Enfycon.]]></description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/career/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}

