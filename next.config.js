/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: false,
	allowedDevOrigins: ["192.168.1.41", "localhost", "127.0.0.1"],
	images: {
		qualities: [75, 85, 90],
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
	async redirects() {
		return [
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
