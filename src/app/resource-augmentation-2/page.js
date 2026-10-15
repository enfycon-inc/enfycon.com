import { redirect } from "next/navigation";

export const metadata = {
    title: "Resource Augmentation | Services | enfycon",
    robots: {
        index: false,
        follow: false,
    },
};

export default function ResourceAugmentationRedirect() {
    redirect("/services/resource-augmentation");
}
