import { serviceCategories } from "@/data/servicesData";

/**
 * V2 Service Categories Architecture:
 * 1. Custom Professional AI Services (3 services)
 * 2. Digital Engineering (strictly 2 branches: Product Engineering & Core Engineering)
 * 3. Resource Augmentation (PROMOTED to Main Branch with dedicated workforce sectors)
 * 4. Data & Analytics (3 services)
 * 5. Cybersecurity Services (4 services)
 * 6. Digital Marketing Services (4 services)
 */

export const serviceCategoriesV2 = [
    // 1. Custom AI Services
    serviceCategories.find(c => c.id === "ai-allied-services") || {
        id: "ai-allied-services",
        title: "Custom Professional AI Services",
        desc: "Transform your business with cutting-edge AI solutions, autonomous agents, and AI-first platforms.",
        services: []
    },

    // 2. Digital Engineering (STRICTLY 2 BRANCHES: Product Engineering & Core Engineering)
    (() => {
        const originalDE = serviceCategories.find(c => c.id === "digital-engineering");
        if (!originalDE) return null;
        return {
            ...originalDE,
            services: originalDE.services.filter(s => s.id !== "resource-augmentation")
        };
    })(),

    // 3. Resource Augmentation (PROMOTED TO MAIN TOP-LEVEL BRANCH)
    {
        id: "resource-augmentation-2",
        aliasId: "resource-augmentation",
        name: "Resource Augmentation",
        title: "Global Resource Augmentation & Workforce Solutions",
        metaTitle: "Global Resource Augmentation & Workforce Solutions | enfycon",
        metaDescription: "The Right People. At the Right Time. Anywhere. Scale your organization with specialized global talent across technology, professional functions, healthcare, manufacturing, logistics, and operations.",
        desc: "The Right People. At the Right Time. Anywhere. We connect ambitious enterprises with specialized technology, professional, healthcare, engineering, manufacturing, and operational talent across global markets.",
        img: "/images/service/custom-ai-services-banner.png",
        img4: "/images/service/custom-ai-services-banner.png",
        services: [
            {
                id: "global-tech",
                title: "Global Tech Augmentation",
                catchyTitle: "Your Technology Team, Without the Talent Bottleneck",
                desc: "Build and scale technology teams with access to specialized global professionals across software, cloud, AI, data, and cybersecurity.",
                img4: "/images/service/global-tech-hero.jpg",
                href: "/services/resource-augmentation/global-tech",
                tags: ["Software Engineering", "Cloud & DevOps", "AI & Data", "Cybersecurity"]
            },
            {
                id: "global-non-tech",
                title: "Global Non-Tech Augmentation",
                catchyTitle: "Because Business Runs on More Than Technology",
                desc: "Access global professional and operational talent across finance, HR, business operations, administration, and customer service.",
                img4: "/images/service/global-non-tech-hero.jpg",
                href: "/services/resource-augmentation/global-non-tech",
                tags: ["Finance & Accounting", "HR & Talent", "Operations", "Sales & BD"]
            },
            {
                id: "uae-workforce",
                title: "UAE Workforce Solutions",
                catchyTitle: "Global Talent. UAE-Ready.",
                desc: "Build high-performing teams in the UAE and Middle East with access to technology, professional, healthcare, engineering, and logistics talent.",
                img4: "/images/service/uae-workforce-hero.jpg",
                href: "/services/resource-augmentation/uae-workforce",
                tags: ["Technology", "Professional", "Healthcare", "Industrial"]
            }
        ]
    },

    // 4. Data & Analytics
    serviceCategories.find(c => c.id === "data-analytics"),

    // 5. Cybersecurity Services
    serviceCategories.find(c => c.id === "cybersecurity-services"),

    // 6. Digital Marketing Services
    serviceCategories.find(c => c.id === "digital-marketing"),
].filter(Boolean);

export default serviceCategoriesV2;
