import React from "react";
import { notFound } from "next/navigation";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CAREER_PAGE_SCHEMA } from "@/data/schema";
import { getNormalizedCareerJobs } from "@/libs/jobNormalizer";
import CareerPageClient from "@/components/sections/careers/CareerPageClient";
import { SHOW_CAREERS } from "@/config/siteConfig";

export const revalidate = 3600; // Hourly server cache revalidation

export const metadata = {
  title: "Global Technology Careers & Opportunities | enfycon",
  description: "Explore open enterprise technology, digital engineering, and IT consulting positions with enfycon in the US, India, and globally. Browse verified active requisitions.",
  alternates: {
    canonical: "https://www.enfycon.com/career",
  },
  openGraph: {
    title: "Global Technology Careers & Opportunities | enfycon",
    description: "Explore open enterprise technology, digital engineering, and IT consulting positions with enfycon.",
    url: "https://www.enfycon.com/career",
    siteName: "enfycon",
    type: "website",
  },
};

export default async function CareerPage() {
  if (!SHOW_CAREERS) {
    notFound();
  }

  const normalizedData = await getNormalizedCareerJobs();
  const jobs = normalizedData?.jobs || [];
  const locations = normalizedData?.locations || ["All Locations", "Remote"];

  const inCount = jobs.filter(
    (j) => j.division === "india" || j.location?.countryCode === "IN"
  ).length;
  const usCount = jobs.filter(
    (j) => j.division === "global" || j.location?.countryCode === "US"
  ).length;

  const counts = {
    all: jobs.length,
    india: inCount,
    global: usCount,
  };

  return (
    <>
      <SchemaMarkup schema={CAREER_PAGE_SCHEMA} />
      {/* Semantic server markup for search engine crawlers (Googlebot / Bingbot) before hydration */}
      <div style={{ display: "none" }} aria-hidden="true">
        <h2>Open Technology Requisitions at Enfycon</h2>
        <ul>
          {jobs.slice(0, 50).map((job, idx) => (
            <li key={job.cleanJobCode || job.sourceQualifiedId || job.id || idx}>
              <a href={`https://www.enfycon.com/career/${job.cleanJobCode}`}>
                {job.title} — {job.location?.rawLocationString || (job.remoteStatus === "remote" ? "Remote" : "Hybrid / Onsite")}
              </a>
              <p>{job.summary}</p>
            </li>
          ))}
        </ul>
      </div>
      <CareerPageClient
        initialJobs={jobs}
        initialLocations={locations}
        initialCounts={counts}
      />
    </>
  );
}
