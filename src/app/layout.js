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
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
	display: "swap",
});
const headingFont = Mona_Sans({
	variable: "--tj-ff-heading",
	subsets: ["latin"],
	weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
	style: ["normal", "italic"],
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
	description: "Empowering businesses with cutting-edge AI, robust cybersecurity, and expert IT staffing solutions. Partner with enfycon for digital transformation.",
});

import { LoadingProvider } from "@/components/shared/others/LoadingProvider";
import CookieConsent from "@/components/shared/CookieConsent";
import FloatingSocialShare from "@/components/shared/others/FloatingSocialShare";
import ChatBot from "@/components/shared/ChatBot";

export default function RootLayout({ children }) {
	return (
		<html lang="en" data-scroll-behavior="smooth" dir="ltr">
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
				<Script src="https://www.googletagmanager.com/gtag/js?id=G-PQDYP5GKH0" strategy="afterInteractive" />
				<Script id="google-analytics" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());

						gtag('config', 'G-PQDYP5GKH0');
					`}
				</Script>
				<LoadingProvider>
					{children}
					<FloatingSocialShare />
					<ChatBot />
					<CookieConsent />
					<SpeedInsights />
					<Analytics />
				</LoadingProvider>
			</body>
		</html>
	);
}
