import siteConfig from "@/config/siteConfig";
import GET_POSTS_QUERY, { GET_LATEST_POST_QUERY, SITEMAP_QUERY } from "@/libs/blogQueries";
import { parseMarkdownTablesInHtml } from "@/utils/markdownTableParser";

const API_URL = `${siteConfig.blogApiUrl}/graphql`;
const WORDPRESS_SITE_URL = siteConfig.blogApiUrl.replace(/\/$/, "");
const PUBLIC_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enfycon.com").replace(/\/$/, "");
const WORDPRESS_ASSET_PREFIXES = ["/wp-content/", "/wp-includes/", "/wp-json/", "/graphql"];
const WORDPRESS_HOSTNAME = new URL(WORDPRESS_SITE_URL).hostname;

async function fetchAPI(query, { variables, revalidate = 60, next = {}, suppressLog = false } = {}) {
  const headers = { 
    "Content-Type": "application/json"
  };
  if (typeof window === "undefined") {
    headers["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
  }
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 seconds timeout

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        query,
        variables,
      }),
      next: { revalidate, ...next },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      if (!suppressLog) {
        console.error(`API Error: ${res.status} ${res.statusText}`);
      }
      throw new Error(`Failed to fetch API: ${res.status}`);
    }

    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await res.text();
      if (!suppressLog) {
        console.error(`API Error: Received non-JSON response from ${API_URL}`);
      }
      throw new Error(`API returned non-JSON response`);
    }

    const json = await res.json();
    if (json.errors) {
      if (!suppressLog) {
        console.error("GraphQL Errors:", json.errors);
      }
      const errorMsg = json.errors.map((e) => e.message).join(", ");
      throw new Error(`Failed to fetch API: ${errorMsg}`);
    }
    return json.data;
  } catch (error) {
    clearTimeout(timeoutId);
    if (!suppressLog) {
      console.error("Fetch API Internal Error:", error);
    }
    throw error;
  }
}

function getDefaultSeoData() {
  return {
    canonical: null,
    title: null,
    metaDesc: null,
    metaRobotsNoindex: false,
    metaRobotsNofollow: false,
    opengraphTitle: null,
    opengraphDescription: null,
    opengraphUrl: null,
    opengraphSiteName: null,
    opengraphPublishedTime: null,
    opengraphModifiedTime: null,
    opengraphImage: null,
    twitterTitle: null,
    twitterDescription: null,
    twitterImage: null,
    schemaRaw: null,
  };
}

function hasYoastRobotsDirective(value, directive) {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value === 1;

  if (Array.isArray(value)) {
    return value.some((entry) => hasYoastRobotsDirective(entry, directive));
  }

  if (typeof value !== "string") return false;

  const normalizedValue = value.trim().toLowerCase();

  if (!normalizedValue) return false;
  if (["true", "1", "yes"].includes(normalizedValue)) return true;
  if (["false", "0", "no"].includes(normalizedValue)) return false;

  return normalizedValue
    .split(/[,\s]+/)
    .filter(Boolean)
    .includes(directive);
}

function buildPublicBlogUrl(slug) {
  return `${PUBLIC_SITE_URL}/blogs/${slug}`;
}

function buildPublicAuthorUrl(authorSlug) {
  return `${PUBLIC_SITE_URL}/blogs?author=${encodeURIComponent(authorSlug)}`;
}

function buildPublicSearchUrlTemplate() {
  return `${PUBLIC_SITE_URL}/blogs?search={search_term_string}`;
}

function isWordPressAssetUrl(parsedUrl) {
  return WORDPRESS_ASSET_PREFIXES.some((prefix) => parsedUrl.pathname.startsWith(prefix));
}

