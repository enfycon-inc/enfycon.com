// Global site configuration
export const siteConfig = {
    // Contact Information
    phone: {
        display: "+1 201.201.7078",
        link: "+12012017078", // Format for tel: links (no dots/dashes)
    },

    // Company Information
    company: {
        name: "enfycon Inc",
        tagline: "AI-Driven Digital Transformation",
    },

    // Social Media & Contact
    email: "office@enfycon.com",
    socialLinks: {
        linkedin: "https://www.linkedin.com/company/enfycon-inc/",
        instagram: "https://www.instagram.com/enfycon.inc",
        twitter: "https://x.com/EnfyconInc",
        facebook: "https://www.facebook.com/", // Placeholder
        youtube: "https://www.youtube.com/" // Placeholder
    },

    // Operating Regions
    regions: ["USA", "India"],

    // API Configuration
    blogApiUrl: (process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://wp.enfycon.com").replace(/\/$/, ""),

    // Feature Toggles (Set to true to restore visibility across the site)
    features: {
        showIndustries: false,
        showGccSolutions: false,
        showAllProducts: false, // Set to true to restore all 9 products across the site
        showCareers: false, // Set to true to restore career page and navigation visibility
    },
};

export const SHOW_INDUSTRIES = siteConfig.features.showIndustries;
export const SHOW_GCC_SOLUTIONS = siteConfig.features.showGccSolutions;
export const SHOW_ALL_PRODUCTS = siteConfig.features.showAllProducts;
export const SHOW_CAREERS = siteConfig.features.showCareers;

// Active products to keep visible when showAllProducts is false
export const ACTIVE_PRODUCT_NAMES = ["enfysync", "tenderlinked"];

export const isProductVisible = (product) => {
    if (SHOW_ALL_PRODUCTS) return true;
    if (!product) return false;
    const key = (
        (typeof product === "string" ? product : "") ||
        product.name ||
        product.title ||
        product.label ||
        product.id ||
        product.link ||
        ""
    ).toLowerCase();
    return ACTIVE_PRODUCT_NAMES.some((active) => key.includes(active));
};

export default siteConfig;
