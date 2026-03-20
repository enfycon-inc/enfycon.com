import { OPEN_POSITIONS } from "@/data/careerData";
import { generateDynamicMetadata } from "@/libs/seo";
import JobDetailClient from "./JobDetailClient";

export async function generateMetadata({ params }) {
    return generateDynamicMetadata({
        params,
        items: OPEN_POSITIONS,
        resourceName: "Job",
        idParamName: "id"
    });
}

export default async function JobDetailPage({ params }) {
    const { id } = await params;
    const job = OPEN_POSITIONS.find(j => j.id === id);

    return <JobDetailClient job={job} />;
}