function normalizeWordPressContentUrl(url) {
  if (typeof url !== "string") return url;

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.origin !== WORDPRESS_SITE_URL || isWordPressAssetUrl(parsedUrl)) {
      return url;
    }

    const normalizedPath = parsedUrl.pathname.replace(/\/+$/, "") || "/";

    if (normalizedPath === "/") {
      return `${PUBLIC_SITE_URL}${parsedUrl.search}${parsedUrl.hash}`;
    }

    const authorMatch = normalizedPath.match(/^\/author\/([^/]+)$/);
    if (authorMatch?.[1]) {
      return buildPublicAuthorUrl(authorMatch[1]);
    }

    const postMatch = normalizedPath.match(/^\/([^/]+)$/);
    if (postMatch?.[1]) {
      return `${buildPublicBlogUrl(postMatch[1])}${parsedUrl.search}${parsedUrl.hash}`;
    }

    return url;
  } catch {
    return url;
  }
}

export function normalizeWordPressContentLinks(html) {
  if (!html) return html;

  return html.replace(/href=(['"])(https?:\/\/[^'"]+)\1/gi, (match, quote, href) => {
    const normalizedHref = normalizeWordPressContentUrl(href);
    return `href=${quote}${normalizedHref}${quote}`;
  });
}

export function normalizeWordPressPostNode(node) {
  if (!node) return node;

  const contentWithLinks = normalizeWordPressContentLinks(node.content);
  const contentWithTables = parseMarkdownTablesInHtml(contentWithLinks);

  return {
    ...node,
    excerpt: normalizeWordPressContentLinks(node.excerpt),
    content: contentWithTables,
  };
}

function normalizeYoastPageUrl(url, slug, { key, parentType } = {}) {
  if (typeof url !== "string") return url;

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.origin !== WORDPRESS_SITE_URL || isWordPressAssetUrl(parsedUrl)) {
      return url;
    }

    if (parentType === "ImageObject" && key !== "@id") {
      return url;
    }

    const normalizedPath = parsedUrl.pathname.replace(/\/+$/, "") || "/";
    let publicUrl = null;

    if (parentType === "Person" && key === "url") {
      const authorMatch = normalizedPath.match(/^\/author\/([^/]+)$/);
      if (authorMatch?.[1]) {
        publicUrl = buildPublicAuthorUrl(authorMatch[1]);
      }
    }

    if (key === "urlTemplate" && parsedUrl.searchParams.get("s") === "{search_term_string}") {
      publicUrl = buildPublicSearchUrlTemplate();
    }

    if (normalizedPath === "/") {
      if (parsedUrl.hash.startsWith("#/schema/")) {
        return url;
      }

      publicUrl = publicUrl || PUBLIC_SITE_URL;
    } else if (slug && normalizedPath === `/${slug}`) {
      publicUrl = buildPublicBlogUrl(slug);
    }

    if (!publicUrl) {
      return url;
    }

    if (key === "urlTemplate") {
      return publicUrl;
    }

    return `${publicUrl}${parsedUrl.search}${parsedUrl.hash}`;
  } catch {
    return url;
  }
}

