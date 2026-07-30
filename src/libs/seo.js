export function constructMetadata({
    title = "Empowering Business with Technology | enfycon",
    description = "Empowering businesses with cutting-edge AI, robust cybersecurity, and Digital Engineering Solutions. Partner with enfycon for digital transformation.",
    image = "/images/og-image.jpg", // Make sure to add a default OG image to your public folder
    icons = "/favicon.ico",
    noIndex = false,
    canonicalUrl,
    keywords = [],
    verification = {},
} = {}) {
    return {
        title,
        description,
        verification,
        openGraph: {
            title,
            description,
            images: [
                {
                    url: image,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
            creator: "@enfycon",
        },
        icons,
        metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com"),
        robots: noIndex
            ? {
                index: false,
                follow: false,
            }
            : {
                index: true,
                follow: true,
            },
        ...(canonicalUrl && {
            alternates: {
                canonical: canonicalUrl,
            }
        }),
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
    "Hyderabad Tech Center"
];

function extractKeywords(text) {
    if (!text) return BASE_KEYWORDS;

    const stopWords = new Set([
        "and", "the", "in", "of", "to", "a", "is", "for", "on", "with", "as", "by", "at", "an", "be", "this", "that", "from", "or", "enfycon", "- goldfish",
        "empowering", "revolutionizing", "transforming", "enhancing", "streamlining", "modernizing", "delivering", "leveraging", "providing", "driving", "accelerating", "optimizing", "navigating", "focusing", "using", "helping", "building", "creating", "ensure", "offer"
    ]);

    // Remove special chars, split by space/punctuation, convert to lower case
    const words = text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(word => word.length > 3 && !stopWords.has(word));

    // Page-specific words FIRST, then Base Keywords. Limit to 20.
    // Ensure all base keywords are lowercase to match branding and avoid duplicates
    const lowerBaseKeywords = BASE_KEYWORDS.map(k => k.toLowerCase());
    const uniqueKeywords = Array.from(new Set([...words, ...lowerBaseKeywords]));
    const finalKeywords = uniqueKeywords.slice(0, 20);
    // console.log(`[SEO] Generated Keywords for "${text?.substring(0, 30)}...":`, finalKeywords);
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
    idParamName = "id"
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

    return constructMetadata({
        title: item.metaTitle || `${item[titleField]} | enfycon`,
        description: item.metaDescription || item[descField] || `${resourceName} details for ${item[titleField]}`,
        image: item[imageField] || item.img, // Fallback for inconsistent naming
        keywords: item.keywords && item.keywords.length > 0 ? item.keywords : extractKeywords(keywordsText),
        canonicalUrl: item.canonicalUrl,
    });
}
