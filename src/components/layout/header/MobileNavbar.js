"use client";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import getNavItems from "@/libs/getNavItems";
import Image from "next/image";
import Link from "next/link";
import MobileMenuItem from "./MobileMenuItem";
import { usePathname } from "next/navigation";

const MobileNavbar = () => {
	const pathname = usePathname();
	const navItems = getNavItems(pathname);
	const getNavByName = (name) => navItems.find((item) => item?.name === name);
	const homeNav = getNavByName("Home");
	const pagesNav = getNavByName("About us");
	const serviceNav = getNavByName("Services");
	const industriesNav = getNavByName("Industries");
	const productsNav = getNavByName("Products");
	const gccNav = getNavByName("GCC Solutions");
	const companyNav = getNavByName("Company");
	const careerNav = getNavByName("Career");
	const blogsNav = getNavByName("Blogs");
	const SHOW_CAREER_NAV = false; // Set to true to re-enable Career in the mobile menu
	return (
		<div className="hamburger_menu">
			<div className="mobile_menu mean-container">
				<div className="mean-bar">
					<Link
						href="#nav"
						className="meanmenu-reveal"
						style={{ right: 0, left: "auto" }}
					>
						<span>
							<span>
								<span></span>
							</span>
						</span>
					</Link>
					<nav className="mean-nav" aria-label="Mobile Navigation">
						<ul>
							<li>
								<Link href="/">
									{homeNav?.name}
								</Link>
							</li>
							<li>
								<Link href={pagesNav?.path ? pagesNav?.path : "#"}>
									{pagesNav?.name}
								</Link>
							</li>
							<MobileMenuItem
								text={serviceNav?.name}
								url={serviceNav?.path ? serviceNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{serviceNav?.submenu?.length
									? serviceNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name ? item?.name : "Business process optimization"}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={industriesNav?.name}
								url={industriesNav?.path ? industriesNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{industriesNav?.submenu?.length
									? industriesNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name ? item?.name : "Industry"}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={productsNav?.name}
								url={productsNav?.path ? productsNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{productsNav?.submenu?.length
									? productsNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={gccNav?.name}
								url={gccNav?.path ? gccNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{gccNav?.submenu?.length
									? gccNav?.submenu?.map((section) => 
										section?.items?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									)
									: ""}
							</MobileMenuItem>
							<MobileMenuItem
								text={companyNav?.name}
								url={companyNav?.path ? companyNav?.path : "#"}
								submenuClass={"mega-menu-service"}
							>
								{companyNav?.submenu?.length
									? companyNav?.submenu?.map((item, idx) => (
											<li key={idx}>
												<Link
													className="mega-menu-service-single"
													href={item?.path ? item?.path : "/"}
												>
													<span className="mega-menu-service-title">
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							<li>
								<Link href={blogsNav?.path ? blogsNav?.path : "/blogs"}>
									{blogsNav?.name ? blogsNav?.name : "Blogs"}
								</Link>
							</li>
							{/* Career (Hidden for upcoming usage - set SHOW_CAREER_NAV = true to re-enable) */}
							{SHOW_CAREER_NAV && (
								<MobileMenuItem
									text={careerNav?.name ? careerNav?.name : "Career"}
									url={careerNav?.path ? careerNav?.path : "/career"}
									submenuClass={"mega-menu-service"}
								>
									{careerNav?.submenu?.length
										? careerNav?.submenu?.map((section) => 
											section?.items?.map((item, idx) => (
												<li key={idx}>
													<Link
														className="mega-menu-service-single"
														href={item?.path ? item?.path : "/"}
													>
														<span className="mega-menu-service-title">
															{item?.name}
														</span>{" "}
													</Link>
												</li>
											))
										)
										: ""}
								</MobileMenuItem>
							)}

						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default MobileNavbar;
