import { getAllBlogs, getSitemapPosts } from "@/libs/wpBlogs";
import { serviceCategories } from "@/data/servicesData";
import { productsData } from "@/data/productsData";
import { industriesData } from "@/data/industriesData";
import { getNormalizedCareerJobs } from "@/libs/jobNormalizer";
import { SHOW_GCC_SOLUTIONS, SHOW_INDUSTRIES, SHOW_CAREERS, isProductVisible } from "@/config/siteConfig";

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

    // 3. Map Dynamic Product Pages — strictly active visible products
    const visibleProducts = productsData.filter(isProductVisible);
    const productUrls = visibleProducts.map((product) => ({
        url: `${baseUrl}/products/${product.id}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    }));

    // 4. Map Dynamic Industry Pages — only when industries feature is enabled
    const industryUrls = SHOW_INDUSTRIES
        ? industriesData.map((industry) => ({
            url: `${baseUrl}/industries/${industry.id}`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        }))
        : [];

    // 5. Dynamic Job Listing URLs — strictly active, verified requisitions
    let jobUrls = [];
    if (SHOW_CAREERS) {
        try {
            const jobsData = await getNormalizedCareerJobs();
            const jobs = Array.isArray(jobsData?.jobs) ? jobsData.jobs : [];
            const seenSlugs = new Set();

            jobUrls = jobs
                .filter(job => job && job.status === "active" && job.isEligibleForJobPosting && job.cleanJobCode)
                .filter(job => {
                    if (seenSlugs.has(job.cleanJobCode)) return false;
                    seenSlugs.add(job.cleanJobCode);
                    return true;
                })
                .map((job) => {
                    const entry = {
                        url: `${baseUrl}/career/${job.cleanJobCode}`,
                        changeFrequency: "weekly",
                        priority: 0.85,
                    };
                    // Only provide lastModified if verified timestamp exists; never invent Date.now()
                    const rawTimestamp = job.dateModified || job.datePosted;
                    if (rawTimestamp) {
                        const parsed = new Date(rawTimestamp);
                        if (!isNaN(parsed.getTime())) {
                            entry.lastModified = parsed;
                        }
                    }
                    return entry;
                });
            if (jobUrls.length > 0) {
                console.log(`[Sitemap] Added ${jobUrls.length} verified active job URLs.`);
            }
        } catch (error) {
            console.warn("[Sitemap] Could not fetch live job listings for sitemap:", error?.message || error);
        }
    }

    // 6. Static Routes — strictly active, publicly visible pages
    const rawStaticRoutes = [
        "",
        "/about",
        "/blogs",
        ...(SHOW_INDUSTRIES ? ["/industries"] : []),
        "/services",
        "/products",
        "/contact-us",
        ...(SHOW_CAREERS ? ["/career"] : []),
        "/csr",
        "/corporate-sustainability",
        "/our-culture",
        "/philosophy",
        "/privacy-policy",
        "/cookie-policy",
        "/terms-and-conditions",
        ...(SHOW_GCC_SOLUTIONS ? ["/global-capability-center"] : []),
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

    const sitelinkPriorities = {
        "/about": 0.95,
        "/services": 0.94,
        "/products": 0.92,
        ...(SHOW_CAREERS ? { "/career": 0.92 } : {}), // Career is a key conversion page — high priority
        "/blogs": 0.89,
        "/contact-us": 0.88,
        ...(SHOW_GCC_SOLUTIONS ? { "/global-capability-center": 0.93 } : {}),
        ...(SHOW_INDUSTRIES ? { "/industries": 0.91 } : {}),
    };

    const sitelinkFrequencies = {
        ...(SHOW_CAREERS ? { "/career": "daily" } : {}), // Jobs change daily — crawl frequently
        "": "daily",
        "/blogs": "weekly",
    };

    const staticRouteObjects = rawStaticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: sitelinkFrequencies[route] || (sitelinkPriorities[route] ? "weekly" : "monthly"),
        priority: route === "" ? 1.0 : (sitelinkPriorities[route] || 0.7),
    }));

    return [...staticRouteObjects, ...serviceUrls, ...productUrls, ...industryUrls, ...blogUrls, ...jobUrls];
}

