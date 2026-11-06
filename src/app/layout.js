import { Mona_Sans, Cormorant_Garamond, DM_Sans, Noto_Sans_Devanagari } from "next/font/google";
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

const bodyFont = Mona_Sans({
	variable: "--tj-ff-body",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	style: ["normal"],
	display: "swap",
});
const headingFont = Mona_Sans({
	variable: "--tj-ff-heading",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	style: ["normal"],
	display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
	variable: "--tj-ff-philosophy-heading",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
});

const dmSans = DM_Sans({
	variable: "--tj-ff-philosophy-body",
	subsets: ["latin"],
	weight: ["300", "400", "500", "700"],
	display: "swap",
});

const notoDevaragari = Noto_Sans_Devanagari({
	variable: "--tj-ff-sanskrit",
	subsets: ["devanagari"],
	weight: ["300", "400", "500", "700"],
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
