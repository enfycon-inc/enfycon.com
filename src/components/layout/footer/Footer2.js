"use client";
import React from "react";
import Link from "next/link";
import { footerData } from "@/data/footerData";
import { SHOW_INDUSTRIES, SHOW_CAREERS, isProductVisible } from "@/config/siteConfig";

const industriesCol1 = [
	{ label: "Banking & Financial Services (BFSI)", link: "/industries/banking-financial-services" },
	{ label: "Healthcare", link: "/industries/healthcare" },
	{ label: "Manufacturing", link: "/industries/manufacturing" },
	{ label: "Automotive", link: "/industries/automotive" },
	{ label: "Logistics & Supply Chain", link: "/industries/supply-chain-logistics" },
	{ label: "Government & Civic Services", link: "/industries/government" },
	{ label: "Human Capital Management (HCM)", link: "/industries/human-capital-management" },
];

const industriesCol2 = [
	{ label: "Legal", link: "/industries/legal" },
	{ label: "Textile & Apparel", link: "/industries/textile" },
	{ label: "FMCG", link: "/industries/fmcg" },
	{ label: "Electronics", link: "/industries/electronics" },
	{ label: "Energy & Utilities", link: "/industries/energy" },
	{ label: "Travel & Tourism", link: "/industries/tourism" },
];

