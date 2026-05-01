import { getAllBlogs, getSitemapPosts } from "@/libs/wpBlogs";
import { serviceCategories } from "@/data/servicesData";
import { productsData } from "@/data/productsData";
import { industriesData } from "@/data/industriesData";

export const revalidate = 3600;

export default async function sitemap() {
    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");

    // 1. Fetch All Blogs (Using optimized sitemap fetcher)
    let blogUrls = [];
    try {
        const blogPosts = await getSitemapPosts();
        blogUrls = blogPosts.map((post) => ({
            url: post.url,
            lastModified: post.lastModified,
            changeFrequency: "weekly",
            priority: 0.7,
        }));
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
        "/terms-and-conditions",
        "/team",
        "/global-capability-center",
        "/media-kit",
        "/candidate-awareness-notice",
        "/code-of-ethics",
        "/site-map",
        "/publications",
        "/our-culture/life-at-enfycon",
        "/tools",
        "/tools/resume-analyzer",
        "/tools/fit-score",
        "/tools/interview-simulator",
        "/tools/skill-gap",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : "monthly",
        priority: route === "" ? 1.0 : 0.8,
    }));

    return [...staticRoutes, ...serviceUrls, ...productUrls, ...industryUrls, ...blogUrls];
}
