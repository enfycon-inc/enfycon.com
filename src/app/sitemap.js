import { getAllBlogs, getSitemapPosts } from "@/libs/wpBlogs";
import { serviceCategories } from "@/data/servicesData";
import { productsData } from "@/data/productsData";
import { industriesData } from "@/data/industriesData";

export const revalidate = 3600;

export default async function sitemap() {
    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");

    // 1. Fetch All Blogs (Using optimized sitemap fetcher with fallback)
    let blogUrls = [];
    try {
        let blogPosts = await getSitemapPosts();

        // Fallback: If optimized fetch fails or returns nothing, try the general fetcher
        if (!blogPosts || blogPosts.length === 0) {
            console.warn("Sitemap: getSitemapPosts returned no results, trying fallback...");
            const fallbackPosts = await getAllBlogs(null, 500); // Fetch up to 500 recent blogs
            blogPosts = fallbackPosts.map(post => ({
                url: `${baseUrl}/blogs/${post.id}`,
                lastModified: new Date()
            }));
        }

        if (blogPosts && blogPosts.length > 0) {
            blogUrls = blogPosts.map((post) => ({
                url: post.url,
                lastModified: post.lastModified,
                changeFrequency: "weekly",
                priority: 0.7,
            }));
        }
    } catch (error) {
        console.error("Error fetching sitemap blogs:", error);
    }

    // 2. Map Dynamic Service Categories
    const serviceUrls = serviceCategories.map((category) => ({
        url: `${baseUrl}/services/${category.id}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    // 3. Map Dynamic Product Pages
    const productUrls = productsData.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    // 4. Map Dynamic Industry Pages
    const industryUrls = industriesData.map((industry) => ({
        url: `${baseUrl}/industries/${industry.id}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    // 5. Static Routes
    const staticRoutes = [
        "",
        "/about",
        "/blogs",
        "/industries",
        "/services",
        "/products",
        "/contact-us",
        "/career",
        "/csr",
        "/our-culture",
        "/philosophy",
        "/privacy-policy",
        "/cookie-policy",
        "/terms-and-conditions",
        "/team",
        "/global-capability-center",
        "/media-kit",
        "/candidate-awareness-notice",
        "/code-of-ethics",
        "/site-map",
        "/publications",
        "/tools",
        "/tools/resume-analyzer",
        "/tools/candidate-fit-score",
        "/tools/interview-simulator",
        "/tools/skill-gap-analyzer",
        "/tools/candidate-availability-predictor",
        "/tools/bench-resource-tracker",
        "/tools/hiring-risk-analyzer",
        "/tools/interview-questions-generator",
        "/tools/resume-vs-jd-match",
        "/tools/offer-acceptance-predictor",
        "/tools/passive-candidate-finder",
    ];

    const primarySitelinkRoutes = new Set([
        "/about",
        "/services",
        "/global-capability-center",
        "/career",
        "/our-culture",
        "/contact-us",
        "/team"
    ]);

    const staticRouteObjects = staticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : (primarySitelinkRoutes.has(route) ? "weekly" : "monthly"),
        priority: route === "" ? 1.0 : (primarySitelinkRoutes.has(route) ? 0.9 : 0.7),
    }));

    return [...staticRouteObjects, ...serviceUrls, ...productUrls, ...industryUrls, ...blogUrls];
}