const Footer2 = () => {
	const contactColClass = SHOW_INDUSTRIES
		? "col-xl-3 col-lg-3 col-md-6 mb-4 mb-lg-0"
		: "col-xl-4 col-lg-4 col-md-12 mb-4 mb-lg-0";

	const servicesColClass = SHOW_INDUSTRIES
		? "col-xl-2 col-lg-2 col-md-4 col-sm-6 mb-4 mb-lg-0"
		: "col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-4 mb-lg-0";

	const productsColClass = SHOW_INDUSTRIES
		? "col-xl-2 col-lg-2 col-md-4 col-sm-6 mb-4 mb-lg-0"
		: "col-xl-2 col-lg-2 col-md-4 col-sm-6 mb-4 mb-lg-0";

	const companyColClass = SHOW_INDUSTRIES
		? "col-xl-2 col-lg-2 col-md-4 col-sm-6 mb-4 mb-lg-0"
		: "col-xl-3 col-lg-3 col-md-4 col-sm-6 mb-4 mb-lg-0";

	return (
		<footer className="tj-footer-section footer-2">
			<div className="container">
				{/* Main Footer Area */}
				<div className="footer-main-area">
					<div className="row gx-4 gx-xl-5 gy-4">
						{/* Col 1: Contact & Info */}
						<div className={contactColClass}>
							<div className="footer-widget footer-col-1">
								<div className="logo-area mb-3">
									<Link href="/">
										<img src="/images/logos/enfycon-white.png" alt="Logos" style={{ maxWidth: "145px" }} />
									</Link>
								</div>
								<h6 className="text-white mb-2 fw-bold" style={{ fontSize: "14.5px", lineHeight: "1.4" }}>
									Technology. Talent. Transformation.
								</h6>
								<p className="desc mb-3" style={{ fontSize: "13.5px", lineHeight: "1.55", color: "rgba(255, 255, 255, 0.75)" }}>
									Helping global enterprises innovate, transform, and scale through AI, engineering, and workforce capability.
								</p>

								{/* Workforce Promise Badge */}
								<div
									className="rounded-3 mb-3"
									style={{
										backgroundColor: "rgba(255, 255, 255, 0.04)",
										border: "1px solid rgba(255, 255, 255, 0.1)",
										padding: "12px 16px"
									}}
								>
									<small
										className="d-block text-uppercase mb-1"
										style={{
											fontSize: "11px",
											letterSpacing: "1px",
											color: "#60a5fa",
											fontWeight: "700"
										}}
									>
										WORKFORCE PROMISE
									</small>
									<span
										className="text-white fw-semibold d-block"
										style={{
											fontSize: "13px",
											lineHeight: "1.5"
										}}
									>
										The Right People. The Right Capabilities. The Right Time.
									</span>
								</div>

								{/* Contact Details */}
								<div className="footer-contact-info">
									<div className="mb-2.5">
										<small
											className="d-block text-uppercase mb-1"
											style={{ fontSize: "10px", letterSpacing: "0.08em", color: "rgba(255, 255, 255, 0.55)", fontWeight: "600" }}
										>
											GLOBAL OFFICES
										</small>
										<p className="address mb-0" style={{ fontSize: "13px", lineHeight: "1.4", color: "rgba(255, 255, 255, 0.75)" }}>
											<strong>USA:</strong> 6500 Emerald Parkway, Suite 100, Dublin, OH 43016<br />
											<strong>India:</strong> Hill No 2, Plot C2, IT PARK Rushikonda, Visakhapatnam 530048
										</p>
									</div>
									<ul className="list-unstyled mb-0">
										<li className="mb-1.5">
											<a href={`tel:${footerData.contactInfo.phone}`} style={{ fontSize: "13px" }}>
												<i className="fa-solid fa-phone me-2 text-primary"></i>
												{footerData.contactInfo.phone}
											</a>
										</li>
										<li className="mb-0">
											<a href={`mailto:${footerData.contactInfo.email}`} style={{ fontSize: "13px" }}>
												<i className="fa-solid fa-envelope me-2 text-primary"></i>
												{footerData.contactInfo.email}
											</a>
										</li>
									</ul>
								</div>
							</div>
						</div>

						{/* Col 2: Industries (Only rendered when SHOW_INDUSTRIES is true) */}
						{SHOW_INDUSTRIES && (
							<div className="col-xl-3 col-lg-3 col-md-6 mb-4 mb-lg-0">
								<div className="footer-widget widget-nav-menu">
									<h5 className="title">Industries</h5>
									<div className="row g-2">
										<div className="col-6">
											<ul className="list-unstyled mb-0">
												{industriesCol1.map((item, index) => (
													<li key={index} className="mb-2">
														<Link href={item.link}>{item.label}</Link>
													</li>
												))}
											</ul>
										</div>
										<div className="col-6">
											<ul className="list-unstyled mb-0">
												{industriesCol2.map((item, index) => (
													<li key={index} className="mb-2">
														<Link href={item.link}>{item.label}</Link>
													</li>
												))}
											</ul>
										</div>
									</div>
								</div>
							</div>
						)}

						{/* Col 3: Services (includes Resource Augmentation) */}
						<div className={servicesColClass}>
							<div className="footer-widget widget-nav-menu">
								<h5 className="title">Services</h5>
								<ul className="list-unstyled mb-0">
									{footerData.services.map((item, index) => (
										<li key={index} className="mb-2">
											<Link href={item.link}>{item.label}</Link>
										</li>
									))}
								</ul>
							</div>
						</div>

						{/* Col 4: Products */}
						<div className={productsColClass}>
							<div className="footer-widget widget-nav-menu">
								<h5 className="title">Products</h5>
								<ul className="list-unstyled mb-0">
									{footerData.products.filter(isProductVisible).map((item, index) => (
										<li key={index} className="mb-2">
											<Link href={item.link}>{item.label}</Link>
										</li>
									))}
								</ul>
							</div>
						</div>

						{/* Col 5: Company */}
						<div className={companyColClass}>
							<div className="footer-widget widget-nav-menu">
								<h5 className="title">Company</h5>
								<ul className="list-unstyled mb-0">
									{footerData.company
										.filter((item) => SHOW_CAREERS || item.link !== "/career")
										.map((item, index) => (
										<li key={index} className="mb-2">
											<Link href={item.link}>{item.label}</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>

					{/* Down Global Box Horizontal */}
					<div
						className="global-markets-strip py-3 px-4 rounded mt-3 mb-1"
						style={{
							backgroundColor: "rgba(255, 255, 255, 0.04)",
							border: "1px solid rgba(255, 255, 255, 0.1)"
						}}
					>
						<div className="row align-items-center">
							<div className="col-md-8 mb-2 mb-md-0">
								<span
									className="fw-bold text-uppercase d-block mb-1"
									style={{ color: "#60a5fa", fontSize: "11px", letterSpacing: "1px" }}
								>
									GLOBAL
								</span>
								<h6 className="text-white fw-bold mb-1" style={{ fontSize: "14px", letterSpacing: "0.3px" }}>
									USA | INDIA | GLOBAL MARKETS
								</h6>
								<p className="mb-0" style={{ fontSize: "12.5px", color: "rgba(255, 255, 255, 0.8)", lineHeight: "1.4" }}>
									Global enterprise delivery across North America, APAC, and Middle East.
								</p>
							</div>
							<div className="col-md-4 text-md-end">
								<Link
									href="/contact-us"
									className="tj-primary-btn d-inline-flex"
									style={{ padding: "8px 18px", fontSize: "12.5px" }}
								>
									<span className="btn-text">
										<span>Talk to enfycon</span>
									</span>
									<span className="btn-icon">
										<i className="tji-arrow-right-long"></i>
									</span>
								</Link>
							</div>
						</div>
					</div>
				</div>

				{/* Copyright Area (Social icons rendered ONCE here in center) */}
				<div className="tj-copyright-area-2" style={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
					<div className="row">
						<div className="col-12">
							<div className="copyright-content-area d-flex flex-wrap justify-content-between align-items-center">
								<div className="copyright-text">
									<p className="mb-0">
										&copy; {new Date().getFullYear()} <Link href="/">enfycon</Link>. All Rights Reserved.
									</p>
								</div>
								<div className="social-icons">
									{footerData.socialLinks.map((social, index) => (
										<Link key={index} href={social.link} target="_blank" className="mx-2 social-icon-link">
											<i className={social.icon}></i>
										</Link>
									))}
								</div>
								<div className="copyright-menu">
									<ul className="d-flex flex-wrap justify-content-center justify-content-lg-end list-unstyled m-0 gap-3 row-gap-2 align-items-center">
										<li>
											<Link href="/privacy-policy">Privacy Policy</Link>
										</li>
										<li>
											<Link href="/cookie-policy">Cookie Policy</Link>
										</li>
										<li>
											<Link href="/terms-and-conditions">Terms & Conditions</Link>
										</li>
										<li>
											<Link href="/media-kit">Media Kit</Link>
										</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer2;
