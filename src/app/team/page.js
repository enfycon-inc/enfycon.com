import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import TabbedLeadershipTeam from "@/components/sections/teams/TabbedLeadershipTeam";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export default function Team() {
	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner
							title={"Leadership & Team"}
							text={"Driving Innovation, Operational Excellence, and Next-Generation Technology Solutions Globally."}
							image={"/images/team/enfycon-leadership-official.jpg"}
						/>
						<TabbedLeadershipTeam />
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
