
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import About12 from "@/components/sections/about/About12";
import FounderStory from "@/components/sections/about/FounderStory";
import Brands1 from "@/components/sections/brands/Brands1";
import LocationSection from "@/components/sections/contacts/LocationSection";
import Cta from "@/components/sections/cta/Cta";
import Faq2 from "@/components/sections/faq/Faq2";
import Features from "@/components/sections/features/Features";
import Features3 from "@/components/sections/features/Features3";
import Funfact3 from "@/components/sections/funfacts/Funfact3";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import History1 from "@/components/sections/history/History1";
import Team1 from "@/components/sections/teams/Team1";
import Testimonials2 from "@/components/sections/testimonials/Testimonials2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import CsrProjects from "@/components/sections/csr/CsrProjects";
import { csrData } from "@/data/csrData";
import TabbedLeadershipTeam from "@/components/sections/teams/TabbedLeadershipTeam";
import { constructMetadata } from "@/libs/seo";
import Services9 from "@/components/sections/services/Services9";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { ABOUT_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
	title: "About enfycon | Global AI, Digital Engineering & GCC Partner",
	description: "Discover enfycon's mission, leadership, and global footprint delivering enterprise AI, cybersecurity, digital engineering, and GCC enablement solutions.",
	image: "/images/bg/service-banner.jpg",
	pathname: "/about",
});

export default function About() {
	return (
		<div>
			<SchemaMarkup schema={getUnifiedSchema(ABOUT_PAGE_SCHEMA)} />
			<BackToTop />
			<Header />
			{/* <Header isStickyHeader={true} /> */}
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<FullScreenHero
							title={"We Build What Businesses Need Next."}
							text={[
								"enfycon is a global technology and transformation partner helping organizations innovate, modernize, and scale.",
								"We combine: AI + Engineering + Data + Security + Talent to turn ambitious ideas into practical business outcomes.",
							]}
							breadcrums={[{ name: "About Us", path: "/about" }]}
							image={"/images/bg/service-banner.jpg"}
							id="building-success-together"
							trustPoints={[
								"AI & Intelligence",
								"Digital Engineering",
								"Data & Analytics",
								"Cybersecurity",
								"Global Talent Augmentation",
								"Digital Marketing",
							]}
						/>
						<FounderStory id="founders-story" />

						{/* <About12/> */}
						{/* <History1 /> */}
						<Services9 id="history" />

						{/* Leadership Team Section embedded in About page */}
						<div id="leadership">
							<TabbedLeadershipTeam />
						</div>

						<Features3 id="feature3" />

						{/* CSR Section - Gray BG */}
						<div className="bg-gray-1">
							<CsrProjects data={csrData.projects} />
						</div>
						<LocationSection id="locations" />
						{/* <Faq2 type={3} /> */}

					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
