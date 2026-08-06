import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import AboutJourneySuccess from "@/components/sections/about/AboutJourneySuccess";
import FounderStory from "@/components/sections/about/FounderStory";
import LocationSection from "@/components/sections/contacts/LocationSection";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import TabbedLeadershipTeam from "@/components/sections/teams/TabbedLeadershipTeam";
import Features3 from "@/components/sections/features/Features3";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import CsrProjects from "@/components/sections/csr/CsrProjects";
import { csrData } from "@/data/csrData";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { ABOUT_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
	title: "About Us 2 | enfycon",
	description: "Learn about enfycon, our mission, founder's story, vision, and the team driving technological excellence.",
	image: "/images/bg/service-banner.jpg",
});

export default function AboutUs2() {
	return (
		<div>
			<SchemaMarkup schema={getUnifiedSchema(ABOUT_PAGE_SCHEMA)} />
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />

						{/* 1. Hero Banner */}
						<FullScreenHero
							title={"Building Success Together"}
							text={[
								"At enfycon, we empower enterprises to navigate the digital future with confidence. Specializing in AI-driven solutions and agentic workflows, we partner with clients globally to drive innovation, modernize legacy systems, and achieve sustainable growth.",
								"Our commitment to excellence and client success is the cornerstone of everything we build.",
							]}
							breadcrums={[{ name: "About Us 2", path: "/about-2" }]}
							image={"/images/bg/service-banner.jpg"}
							id="building-success-together"
						/>

						{/* 2. Founder's Story (Directly after Hero) */}
						<FounderStory id="founders-story" />

						{/* 3. Our Journey & Strategic Roadmap */}
						<AboutJourneySuccess />

						{/* 4. Why enfycon / Features */}
						<Features3 id="feature3" />

						{/* 5. CSR Section */}
						<div className="bg-gray-1">
							<CsrProjects data={csrData.projects} />
						</div>

						{/* 6. Leadership Team */}
						<div id="leadership">
							<TabbedLeadershipTeam />
						</div>

						{/* 7. Global Locations */}
						<LocationSection id="locations" />
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
