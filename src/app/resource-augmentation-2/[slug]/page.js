import { redirect } from "next/navigation";

export async function generateStaticParams() {
    return [
        { slug: "global-tech" },
        { slug: "global-non-tech" },
        { slug: "uae-workforce" }
    ];
}

export default async function LegacyResourceAugmentationSubBranchRedirect({ params }) {
    const { slug } = await params;
    redirect(`/services/resource-augmentation/${slug || "global-tech"}`);
}
