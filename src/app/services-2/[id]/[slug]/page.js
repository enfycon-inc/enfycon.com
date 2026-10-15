import { redirect } from "next/navigation";

export default async function ServicesV2SubServiceRedirect({ params }) {
    const { id, slug } = await params;
    const cleanId = id?.replace(/\/$/, "").toLowerCase();
    const cleanSlug = slug?.replace(/\/$/, "").toLowerCase();
    const targetId = cleanId === "resource-augmentation-2" ? "resource-augmentation" : cleanId;
    redirect(`/services/${targetId || ""}/${cleanSlug || ""}`);
}
