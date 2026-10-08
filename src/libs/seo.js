export function constructMetadata({
    title = "Empowering Business with Technology | enfycon",
    description = "Empowering businesses with cutting-edge AI, robust cybersecurity, and Digital Engineering Solutions. Partner with enfycon for digital transformation.",
    image = "/images/og-image.jpg",
    icons = "/favicon.ico",
    noIndex = false,
    canonicalUrl,
    pathname,
    keywords = [],
    verification = {},
    ogType = "website",
    ogLocale = "en_US",
} = {}) {
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");
    const absoluteImage = image?.startsWith("http") ? image : `${siteUrl}${image}`;
    const effectiveCanonical = canonicalUrl || (pathname ? `${siteUrl}${pathname.startsWith("/") ? pathname : `/${pathname}`}` : siteUrl);

    return {
        title,
        description,
        verification,
        openGraph: {
            title,
            description,
            type: ogType,
            locale: ogLocale,
            siteName: "enfycon",
            images: [
                {
                    url: absoluteImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [absoluteImage],
            creator: "@enfycon",
            site: "@enfycon",
        },
        icons,
        metadataBase: new URL(siteUrl),
        robots: noIndex
            ? {
                index: false,
                follow: false,
                googleBot: { index: false, follow: false },
            }
            : {
                index: true,
                follow: true,
                googleBot: {
                    index: true,
                    follow: true,
                    "max-snippet": -1,
                    "max-image-preview": "large",
                    "max-video-preview": -1,
                },
            },
        alternates: {
            canonical: effectiveCanonical,
            languages: {
                "en-US": effectiveCanonical,
                "en": effectiveCanonical,
                "x-default": effectiveCanonical,
            },
        },
        keywords: keywords.length > 0 ? keywords : extractKeywords(`${title} ${description}`),
    };
}

const BASE_KEYWORDS = [
    "enfycon",
    "enfycon Inc",
    "enfycon India",
    "Digital Engineering",
    "Enterprise AI Solutions",
    "Cybersecurity",
    "Global Capability Centers",
    "Flower Mound TX Software Company",
    "Visakhapatnam IT Park Rushikonda",
    "Bhubaneswar Tech Hub",
    "Hyderabad Tech Center",
    "US IT Staffing",
    "IT Staffing Agency",
    "Contract IT Jobs",
    "Technology Consulting",
];

function extractKeywords(text) {
    if (!text) return BASE_KEYWORDS;

    const stopWords = new Set([
        "and", "the", "in", "of", "to", "a", "is", "for", "on", "with", "as", "by", "at", "an", "be", "this", "that", "from", "or", "enfycon",
        "empowering", "revolutionizing", "transforming", "enhancing", "streamlining", "modernizing", "delivering", "leveraging", "providing", "driving", "accelerating", "optimizing", "navigating", "focusing", "using", "helping", "building", "creating", "ensure", "offer"
    ]);

    // Remove special chars, split by space/punctuation, convert to lower case
    const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.has(word));

    // Page-specific words FIRST, then Base Keywords. Limit to 20.
    const lowerBaseKeywords = BASE_KEYWORDS.map(k => k.toLowerCase());
    const uniqueKeywords = Array.from(new Set([...words, ...lowerBaseKeywords]));
    const finalKeywords = uniqueKeywords.slice(0, 20);
    return finalKeywords;
}

export async function generateDynamicMetadata({
    params,
    items,
    resourceName = "Item",
    idParser = (id) => id,
    titleField = "title",
    descField = "desc",
    imageField = "image",
    keywordContext = "",
    idParamName = "id",
    canonicalUrl,
    basePath,
}) {
    const resolvedParams = await params;
    const id = resolvedParams[idParamName];
    const parsedId = idParser(id);
    const item = items?.find(({ id: itemId }) => itemId === parsedId);

    if (!item) {
        return constructMetadata({
            title: `${resourceName} Not Found - enfycon`,
            description: `The requested ${resourceName.toLowerCase()} could not be found.`,
            noIndex: true,
        });
    }

    // Use provided context or fall back to title + desc
    let keywordsText = "";
    if (typeof keywordContext === "function") {
        keywordsText = keywordContext(item);
    } else if (keywordContext) {
        keywordsText = keywordContext;
    } else {
        keywordsText = `${item[titleField]} ${item[descField]}`;
    }

    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");
    const effectiveCanonicalUrl = canonicalUrl || item.canonicalUrl || (basePath ? `${siteUrl}${basePath}/${parsedId}` : undefined);

    return constructMetadata({
        title: item.metaTitle || `${item[titleField]} | enfycon`,
        description: item.metaDescription || item[descField] || `${resourceName} details for ${item[titleField]}`,
        image: item[imageField] || item.img,
        keywords: item.keywords && item.keywords.length > 0 ? item.keywords : extractKeywords(keywordsText),
        canonicalUrl: effectiveCanonicalUrl,
    });
}
