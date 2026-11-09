/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: false,
	compress: true,
	experimental: {
		optimizePackageImports: [
			"lucide-react",
			"motion",
			"sweetalert2",
			"swiper",
			"@google/generative-ai",
		],
	},
	allowedDevOrigins: ["192.168.1.41", "localhost", "127.0.0.1"],
	turbopack: {
		root: __dirname,
	},
	images: {
		formats: ["image/avif", "image/webp"],
		qualities: [75, 85, 90, 95],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "enfycon.com",
			},
			{
				protocol: "https",
				hostname: "wp.enfycon.com",
			},
			{
				protocol: "https",
				hostname: "secure.gravatar.com",
			},
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
		],
	},
	compiler: {
		removeConsole:
			process.env.NODE_ENV === "production"
				? { exclude: ["error", "warn"] }
				: false,
	},
	async headers() {
		return [
			{
				source: "/:all*(svg|jpg|jpeg|png|webp|avif|woff2|woff|ico)",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
		];
	},
	async redirects() {
		return [
			// Merged -2 Prototypes
			{
				source: "/about-2",
				destination: "/about",
				permanent: true,
			},
			{
				source: "/services-2",
				destination: "/services",
				permanent: true,
			},
			{
				source: "/services-2/:id",
				destination: "/services/:id",
				permanent: true,
			},
			{
				source: "/services-2/:id/:slug",
				destination: "/services/:id/:slug",
				permanent: true,
			},
			{
				source: "/resource-augmentation-2",
				destination: "/services/resource-augmentation",
				permanent: true,
			},
			{
				source: "/resource-augmentation-2/:slug",
				destination: "/services/resource-augmentation/:slug",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/resource-augmentation",
				destination: "/services/resource-augmentation",
				permanent: true,
			},
			{
				source: "/industries-2",
				destination: "/industries",
				permanent: true,
			},
			{
				source: "/contact-2",
				destination: "/contact-us",
				permanent: true,
			},
			{
				source: "/team",
				destination: "/about",
				permanent: false,
			},
			{
				source: "/team/:id*",
				destination: "/about",
				permanent: false,
			},

			{
				source: "/services/digital-engineering/us-it-staffing",
				destination: "/services/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/us-technology-resource-augmentation",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/offshore-dedicated-teams",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/offshore-dedicated-resources",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/domestic-resource-augmentation",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/domestic-it-staffing",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/global-engineering",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/digital-engineering/onshore-engineering",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/services/it-professional-staffing/:path*",
				destination: "/services/digital-engineering/resource-augmentation",
				permanent: true,
			},
			{
				source: "/industries/banking",
				destination: "/industries/banking-financial-services",
				permanent: true,
			},
			{
				source: "/industries/finance",
				destination: "/industries/banking-financial-services",
				permanent: true,
			},
			{
				source: "/industries/human-resource",
				destination: "/industries/human-capital-management",
				permanent: true,
			},
			{
				source: "/services/digital-engineering-solutions",
				destination: "/services/digital-engineering",
				permanent: true,
			},
			{
				source: "/ai-resume-analyzer",
				destination: "/tools/resume-analyzer",
				permanent: true,
			},
			{
				source: "/ai-interview-simulator",
				destination: "/tools/interview-simulator",
				permanent: true,
			},

			{
				source: "/products2/:id*",
				destination: "/products/:id*",
				permanent: true,
			},
			{
				source: "/password",
				destination: "/",
				permanent: true,
			},
			{
				source: "/career4",
				destination: "/career",
				permanent: false,
			},
			{
				source: "/career3",
				destination: "/career",
				permanent: false,
			},
			{
				source: "/career2",
				destination: "/career",
				permanent: false,
			},
		];
	},
};

module.exports = nextConfig;
