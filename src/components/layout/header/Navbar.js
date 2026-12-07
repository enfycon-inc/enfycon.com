"use client";
import { useState } from "react";
import { ScrollSmoother } from "@/libs/gsap.config";
import { usePathname, useRouter } from "next/navigation";
import useActiveLink from "@/hooks/useActiveLink";
import getNavItems from "@/libs/getNavItems";
import Link from "next/link";
import { SHOW_INDUSTRIES, SHOW_GCC_SOLUTIONS, SHOW_CAREERS } from "@/config/siteConfig";

const PRODUCT_HIGHLIGHTS = {
	"enfysync": {
		badge: "Staffing & Ops",
		desc: "Unified ATS, workforce monitoring, and secure role-based operational control for modern staffing enterprises.",
		icon: "fa-regular fa-id-card-clip",
		themeClass: "product-theme-cyan"
	},
	"tenderlinked": {
		badge: "Tender Intelligence",
		desc: "Subscription-based tender discovery, real-time bid tracking, and intelligent AI procurement analytics.",
		icon: "fa-regular fa-file-contract",
		themeClass: "product-theme-amber"
	},
	"ivaak.ai": {
		badge: "Voice AI Agent",
		desc: "Autonomous voice AI agents handling high-volume customer calls 24/7 at enterprise scale.",
		icon: "fa-regular fa-phone-volume",
		themeClass: "product-theme-purple"
	},
	"truefix.ai": {
		badge: "Audit-First ITSM",
		desc: "Complete AI service desk that classifies, resolves, and verifies IT support tickets.",
		icon: "fa-regular fa-ticket",
		themeClass: "product-theme-emerald"
	}
};

const getProductMeta = (name) => {
	const key = (name || "").toLowerCase().trim();
	return PRODUCT_HIGHLIGHTS[key] || {
		badge: "Enterprise AI",
		desc: "AI-native enterprise platform engineered for scale, automation, and operational intelligence.",
		icon: "fa-regular fa-microchip",
		themeClass: "product-theme-cyan"
	};
};

