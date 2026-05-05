import BlogDetailsMain from "@/components/layout/main/BlogDetailsMain";
import { getBlogBySlug, getRelatedPosts, getAllBlogs } from "@/libs/wpBlogs";
import { notFound } from "next/navigation";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { constructMetadata } from "@/libs/seo";

export const dynamicParams = true;

export default async function BlogDetails({ params }) {
	const { id: rawId } = await params;
	
	// Simplify ID handling. Next.js handles decoding automatically.
	// We only strip the trailing slash if present.
	const id = rawId.replace(/\/$/, "");
	
	let post = null;
	let relatedPosts = [];

	try {
		post = await getBlogBySlug(id);
		if (post) {
			relatedPosts = await getRelatedPosts(post.categorySlug, id);
		}
	} catch (error) {
		console.error("Blog detail fetch error:", error);
	}

	if (!post) {
		notFound();
	}
	const schema = post.seo?.schemaRaw || null;

	return (
		<>
			<SchemaMarkup schema={schema} />
			<BlogDetailsMain post={post} relatedPosts={relatedPosts} />
		</>
	);
}

export async function generateMetadata({ params }) {
	const { id: rawId } = await params;
	const id = rawId.replace(/\/$/, "");
	
	let post = null;
	try {
		post = await getBlogBySlug(id);
	} catch (error) {
		console.error("Blog metadata fetch error:", error);
	}

	if (!post) {
		return constructMetadata({
			title: "Blog Not Found | enfycon",
			description: "The requested blog post could not be found.",
			noIndex: true,
		});
	}

	const seo = post.seo || {};
	
	// Clean up title - Yoast often appends " - wp.enfycon.com" or similar
	const rawTitle = seo.title || `${post.title} | enfycon`;
	const cleanTitle = rawTitle.replace(/ - (wp\.)?enfycon\.com$/i, "").trim();
	const finalTitle = cleanTitle.includes("enfycon") ? cleanTitle : `${cleanTitle} | enfycon`;

	const metadata = constructMetadata({
		title: finalTitle,
		description: seo.metaDesc || post.desc || post.title,
		image: seo.opengraphImage || post.featuredImage || "/images/og-image.jpg",
		canonicalUrl: seo.canonical || `https://www.enfycon.com/blogs/${id}`,
		noIndex: seo.metaRobotsNoindex, // Respect WordPress/Yoast setting
	});

	metadata.openGraph = {
		...metadata.openGraph,
		title: seo.opengraphTitle || finalTitle,
		description: seo.opengraphDescription || seo.metaDesc || post.desc || post.title,
		url: seo.opengraphUrl || seo.canonical || `https://www.enfycon.com/blogs/${id}`,
		siteName: "enfycon.com",
		type: "article",
		publishedTime: seo.opengraphPublishedTime || undefined,
		modifiedTime: seo.opengraphModifiedTime || undefined,
		images: [seo.opengraphImage || post.featuredImage || "/images/og-image.jpg"],
	};

	metadata.twitter = {
		...metadata.twitter,
		title: seo.twitterTitle || seo.opengraphTitle || finalTitle,
		description: seo.twitterDescription || seo.opengraphDescription || seo.metaDesc || post.desc || post.title,
		images: [seo.twitterImage || seo.opengraphImage || post.featuredImage || "/images/og-image.jpg"],
	};

	return metadata;
}

export async function generateStaticParams() {
	try {
		// Fetch a smaller set of recent blogs for pre-rendering to ensure stability
		// The rest will be handled dynamically via dynamicParams = true
		const items = await getAllBlogs(null, 50);
		return items?.map((item) => ({
			id: item.id.toString(),
		})) || [];
	} catch (error) {
		console.error("Error generating static params for blogs:", error);
		return [];
	}
}
