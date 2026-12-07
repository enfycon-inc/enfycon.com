import React, { cache } from "react";
import { notFound } from "next/navigation";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { getJobByIdOrCode } from "@/libs/ceipalV2Client";
import { constructMetadata } from "@/libs/seo";
import { generateJobSchema } from "@/data/schema";
import { SHOW_CAREERS } from "@/config/siteConfig";
import JobDetailClient from "./JobDetailClient";

// React.cache memoizes job lookup per HTTP request lifecycle, deduplicating between generateMetadata and JobDetailPage
const getCachedJob = cache(async (id) => {
  return await getJobByIdOrCode(id);
});

export async function generateMetadata({ params }) {
  if (!SHOW_CAREERS) {
    return constructMetadata({
      title: "Page Not Found | enfycon",
      description: "The requested page could not be found.",
      noIndex: true,
    });
  }

  const resolvedParams = await params;
  const id = resolvedParams?.id;
  const job = await getCachedJob(id);

  if (!job) {
    return constructMetadata({
      title: "Job Not Found | Careers at enfycon",
      description: "The requested career opportunity could not be found or has been closed. Explore open enterprise technology and consulting roles.",
      canonicalUrl: "https://www.enfycon.com/career",
      noIndex: true,
    });
  }

  const cleanCode = job.cleanJobCode || (job.jobCode || "").replace(/\s+/g, "") || job.id;
  const canonicalUrl = `https://www.enfycon.com/career/${cleanCode}`;

  // Build keyword list from job data — skills, title words, location, type
  const jobKeywords = [
    job.title,
    ...(Array.isArray(job.skills) ? job.skills.slice(0, 8) : []),
    job.jobType,
    job.location,
    "technology careers",
    "contract job",
    "enfycon careers",
    `${job.title} job`,
    `${job.title} contract`,
  ].filter(Boolean);

  // Strip HTML for a clean meta description
  const rawDesc = (job.rawDescription || job.summary || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 155);

  const description = rawDesc ||
    `Apply for ${job.title} at enfycon. Location: ${job.location}. Type: ${job.jobType}. Submit your profile directly to enfycon HR.`;

  return constructMetadata({
    title: `${job.title} | enfycon Careers`,
    description,
    canonicalUrl,
    ogType: "website",
    ogLocale: "en_US",
    keywords: jobKeywords,
  });
}

export default async function JobDetailPage({ params }) {
  if (!SHOW_CAREERS) {
    notFound();
  }

  const resolvedParams = await params;
  const id = resolvedParams?.id;
  const job = await getCachedJob(id);

  if (!job) {
    notFound(); // Emits official HTTP 404 status code, completely eliminating Soft 404 penalties
  }

  // Generate full JSON-LD (strict validation in schema.js suppresses JobPosting if closed/expired)
  const jobSchema = generateJobSchema(job);

  return (
    <div>
      {/* Inject JSON-LD structured data into <head> via Next.js script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobSchema) }}
      />
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeaderSpace />
          <main>
            <JobDetailClient job={job} />
          </main>
          <Footer2 />
        </div>
      </div>
      <BackToTop />
      <ClientWrapper />
    </div>
  );
}

