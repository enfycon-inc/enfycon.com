import localFont from "next/font/local";
import Script from "next/script";
import "react-range-slider-input/dist/style.css";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "./assets/css/animate.min.css";
import "./assets/css/bexon-icons.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/font-awesome-pro.min.css";
import "./assets/css/glightbox.min.css";
import "./assets/css/meanmenu.css";
import "./assets/css/nice-select2.css";
import "./assets/css/odometer-theme-default.css";
import "./globals.scss";
import "./tailwind.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

const bodyFont = localFont({
	src: [
		{
			path: "./fonts/mona-sans-latin.woff2",
			weight: "400 700",
			style: "normal",
		},
	],
	variable: "--tj-ff-body",
	display: "swap",
});
const headingFont = localFont({
	src: [
		{
			path: "./fonts/mona-sans-latin.woff2",
			weight: "400 700",
			style: "normal",
		},
	],
	variable: "--tj-ff-heading",
	display: "swap",
});

const cormorantGaramond = localFont({
	src: [
		{
			path: "./fonts/cormorant-garamond-latin.woff2",
			weight: "300 700",
			style: "normal",
		},
		{
			path: "./fonts/cormorant-garamond-italic-latin.woff2",
			weight: "300 700",
			style: "italic",
		},
	],
	variable: "--tj-ff-philosophy-heading",
	display: "swap",
});

const dmSans = localFont({
	src: [
		{
			path: "./fonts/dm-sans-latin.woff2",
			weight: "300 700",
			style: "normal",
		},
	],
	variable: "--tj-ff-philosophy-body",
	display: "swap",
});

const notoDevaragari = localFont({
	src: [
		{
			path: "./fonts/noto-sans-devanagari.woff2",
			weight: "300 700",
			style: "normal",
		},
	],
	variable: "--tj-ff-sanskrit",
	display: "swap",
});

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
	title: "Empowering Business with Technology | enfycon",
	description: "Empowering businesses with cutting-edge AI, robust cybersecurity, and Digital Engineering Solutions. Partner with enfycon for digital transformation.",
});

export const viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	themeColor: "#0a0f1d",
};

import { LoadingProvider } from "@/components/shared/others/LoadingProvider";
import CookieConsent from "@/components/shared/CookieConsent";
import FloatingSocialShare from "@/components/shared/others/FloatingSocialShare";
import ChatBotDeferred from "@/components/shared/ChatBotDeferred";

export default function RootLayout({ children }) {
	return (
		<html lang="en" dir="ltr">
			<head>
				<link rel="preload" as="image" href="/images/hero/hero-poster.webp" type="image/webp" fetchPriority="high" />
			</head>
			<body className={`${bodyFont.variable} ${headingFont.variable} ${cormorantGaramond.variable} ${dmSans.variable} ${notoDevaragari.variable}`} suppressHydrationWarning>
				<noscript>
					<iframe
						src="https://www.googletagmanager.com/ns.html?id=GTM-KCP2VGSK"
						height="0"
						width="0"
						style={{ display: "none", visibility: "hidden" }}
					></iframe>
				</noscript>
				<Script id="google-consent-mode" strategy="beforeInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						
						let analyticsConsent = 'denied';
						let adConsent = 'denied';
						
						try {
							const storedConsent = localStorage.getItem("cookie_preferences");
							if (storedConsent) {
								const prefs = JSON.parse(storedConsent);
								analyticsConsent = prefs.analytics ? 'granted' : 'denied';
								adConsent = prefs.advertisement ? 'granted' : 'denied';
							}
						} catch (e) {}
						
						gtag('consent', 'default', {
							'analytics_storage': analyticsConsent,
							'ad_storage': adConsent,
							'ad_user_data': adConsent,
							'ad_personalization': adConsent,
							'wait_for_update': 500
						});
					`}
				</Script>
				<LoadingProvider>
					{children}
					<FloatingSocialShare />
					<ChatBotDeferred />
					<CookieConsent />
					<SpeedInsights />
					<Analytics />
				</LoadingProvider>
			</body>
		</html>
	);
}
