"use client";
import { useState } from "react";
import { ScrollSmoother } from "@/libs/gsap.config";
import { usePathname, useRouter } from "next/navigation";
import useActiveLink from "@/hooks/useActiveLink";
import getNavItems from "@/libs/getNavItems";
import Link from "next/link";

const Navbar = ({ headerType, isStickyHeader }) => {
	const [activeServiceHover, setActiveServiceHover] = useState(0);
	const [activeCareerHover, setActiveCareerHover] = useState(0);
	const [isMenuForcedClosed, setIsMenuForcedClosed] = useState(false);
	const pathname = usePathname();
	const router = useRouter();
	const makeActiveLink = useActiveLink();
	const navItems = getNavItems();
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

	const closeMenu = () => {
		setIsMenuForcedClosed(true);
		setTimeout(() => setIsMenuForcedClosed(false), 500);
	};

	const handleScroll = (e, href) => {
		e.preventDefault();
		const [path, hash] = href.split("#");

		// Force close menu
		closeMenu();

		if (pathname === path) {
			const target = document.getElementById(hash);
			const smoother = ScrollSmoother.get();
			if (smoother && target) {
				smoother.scrollTo(target, true, "top 100");
			}
		} else {
			router.push(href);
		}
	};

	return (
		<div className="menu-area d-none d-lg-inline-flex align-items-center">
			<nav id="mobile-menu" className="mainmenu">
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
												<h6 className="mega-menu-title">{section?.name}</h6>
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

					{/* Products */}
					<li className={`has-dropdown ${productsNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={productsNav?.path ? productsNav?.path : "#"}>
							{productsNav?.name}
						</Link>
						<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
							<li>
								<div className="mega-menu-wrapper">
									<div className="mega-menu-feature-col">
										<h3 className="mega-menu-feature-title">{productsNav?.name}</h3>
										<p className="mega-menu-feature-desc">{productsNav?.overview}</p>
										<Link href={productsNav?.ctaLink || "#"} className="mega-menu-feature-cta">
											<span>{productsNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
										</Link>
									</div>
									<div className="mega-menu-list-col">
										<div className="mega-menu-list-group mega-menu-grid">
											{productsNav?.submenu?.length ? productsNav?.submenu?.map((item, idx) => (
												<Link key={idx} href={item?.path ? item?.path : "/"} className="mega-menu-link" onClick={closeMenu}>
													<span className="mega-menu-link-title">{item?.name ? item?.name : "Product"}</span>
													<i className="fa-regular fa-chevron-right mega-menu-link-icon"></i>
												</Link>
											)) : null}
										</div>
									</div>
								</div>
							</li>
						</ul>
					</li>

					{/* GCC Solutions */}
					<li className={`has-dropdown ${gccNav?.isActive ? "current-menu-ancestor" : ""}`}>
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

					{/* Company */}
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

					{/* Blogs */}
					<li className={`${blogsNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={blogsNav?.path ? blogsNav?.path : "/blogs"}>
							{blogsNav?.name ? blogsNav?.name : "Blogs"}
						</Link>
					</li>


					{/* Career */}
					<li className={`has-dropdown ${careerNav?.isActive ? "current-menu-ancestor" : ""}`}>
						<Link href={careerNav?.path ? careerNav?.path : "#"}>
							{careerNav?.name}
							<span style={{
								backgroundColor: '#ef4444',
								color: '#fff',
								fontSize: '10px',
								fontWeight: '700',
								padding: '4px 8px',
								borderRadius: '999px',
								lineHeight: '1',
								letterSpacing: '0.02em',
								boxShadow: '0 2px 4px rgba(239, 68, 68, 0.3)',
								marginLeft: '6px',
								verticalAlign: 'text-top',
								position: 'relative',
								top: '-6px',
								whiteSpace: 'nowrap'
							}}>Ongoing Hiring</span>
						</Link>
						<ul className="sub-menu mega-menu" style={isMenuForcedClosed ? { display: 'none' } : {}}>
							<li>
								<div className="mega-menu-wrapper mega-menu-interactive">
									<div className="mega-menu-feature-col">
										<h3 className="mega-menu-feature-title">{careerNav?.name}</h3>
										<p className="mega-menu-feature-desc">{careerNav?.overview}</p>
										<Link href={careerNav?.ctaLink || "#"} className="mega-menu-feature-cta" onClick={(e) => handleScroll(e, careerNav?.ctaLink || "#")}>
											<span>{careerNav?.ctaText}</span> <i className="fa-regular fa-arrow-right"></i>
										</Link>
									</div>
									<div className="mega-menu-interactive-categories">
										{careerNav?.submenu?.length ? careerNav?.submenu?.map((category, idx) => (
											<Link
												href={category?.path ? category.path : "#"}
												key={idx}
												className={`mega-menu-link interactive-cat-link ${activeCareerHover === idx ? "active" : ""}`}
												onMouseEnter={() => setActiveCareerHover(idx)}
												onClick={(e) => {
													if (window.innerWidth <= 991) {
														e.preventDefault();
														setActiveCareerHover(idx);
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
										{careerNav?.submenu?.[activeCareerHover]?.items?.map((item, idx2) => (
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


				</ul>
			</nav>
		</div>
	);
};

export default Navbar;
