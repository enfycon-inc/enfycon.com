import { OPEN_POSITIONS } from "@/data/careerData";
import { generateDynamicMetadata } from "@/libs/seo";
import JobDetailClient from "./JobDetailClient";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { generateJobSchema } from "@/data/schema";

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
    const schema = generateJobSchema(job);

    return (
        <>
            <SchemaMarkup schema={schema} />
            <JobDetailClient job={job} />
        </>
    );
}

