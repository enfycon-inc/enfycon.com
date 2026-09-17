export default function robots() {
    const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");

    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: [
                    "/api/",
                    "/_next/",
                    "/static/",
                    "/admin",
                    "/admin/",
                    "/password",
                    "/password/",
                    "/career/*/print",
                ],
            },
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}

