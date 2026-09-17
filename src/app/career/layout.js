import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
    title: "IT Staffing & Career Opportunities | enfycon Talent Portal",
    description: "Explore live US IT staffing jobs, contract roles, and full-time opportunities at enfycon. Apply directly to positions in AI, cloud, data, cybersecurity, DevOps, and digital engineering — no middlemen, no redirects.",
    canonicalUrl: "https://www.enfycon.com/career",
    ogType: "website",
    ogLocale: "en_US",
    keywords: [
        "IT staffing jobs",
        "US IT staffing",
        "contract IT jobs",
        "technology jobs USA",
        "software engineer jobs",
        "cloud engineer jobs",
        "DevOps engineer jobs",
        "data engineer jobs",
        "cybersecurity jobs",
        "AI jobs",
        "machine learning jobs",
        "remote technology jobs",
        "contract to hire IT",
        "enfycon careers",
        "enfycon jobs",
        "talent portal",
        "US IT recruitment",
        "tech staffing agency",
        "Flower Mound Texas tech jobs",
        "C2C contract jobs USA",
    ],
    // US geo-targeting signals for Google/Bing
    other: {
        "geo.region": "US",
        "geo.placename": "United States",
        "geo.position": "33.014;-97.066",   // Flower Mound, TX coordinates
        "ICBM": "33.014, -97.066",
    },
});

export default function CareerLayout({ children }) {
    return children;
}
