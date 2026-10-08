import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
    title: "Global Technology Careers & IT Opportunities | enfycon",
    description: "Explore tech careers, contract roles, and direct openings in AI, cloud, data, cybersecurity, and engineering at enfycon across the US and India.",
    canonicalUrl: "https://www.enfycon.com/career",
    ogType: "website",
    ogLocale: "en_US",
    keywords: [
        "technology careers",
        "engineering jobs",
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
        "technology recruitment",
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
