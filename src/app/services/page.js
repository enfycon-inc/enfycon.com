import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import Brands2 from "@/components/sections/brands/Brands2";
import Contact2 from "@/components/sections/contacts/Contact2";
import Cta from "@/components/sections/cta/Cta";
import HeroInner from "@/components/sections/hero/HeroInner";
import ServicesCategorized from "@/components/sections/services/ServicesCategorized";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { SERVICES_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
	title: "Enterprise Technology & AI Engineering Services | enfycon",
	description: "Explore enfycon's full-spectrum technology services: AI solutions, Digital Engineering, Cybersecurity, Cloud Infrastructure, and Global Capability Centers.",
	image: "/images/bg/service-banner.jpg",
	pathname: "/services",
});

export default function Services() {
	return (
		<div>
			<SchemaMarkup schema={getUnifiedSchema(SERVICES_PAGE_SCHEMA)} />
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Services"} />
						<ServicesCategorized />
						<Contact2 />


					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
