import { redirect } from "next/navigation";

export default async function ServicesV2CategoryRedirect({ params }) {
    const { id } = await params;
    const cleanId = id?.replace(/\/$/, "").toLowerCase();
    const targetId = cleanId === "resource-augmentation-2" ? "resource-augmentation" : cleanId;
    redirect(`/services/${targetId || ""}`);
}
