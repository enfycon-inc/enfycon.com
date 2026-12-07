import { notFound } from "next/navigation";
import { constructMetadata } from "@/libs/seo";
import { SHOW_CAREERS } from "@/config/siteConfig";

export async function generateMetadata({ params }) {
  return constructMetadata({
    title: "Job Specification Print View | enfycon",
    description: "Printable job specification sheet for an enfycon career opening.",
    noIndex: true,
  });
}

export default async function PrintJobPage({ params }) {
  if (!SHOW_CAREERS) {
    notFound();
  }

  const resolvedParams = await params;
  const id = resolvedParams?.id;
  const job = await getJobByIdOrCode(id);

  return <PrintClient job={job} />;
}
