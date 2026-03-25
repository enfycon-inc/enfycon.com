import BlogDetailsMain from "@/components/layout/main/BlogDetailsMain";
import { getAllBlogs, getBlogBySlug, getRelatedPosts } from "@/libs/wpBlogs";
import { notFound } from "next/navigation";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { constructMetadata } from "@/libs/seo";

export default async function BlogDetails({ params }) {


	const { id } = await params;
	const post = await getBlogBySlug(id);

	if (!post) {
		notFound();
	}

	const relatedPosts = await getRelatedPosts(post.categorySlug, post.id);
	const schema = post.seo?.schemaRaw || null;

	return (
		<>
			<SchemaMarkup schema={schema} />
			<BlogDetailsMain post={post} relatedPosts={relatedPosts} />
		</>
	);
}

export async function generateMetadata({ params }) {
	const { id } = await params;
	const post = await getBlogBySlug(id);

	if (!post) {
		return constructMetadata({
			title: "Blog Not Found | enfycon",
			description: "The requested blog post could not be found.",
			noIndex: true,
		});
	}

	const seo = post.seo || {};
	const metadata = constructMetadata({
		title: seo.title || `${post.title} | enfycon`,
		description: seo.metaDesc || post.desc || post.title,
		image: seo.opengraphImage || post.featuredImage || "/images/og-image.jpg",
		canonicalUrl: seo.canonical || `https://www.enfycon.com/blogs/${post.id}`,
	});

	metadata.openGraph = {
		...metadata.openGraph,
		title: seo.opengraphTitle || post.title,
		description: seo.opengraphDescription || seo.metaDesc || post.desc || post.title,
		url: seo.opengraphUrl || seo.canonical || `https://www.enfycon.com/blogs/${post.id}`,
		siteName: "enfycon.com",
		type: "article",
		publishedTime: seo.opengraphPublishedTime || undefined,
		modifiedTime: seo.opengraphModifiedTime || undefined,
		images: [seo.opengraphImage || post.featuredImage || "/images/og-image.jpg"],
	};

	metadata.twitter = {
		...metadata.twitter,
		title: seo.twitterTitle || seo.opengraphTitle || post.title,
		description: seo.twitterDescription || seo.opengraphDescription || seo.metaDesc || post.desc || post.title,
		images: [seo.twitterImage || seo.opengraphImage || post.featuredImage || "/images/og-image.jpg"],
	};

	if (seo.metaRobotsNoindex || seo.metaRobotsNofollow) {
		metadata.robots = {
			index: !seo.metaRobotsNoindex,
			follow: !seo.metaRobotsNofollow,
		};
	}

	return metadata;
}

export async function generateStaticParams() {
	try {
		const items = await getAllBlogs();
		return items?.map(({ id }) => ({ id: id.toString() })) || [];
	} catch (error) {
		console.error("Error generating static params for blogs:", error);
		return [];
	}
}