const Navbar = ({ headerType, isStickyHeader }) => {
	const [activeServiceHover, setActiveServiceHover] = useState(0);
	const [activeCareerHover, setActiveCareerHover] = useState(0);
	const [isMenuForcedClosed, setIsMenuForcedClosed] = useState(false);
	const pathname = usePathname();
	const router = useRouter();
	const makeActiveLink = useActiveLink();
	const navItems = getNavItems(pathname);
	const getActiveNavByName = (name) => {
		const item = navItems.find((navItem) => navItem?.name === name);
		return item ? makeActiveLink(item) : null;
	};

	const aboutNav = getActiveNavByName("About us");
	const serviceNav = getActiveNavByName("Services");
	const industriesNav = getActiveNavByName("Industries");
	const productsNav = getActiveNavByName("Products");
	const gccNav = getActiveNavByName("GCC Solutions");
	const companyNav = getActiveNavByName("Company");
	const careerNav = getActiveNavByName("Career");
	const blogsNav = getActiveNavByName("Blogs");
	const SHOW_CAREER_NAV = SHOW_CAREERS; // Controlled via siteConfig.features.showCareers
	const SHOW_CAREER_NAV = false; // Enabled for /career4 live Ceipal ATS portals

	const closeMenu = () => {
		setIsMenuForcedClosed(true);
		setTimeout(() => setIsMenuForcedClosed(false), 500);
	};

	const handleScroll = (e, href) => {
		if (!href || href === "#") return;
		e.preventDefault();
		const [path, hash] = href.split("#");

		// Force close menu
		closeMenu();

		if (pathname === path || (pathname.startsWith("/about") && path === "/about")) {
			if (hash) {
				const baseId = hash.split("-")[0]; // e.g. "locations" from "locations-usa"
				const target = document.getElementById(baseId) || document.getElementById(hash);
				const smoother = (typeof window !== "undefined" && window.ScrollSmoother) ? window.ScrollSmoother.get() : ScrollSmoother.get();
				if (smoother && target) {
					smoother.scrollTo(target, true, "top 80");
				} else if (target) {
					target.scrollIntoView({ behavior: "smooth", block: "start" });
				}
				window.location.hash = hash;
			}
		} else {
			router.push(href);
		}
	};

	return (
		<div className="menu-area d-none d-lg-inline-flex align-items-center">
			<nav id="mobile-menu" className="mainmenu" aria-label="Main Navigation">
				<ul>
					{/* About Us */}
					<li className={`has-dropdown ${aboutNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={aboutNav?.path ? aboutNav?.path : "#"}>
							{aboutNav?.name ? aboutNav?.name : "About us"}
						</Link>
						<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
							<li>
								<div className="mega-menu-wrapper">
									<div className="mega-menu-feature-col">
										<h3 className="mega-menu-feature-title">{aboutNav?.name}</h3>
										<p className="mega-menu-feature-desc">{aboutNav?.overview}</p>
										<Link href={aboutNav?.ctaLink || "#"} className="mega-menu-feature-cta" onClick={(e) => handleScroll(e, aboutNav?.ctaLink || "#")}>
											<span>{aboutNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
										</Link>
									</div>
									<div className="mega-menu-list-col mega-menu-masonry">
										{aboutNav?.submenu?.length ? aboutNav?.submenu?.map((section, idx) => (
											<div key={idx} className="mega-menu-list-group">
												{section?.path ? (
													<Link
														href={section.path}
														className="mega-menu-title d-inline-block text-decoration-none"
														onClick={(e) => handleScroll(e, section.path)}
														style={{ color: "inherit", cursor: "pointer" }}
													>
														{section?.name}
													</Link>
												) : (
													<h6 className="mega-menu-title">{section?.name}</h6>
												)}
												<div className="mega-menu-list">
													{section?.items?.length ? section?.items?.map((item, idx2) => (
														<Link key={100 + idx2} href={item?.path ? item?.path : "/"} className={`mega-menu-link ${item?.isActive ? "active" : ""}`} onClick={(e) => handleScroll(e, item?.path)}>
															<span className="mega-menu-link-title">{item?.name}</span>
															<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
														</Link>
													)) : null}
												</div>
											</div>
										)) : null}
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* Services */}
					<li className={`has-dropdown ${serviceNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={serviceNav?.path ? serviceNav?.path : "#"}>
							{serviceNav?.name}
						</Link>
						<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
							<li>
								<div className="mega-menu-wrapper mega-menu-interactive">
									<div className="mega-menu-feature-col">
										<h3 className="mega-menu-feature-title">{serviceNav?.name}</h3>
										<p className="mega-menu-feature-desc">{serviceNav?.overview}</p>
										<Link href={serviceNav?.ctaLink || "#"} className="mega-menu-feature-cta" onClick={(e) => handleScroll(e, serviceNav?.ctaLink || "#")}>
											<span>{serviceNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
										</Link>
									</div>
									<div className="mega-menu-interactive-categories">
										{serviceNav?.submenu?.length ? serviceNav?.submenu?.map((category, idx) => (
											<Link
												href={category?.path ? category.path : "#"}
												key={idx}
												className={`mega-menu-link interactive-cat-link ${activeServiceHover === idx ? "active" : ""}`}
												onMouseEnter={() => setActiveServiceHover(idx)}
												onClick={(e) => {
													if (window.innerWidth <= 991) {
														e.preventDefault();
														setActiveServiceHover(idx);
													} else if (category?.path) {
														handleScroll(e, category.path);
													} else {
														e.preventDefault();
													}
												}}
											>
												<span className="mega-menu-link-title">{category?.name}</span>
												<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
											</Link>
										)) : null}
									</div>
									<div className="mega-menu-interactive-items">
										{serviceNav?.submenu?.[activeServiceHover]?.items?.map((item, idx2) => (
											<Link key={idx2} href={item?.path ? item?.path : "/"} className="mega-menu-link interactive-item-link" onClick={(e) => handleScroll(e, item?.path)}>
												<span className="mega-menu-link-title">{item?.name}</span>
												<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
											</Link>
										))}
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* Industries */}
					{SHOW_INDUSTRIES && industriesNav && (
						<li className={`has-dropdown ${industriesNav?.isActive ? "current-menu-ancestor" : ""}`}>
							<Link href={industriesNav?.path ? industriesNav?.path : "#"}>
								{industriesNav?.name}
							</Link>
							<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
								<li>
									<div className="mega-menu-wrapper">
										<div className="mega-menu-feature-col">
											<h3 className="mega-menu-feature-title">{industriesNav?.name}</h3>
											<p className="mega-menu-feature-desc">{industriesNav?.overview}</p>
											<Link href={industriesNav?.ctaLink || "#"} className="mega-menu-feature-cta">
												<span>{industriesNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
											</Link>
										</div>
										<div className="mega-menu-list-col">
											<div className="mega-menu-list-group mega-menu-grid">
												{industriesNav?.submenu?.length ? industriesNav?.submenu?.map((item, idx) => (
													<Link key={idx} href={item?.path ? item?.path : "/"} className="mega-menu-link" onClick={closeMenu}>
														<span className="mega-menu-link-title">{item?.name ? item?.name : "Industry"}</span>
														<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
													</Link>
												)) : null}
											</div>
										</div>
									</div>
								</li>
							</ul>
						</li>
					)}

					{/* Products */}
					<li className={`has-dropdown ${productsNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={productsNav?.path ? productsNav?.path : "#"}>
							{productsNav?.name}
						</Link>
						<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
							<li>
								<div className="mega-menu-wrapper mega-menu-wrapper-products">
									<div className="mega-menu-feature-col">
										<h3 className="mega-menu-feature-title">{productsNav?.name}</h3>
										<p className="mega-menu-feature-desc">{productsNav?.overview}</p>
										<Link href={productsNav?.ctaLink || "#"} className="mega-menu-feature-cta" onClick={closeMenu}>
											<span>{productsNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
										</Link>
									</div>
									<div className="mega-menu-list-col mega-menu-products-col">
										<div className="mega-menu-synechron-grid">
											{productsNav?.submenu?.length ? productsNav?.submenu?.map((item, idx) => {
												const meta = getProductMeta(item?.name);
												return (
													<Link key={idx} href={item?.path ? item?.path : "/"} className={`synechron-product-item ${meta.themeClass || ""}`} onClick={closeMenu}>
														<span className="synechron-item-bullet">
															<i className={item?.icon || meta.icon}></i>
														</span>
														<div className="synechron-item-content">
															<div className="synechron-item-title-row">
																<span className="synechron-item-title">{item?.name ? item?.name : "Product"}</span>
																<i className="fa-regular fa-arrow-up-right synechron-item-arrow"></i>
															</div>
															<p className="synechron-item-desc">{meta.desc}</p>
														</div>
													</Link>
												);
											}) : null}
										</div>
										<Link href="/contact-us" className="synechron-bottom-strip" onClick={closeMenu}>
											<div className="strip-text">
												<span className="strip-title">Custom AI Architecture</span>
												<span className="strip-sep">·</span>
												<span className="strip-desc">Bespoke private models, intelligent agents, and dedicated deployments</span>
											</div>
											<div className="strip-cta">
												<span>Explore Solutions</span>
												<i className="fa-regular fa-arrow-right strip-arrow"></i>
											</div>
										</Link>
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* GCC Solutions */}
					{SHOW_GCC_SOLUTIONS && gccNav && (
						<li className={`has-dropdown hide-1000 ${gccNav?.isActive ? "current-menu-ancestor" : ""}`}>
							<Link href={gccNav?.path ? gccNav?.path : "#"}>
								{gccNav?.name}
							</Link>
							<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
								<li>
									<div className="mega-menu-wrapper">
										<div className="mega-menu-feature-col">
											<h3 className="mega-menu-feature-title">{gccNav?.name}</h3>
											<p className="mega-menu-feature-desc">{gccNav?.overview}</p>
											<Link href={gccNav?.ctaLink || "#"} className="mega-menu-feature-cta" onClick={(e) => handleScroll(e, gccNav?.ctaLink || "#")}>
												<span>{gccNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
											</Link>
										</div>
										<div className="mega-menu-list-col mega-menu-masonry">
											{gccNav?.submenu?.length ? gccNav?.submenu?.map((section, idx) => (
												<div key={idx} className="mega-menu-list-group">
													<h6 className="mega-menu-title">{section?.name}</h6>
													<div className="mega-menu-list">
														{section?.items?.length ? section?.items?.map((item, idx2) => (
															<Link key={200 + idx2} href={item?.path ? item?.path : "/"} className={`mega-menu-link ${item?.isActive ? "active" : ""}`} onClick={(e) => handleScroll(e, item?.path)}>
																<span className="mega-menu-link-title">{item?.name}</span>
																<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
															</Link>
														)) : null}
													</div>
												</div>
											)) : null}
										</div>
									</div>
								</li>
							</ul>
						</li>
					)}

					{/* Company */}
					{companyNav && (
						<li className={`has-dropdown ${companyNav?.isActive ? "current-menu-ancestor" : ""}`}>
							<Link href={companyNav?.path ? companyNav?.path : "#"}>
								{companyNav?.name ? companyNav?.name : "Company"}
							</Link>
							<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
								<li>
									<div className="mega-menu-wrapper">
										<div className="mega-menu-feature-col">
											<h3 className="mega-menu-feature-title">{companyNav?.name}</h3>
											<p className="mega-menu-feature-desc">{companyNav?.overview}</p>
											<Link href={companyNav?.ctaLink || "#"} className="mega-menu-feature-cta">
												<span>{companyNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
											</Link>
										</div>
										<div className="mega-menu-list-col">
											<div className="mega-menu-list-group mega-menu-grid-2">
												{companyNav?.submenu?.length ? companyNav?.submenu?.map((item, idx) => (
													<Link key={idx} href={item?.path ? item?.path : "/"} className="mega-menu-link" onClick={closeMenu}>
														<span className="mega-menu-link-title">{item?.name}</span>
														<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
													</Link>
												)) : null}
											</div>
										</div>
									</div>
								</li>
							</ul>
						</li>
					)}

					{/* Blogs */}
					<li className={`${blogsNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={blogsNav?.path ? blogsNav?.path : "/blogs"}>
							{blogsNav?.name ? blogsNav?.name : "Blogs"}
						</Link>
					</li>


					{/* Career */}
					{SHOW_CAREER_NAV && (
						<li className={`${pathname === "/career" ? "current-menu-ancestor" : ""}`}>
							<Link href="/career">
								Career
							</Link>
						</li>
					)}


				</ul>
			</nav>
		</div>
	);
};

export default Navbar;
