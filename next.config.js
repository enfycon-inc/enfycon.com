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
};


module.exports = nextConfig;
