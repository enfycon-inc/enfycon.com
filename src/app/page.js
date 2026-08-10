import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import About3 from "@/components/sections/about/About3";
import Brands2 from "@/components/sections/brands/Brands2";
import Hero2 from "@/components/sections/hero/Hero2";
import dynamic from "next/dynamic";
import LandingPageWrapper from "@/components/shared/wrappers/LandingPageWrapper";

const Blogs2 = dynamic(() => import("@/components/sections/blogs/Blogs2"));
const Products2 = dynamic(() => import("@/components/sections/products/Products2"));
const Process = dynamic(() => import("@/components/sections/process/Process"));
const Services6 = dynamic(() => import("@/components/sections/services/Services6"));
const Testimonials2 = dynamic(() => import("@/components/sections/testimonials/Testimonials2"));
const Industries6 = dynamic(() => import("@/components/sections/industries/Industries6"));
const HomePublications = dynamic(() => import("@/components/sections/publications/HomePublications"));
const Faq2 = dynamic(() => import("@/components/sections/faq/Faq2"));
import ToolsShowcase from "@/components/sections/tools/ToolsShowcase";
import TabbedLeadershipTeam from "@/components/sections/teams/TabbedLeadershipTeam";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { getAllBlogs } from "@/libs/wpBlogs";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { HOMEPAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = {
	title: "Enterprise AI, Cybersecurity & Digital Engineering Solutions | enfycon",
	description: "Empowering businesses with cutting-edge AI, robust cybersecurity, and Digital Engineering Solutions. Partner with enfycon for digital transformation.",
};

export default async function Home() {
	// Robust data fetching with fallback to prevent page-wide crash
	let blogs = [];
	try {
		blogs = await getAllBlogs(null, 6);
	} catch (error) {
		console.error("Home page data fetch error:", error);
	}

	return (
		<LandingPageWrapper>
			<SchemaMarkup schema={getUnifiedSchema(HOMEPAGE_SCHEMA)} />
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<Hero2 />
						<Brands2 />
						<About3 />
						<Services6 />

						<Industries6 />


						<Products2 />
						<Process />

						<TabbedLeadershipTeam />
						{/* <PricingPlan /> */}
						{/* <PricingPlan /> */}
						{/* <HomePublications blogs={blogs} /> */}
						<Blogs2 blogs={blogs} />

						<Faq2 type={2} />
						<Testimonials2 />
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</LandingPageWrapper>
	);
}