function normalizeYoastSchema(value, slug, parentType = null) {
  if (Array.isArray(value)) {
    return value.map((item) => normalizeYoastSchema(item, slug, parentType));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const currentType = Array.isArray(value["@type"])
    ? value["@type"][0]
    : value["@type"] || parentType;

  return Object.fromEntries(
    Object.entries(value).map(([key, entryValue]) => {
      if (typeof entryValue === "string" && ["@id", "url", "item", "urlTemplate", "target"].includes(key)) {
        return [key, normalizeYoastPageUrl(entryValue, slug, { key, parentType: currentType })];
      }

      if (key === "target" && Array.isArray(entryValue)) {
        return [
          key,
          entryValue.map((targetValue) =>
            typeof targetValue === "string"
              ? normalizeYoastPageUrl(targetValue, slug, { key, parentType: currentType })
              : normalizeYoastSchema(targetValue, slug, currentType)
          ),
        ];
      }

      if (currentType === "WebSite" && key === "name" && entryValue === WORDPRESS_HOSTNAME) {
        return [key, "enfycon"];
      }

      if (currentType === "WebPage" && key === "name" && typeof entryValue === "string") {
        return [key, entryValue.replace(` - ${WORDPRESS_HOSTNAME}`, " | enfycon")];
      }

      return [key, normalizeYoastSchema(entryValue, slug, currentType)];
    })
  );
}

function normalizeYoastSchemaRaw(schemaRaw, slug) {
  if (!schemaRaw) return null;

  try {
    const parsedSchema = JSON.parse(schemaRaw);
    return JSON.stringify(normalizeYoastSchema(parsedSchema, slug));
  } catch (error) {
    console.error("Error normalizing Yoast schema:", error);
    return schemaRaw;
  }
}

export async function getSitemapPosts() {
  let allPosts = [];
  let hasNextPage = true;
  let after = null;

  try {
    while (hasNextPage) {
      const data = await fetchAPI(SITEMAP_QUERY, {
        variables: { first: 100, after }, // Fetch in batches of 100
        next: { 
          revalidate: 3600, // Cache results for 1 hour
          tags: ["sitemap-posts"]
        },
      });

      const posts = data?.posts?.nodes || [];
      allPosts = [...allPosts, ...posts];

      hasNextPage = data?.posts?.pageInfo?.hasNextPage;
      after = data?.posts?.pageInfo?.endCursor;

      // Safety limit to avoid excessive requests, though 10,000 is generous for 5k blogs
      if (allPosts.length >= 10000) break;
    }
  } catch (error) {
    console.error("Error fetching all sitemap posts:", error);
    // Return what we have so far if an error occurs mid-stream
  }

  return allPosts.map((post) => ({
    url: `${PUBLIC_SITE_URL}/blogs/${post.slug}`,
    lastModified: new Date(post.modified || post.date),
  }));
}

export async function getAllBlogs(categoryName = null, limit = 20) {
  try {
    const safeLimit = Number.isFinite(Number(limit))
      ? Math.max(1, Math.min(1000, Number(limit)))
      : 20;
    const query = categoryName
      ? `
      query AllPosts($categoryName: String, $first: Int!) {
        posts(first: $first, where: { orderby: { field: DATE, order: DESC }, categoryName: $categoryName }) {
          nodes {
            id
            title
            slug
            date
            excerpt
            featuredImage {
              node {
                sourceUrl
              }
            }
            author {
              node {
                name
                slug
              }
            }
            categories {
              nodes {
                name
                slug
              }
            }
          }
        }
      }
      `
      : `
      query AllPosts($first: Int!) {
        posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
          nodes {
            id
            title
            slug
            date
            excerpt
            featuredImage {
              node {
                sourceUrl
              }
            }
            author {
              node {
                name
                slug
              }
            }
            categories {
              nodes {
                name
                slug
              }
            }
          }
        }
      }
      `;

    const data = await fetchAPI(query, {
      variables: categoryName ? { categoryName, first: safeLimit } : { first: safeLimit },
    });

    const posts = data?.posts?.nodes;

    return (
      posts?.map((post) => {
        const date = new Date(post.date);
        return {
          id: post.slug,
          featuredImage: post.featuredImage?.node?.sourceUrl || null,
          title: post.title || "",
          desc: normalizeWordPressContentLinks(post.excerpt) || "",
          author: post.author?.node?.name || "enfycon",
          authorSlug: post.author?.node?.slug || "enfycon",
          day: date.getDate(),
          month: date.toLocaleString("en-US", { month: "short" }),
          year: date.getFullYear(),
          category: post.categories?.nodes[0]?.name || "Technology",
          categorySlug: post.categories?.nodes[0]?.slug || "technology",
        };
      }) || []
    );
  } catch (error) {
    console.error("Error in getAllBlogs (falling back to empty list):", error);
    return [];
  }
}

let isSeoSupported = null;

export async function getBlogBySlug(slug) {
  const queryWithSeo = `
      query PostBySlug($id: ID!) {
        post(id: $id, idType: SLUG) {
          id
          title
          slug
          date
          commentCount
          content
          excerpt
          featuredImage {
            node {
              sourceUrl
            }
          }
          author {
            node {
              name
              slug
              avatar {
                url
              }
              description
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
          tags {
            nodes {
              name
              slug
            }
          }
          seo {
            canonical
            title
            metaDesc
            metaRobotsNoindex
            metaRobotsNofollow
            opengraphTitle
            opengraphDescription
            opengraphUrl
            opengraphSiteName
            opengraphPublishedTime
            opengraphModifiedTime
            opengraphImage {
              sourceUrl
            }
            twitterTitle
            twitterDescription
            twitterImage {
              sourceUrl
            }
            schema {
              raw
            }
          }
        }
      }
  `;

  const queryWithoutSeo = `
      query PostBySlug($id: ID!) {
        post(id: $id, idType: SLUG) {
          id
          title
          slug
          date
          commentCount
          content
          excerpt
          featuredImage {
            node {
              sourceUrl
            }
          }
          author {
            node {
              name
              slug
              avatar {
                url
              }
              description
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
          tags {
            nodes {
              name
              slug
            }
          }
        }
      }
  `;

  try {
    let data = null;
    if (isSeoSupported !== false) {
      try {
        data = await fetchAPI(queryWithSeo, { variables: { id: slug }, suppressLog: true });
        isSeoSupported = true;
      } catch (error) {
        const errorMessage = error?.message || String(error);
        if (errorMessage.includes("seo") || errorMessage.includes("Cannot query field")) {
          isSeoSupported = false;
          data = await fetchAPI(queryWithoutSeo, { variables: { id: slug }, suppressLog: true });
        } else {
          throw error;
        }
      }
    } else {
      data = await fetchAPI(queryWithoutSeo, { variables: { id: slug } });
    }

    if (!data?.post) return null;

    const post = data.post;
    const date = new Date(post.date);
    const seo = post.seo
      ? {
        canonical: normalizeYoastPageUrl(post.seo.canonical, post.slug, { key: "canonical" }) || null,
        title: post.seo.title || null,
        metaDesc: post.seo.metaDesc || null,
        metaRobotsNoindex: hasYoastRobotsDirective(post.seo.metaRobotsNoindex, "noindex"),
        metaRobotsNofollow: hasYoastRobotsDirective(post.seo.metaRobotsNofollow, "nofollow"),
        opengraphTitle: post.seo.opengraphTitle || null,
        opengraphDescription: post.seo.opengraphDescription || null,
        opengraphUrl: normalizeYoastPageUrl(post.seo.opengraphUrl || post.seo.canonical, post.slug, { key: "opengraphUrl" }) || null,
        opengraphSiteName: post.seo.opengraphSiteName || null,
        opengraphPublishedTime: post.seo.opengraphPublishedTime || null,
        opengraphModifiedTime: post.seo.opengraphModifiedTime || null,
        opengraphImage: post.seo.opengraphImage?.sourceUrl || null,
        twitterTitle: post.seo.twitterTitle || null,
        twitterDescription: post.seo.twitterDescription || null,
        twitterImage: post.seo.twitterImage?.sourceUrl || null,
        schemaRaw: normalizeYoastSchemaRaw(post.seo.schema?.raw, post.slug),
      }
      : getDefaultSeoData();

    return {
      id: post.slug,
      featuredImage: post.featuredImage?.node?.sourceUrl || null,
      title: post.title,
      desc: normalizeWordPressContentLinks(post.excerpt),
      content: normalizeWordPressContentLinks(post.content),
      author: post.author?.node?.name || "enfycon",
      authorSlug: post.author?.node?.slug || "enfycon",
      day: date.getDate(),
      month: date.toLocaleString("en-US", { month: "short" }),
      year: date.getFullYear(),
      category: post.categories?.nodes[0]?.name || "Technology",
      categorySlug: post.categories?.nodes[0]?.slug || "technology",
      tags: post.tags?.nodes?.map(tag => tag.name) || [],
      commentCount: post.commentCount || 0,
      avatar: post.author?.node?.avatar?.url || null,
      authorDesc: post.author?.node?.description || "",
      seo,
    };
  } catch (error) {
    console.error("Error fetching blog by slug:", error);
    return null;
  }
}




export async function getBlogPageData(category = null, author = null) {
  try {
    let query = "";
    let variables = {};

    if (category) {
      query = `
        query BlogPageData($categoryName: String) {
          latestPosts: posts(first: 1, where: { orderby: { field: DATE, order: DESC } }) {
            nodes {
              id
              title
              slug
              date
              content
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
          }
          posts: posts(first: 15, after: null, where: { orderby: { field: DATE, order: DESC }, categoryName: $categoryName }) {
            nodes {
              id
              title
              slug
              date
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      `;
      variables = { categoryName: category };
    } else if (author) {
      query = `
        query BlogPageData($authorName: String) {
          latestPosts: posts(first: 1, where: { orderby: { field: DATE, order: DESC } }) {
            nodes {
              id
              title
              slug
              date
              content
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
          }
          posts: posts(first: 15, after: null, where: { orderby: { field: DATE, order: DESC }, authorName: $authorName }) {
            nodes {
              id
              title
              slug
              date
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      `;
      variables = { authorName: author };
    } else {
      query = `
        query BlogPageData {
          latestPosts: posts(first: 1, where: { orderby: { field: DATE, order: DESC } }) {
            nodes {
              id
              title
              slug
              date
              content
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
          }
          posts: posts(first: 15, after: null, where: { orderby: { field: DATE, order: DESC } }) {
            nodes {
              id
              title
              slug
              date
              excerpt
              featuredImage {
                node {
                  sourceUrl
                }
              }
              author {
                node {
                  name
                  slug
                }
              }
              categories {
                nodes {
                  name
                  slug
                }
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      `;
    }

    const data = await fetchAPI(query, { variables });

    const latestPost = normalizeWordPressPostNode(data?.latestPosts?.nodes?.[0] || null);
    const postsData = data?.posts
      ? {
        ...data.posts,
        nodes: data.posts.nodes?.map((post) => normalizeWordPressPostNode(post)) || [],
      }
      : null;

    return {
      latestPost,
      posts: postsData,
    };
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return null;
  }
}

export async function getAllAuthors() {
  try {
    const data = await fetchAPI(
      `
      query GetAllAuthors {
        users(first: 100, where: { hasPublishedPosts: POST }) {
          nodes {
            id
            name
            slug
            avatar {
              url
            }
          }
        }
      }
    `
    );

    return data?.users?.nodes || [];
  } catch (error) {
    console.error("Error fetching authors:", error);
    return [];
  }
}

export async function getCategoryCounts() {
  try {
    const data = await fetchAPI(
      `
      query CategoryCounts {
        categories(first: 100, where: { orderby: COUNT, order: DESC, hideEmpty: true }) {
          nodes {
            name
            slug
            count
          }
        }
      }
    `
    );

    return data?.categories?.nodes || [];
  } catch (error) {
    console.error("Error fetching category counts:", error);
    return [];
  }
}

export async function getRelatedPosts(category, currentSlug) {
  try {
    const data = await fetchAPI(
      `
      query RelatedPosts($categoryName: String, $notIn: [ID]) {
        posts(first: 6, where: { orderby: { field: DATE, order: DESC }, categoryName: $categoryName, notIn: $notIn }) {
          nodes {
            id
            title
            slug
            date
            excerpt
            featuredImage {
              node {
                sourceUrl
              }
            }
            author {
              node {
                name
                slug
              }
            }
            categories {
              nodes {
                name
                slug
              }
            }
          }
        }
      }
    `,
      {
        variables: {
          categoryName: category,
          notIn: [currentSlug]
        },
      }
    );

    // If query fails or we decide to filter in JS:
    const posts = data?.posts?.nodes || [];
    const filtered = posts.filter(post => post.slug !== currentSlug).slice(0, 5);

    return filtered.map((post) => {
      const date = new Date(post.date);
      return {
        id: post.slug,
        featuredImage: post.featuredImage?.node?.sourceUrl || null,
        title: post.title || "",
        desc: normalizeWordPressContentLinks(post.excerpt) || "",
        author: post.author?.node?.name || "enfycon",
        authorSlug: post.author?.node?.slug || "enfycon",
        day: date.getDate(),
        month: date.toLocaleString("en-US", { month: "short" }),
        year: date.getFullYear(),
        category: post.categories?.nodes[0]?.name || "Technology",
        categorySlug: post.categories?.nodes[0]?.slug || "technology",
      };
    });

  } catch (error) {
    console.error("Error fetching related posts:", error);
    return [];
  }
}
