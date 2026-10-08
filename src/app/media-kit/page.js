import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import MediaAssets from "@/components/sections/media-kit/MediaAssets";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
	title: "Media Kit | Brand Assets | enfycon",
	description: "Download official enfycon logos and brand assets for media and partnership use.",
	image: "/images/bg/service-banner.jpg",
	pathname: "/media-kit",
});

export default function MediaKit() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<FullScreenHero
							title={"Media Kit"}
							text={[
								"Official brand assets and guidelines for enfycon. Use these resources to ensure consistent representation of our brand across all platforms.",
							]}
							breadcrums={[{ name: "Media Kit", path: "/media-kit" }]}
							image={"/images/bg/service-banner.jpg"}
							id="media-kit-hero"
						/>
						<MediaAssets />
					</main>
					<Footer2 />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
}
