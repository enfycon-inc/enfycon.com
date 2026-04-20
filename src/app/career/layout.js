import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
    title: "Careers at enfycon | Build the Future With Us",
    description: "Join the growing team at enfycon. We are looking for passionate professionals across US IT staffing, recruitment, AI, engineering, and design.",
    canonicalUrl: "https://www.enfycon.com/career",
});

export default function CareerLayout({ children }) {
    return children;
}
