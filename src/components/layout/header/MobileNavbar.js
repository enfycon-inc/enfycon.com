"use client";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import getNavItems from "@/libs/getNavItems";
import Image from "next/image";
import Link from "next/link";
import MobileMenuItem from "./MobileMenuItem";
import { usePathname } from "next/navigation";
import { SHOW_INDUSTRIES, SHOW_GCC_SOLUTIONS, SHOW_CAREERS } from "@/config/siteConfig";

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
	const SHOW_CAREER_NAV = SHOW_CAREERS; // Controlled via siteConfig.features.showCareers
	const SHOW_CAREER_NAV = false; // Enabled for /career4 live Ceipal ATS portal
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
							{SHOW_INDUSTRIES && industriesNav && (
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
							)}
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
													<span className="mega-menu-service-title d-inline-flex align-items-center">
														<i className={`${item?.icon || "fa-regular fa-cube"} me-2 text-primary`}></i>
														{item?.name}
													</span>{" "}
												</Link>
											</li>
										))
									: ""}
							</MobileMenuItem>
							{SHOW_GCC_SOLUTIONS && gccNav && (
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
							)}
							{companyNav && (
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
							)}
							<li>
								<Link href={blogsNav?.path ? blogsNav?.path : "/blogs"}>
									{blogsNav?.name ? blogsNav?.name : "Blogs"}
								</Link>
							</li>
							{/* Career */}
							{SHOW_CAREER_NAV && (
								<li>
									<Link href="/career">
										Career
									</Link>
								</li>
							)}


						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default MobileNavbar;
