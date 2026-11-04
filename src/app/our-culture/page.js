import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import EnfyconLife from "@/components/sections/culture/EnfyconLife";
import ImpactSection from "@/components/sections/culture/ImpactSection";
import CoreValues from "@/components/sections/culture/CoreValues";
import CultureTestimonials from "@/components/sections/culture/CultureTestimonials";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CULTURE_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import SplitImageQuote from "@/components/shared/sections/SplitImageQuote";
import OfficeOpening from "@/components/sections/culture/OfficeOpening";

export const metadata = constructMetadata({
	title: "People & Culture | Life at enfycon | Culture & Core Values",
	description: "Discover the innovation-driven culture at enfycon. Explore our modern collaborative workspaces, team milestones, employee-first values, and global diversity.",
	pathname: "/our-culture",
	image: "/images/culture/office-opening/new-office-team.jpg",
	keywords: [
		"enfycon People and Culture",
		"Life at enfycon",
		"enfycon work culture",
		"enfycon new office opening",
		"tech company culture",
		"collaborative engineering culture",
		"employee growth and values"
	],
});

export default function OurCulture() {
	return (
		<div>
			<SchemaMarkup schema={getUnifiedSchema(CULTURE_PAGE_SCHEMA)} />
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<FullScreenHero
							title={"A Culture of Innovation & Excellence"}
							text={"At enfycon, we thrive on collaboration, diversity, and a shared passion for technology. We foster an environment where every idea matters, creativity knows no bounds, and our people are empowered to shape the future."}
							breadcrums={[
								{ name: "About us", path: "/about" },
								{ name: "People & Culture", path: "/our-culture" }
							]}
							image={"/images/culture/culture-banner.jpg"}
						/>
						{/* Core Values Section */}
						{/* <CoreValues /> */}
						<ImpactSection
							imageSrc="/images/culture/enfycon-touch.jpg"
							title="The enfycon Touch"
							texts={[
								"At enfycon, culture is something we build every day—not a policy, not a poster. It’s shaped by the people we work with, the way we collaborate, and the respect we show each other.",
								"We believe great work happens in an environment where people feel trusted, heard, and supported. Ideas are welcomed openly, learning is continuous, and teamwork comes naturally. We move fast, adapt quickly, and grow together—while keeping things honest, inclusive, and human.",
								"As we grow, we aim to create positive impact not just through our work, but through the way we treat people and contribute back to the communities around us."
							]}
							type="right-img"
							// buttonText="Our CSR Initiatives"
							buttonLink="/csr"
							backgroundColor="linear-gradient(to right,  #CF43DB, #F188FA)"
						/>

						{/* New Office Opening Milestone Section */}
						<OfficeOpening />

						<SplitImageQuote data={{ image: "/images/culture/enfycon-event-team.jpg", title: "More than just work, we build meaningful connections", icon: "fa-light fa-users" }} />
						{/* Enfycon Life Section */}
						<EnfyconLife />





						{/* Employee Testimonials */}
						{/* <CultureTestimonials /> */}



					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
