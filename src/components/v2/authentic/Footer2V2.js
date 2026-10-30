"use client";
import React from "react";
import Link from "next/link";
import { FOOTER_V2, BRAND_LINES } from "@/data/v2/contentV2";
import { footerData } from "@/data/footerData";

const Footer2V2 = () => {
	// Split the 13 industries into 2 side-by-side sub-columns (7 + 6) for perfect balance
	const industriesCol1 = FOOTER_V2.industries.slice(0, 7);
	const industriesCol2 = FOOTER_V2.industries.slice(7, 13);

	// Chunk the products across 4 responsive columns
	const productColumns = [
		footerData.products.slice(0, 3),
		footerData.products.slice(3, 5),
		footerData.products.slice(5, 7),
		footerData.products.slice(7, 9),
	];

	return (
		<footer className="tj-footer-section footer-2" style={{ backgroundColor: "#050A1E", color: "#ffffff" }}>
			<div className="container">
				{/* MAIN FOOTER AREA */}
				<div className="footer-main-area" style={{ padding: "50px 0 25px" }}>
					<div className="row g-4">
						{/* LEFT COLUMN: Logo, Tagline, Description, Workforce Promise, and Complete Contact Details */}
						<div className="col-xl-3 col-lg-4 col-md-12 mb-4 mb-lg-0">
							<div className="footer-widget footer-col-1 pe-xl-3">
								{/* Brand Logo & Intro */}
								<div className="logo-area mb-3">
									<Link href="/">
										<img src="/images/logos/enfycon-white.png" alt="enfycon" style={{ maxWidth: "140px" }} />
									</Link>
								</div>
								<h6 className="text-white mb-2" style={{ fontSize: "14px", fontWeight: "700" }}>
									{FOOTER_V2.tagline}
								</h6>
								<p className="desc mb-3" style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.7)" }}>
									{FOOTER_V2.description}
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
										{BRAND_LINES.secondary}
									</span>
								</div>

								{/* Contact Us, Headquarters Address, Phone, Email & Socials */}
								<div className="contact-details-block pt-1">
									<h6 className="text-white mb-2 fw-semibold" style={{ fontSize: "14px" }}>
										Contact Us
									</h6>
									<div className="mb-3">
										<small className="d-block text-uppercase mb-1" style={{ fontSize: "10px", letterSpacing: "0.08em", color: "#60a5fa" }}>
											Headquarters
										</small>
										<p className="address mb-0" style={{ fontSize: "12.5px", lineHeight: "1.5", color: "rgba(255,255,255,0.75)" }}>
											{footerData.contactInfo.address}
										</p>
									</div>
									<ul className="list-unstyled mb-3">
										<li className="mb-2">
											<a
												href={`tel:${footerData.contactInfo.phone}`}
												className="d-flex align-items-center gap-2 text-decoration-none"
												style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.85)" }}
											>
												<i className="fa-solid fa-phone text-primary" style={{ fontSize: "12px" }}></i>
												<span>{footerData.contactInfo.phone}</span>
											</a>
										</li>
										<li>
											<a
												href={`mailto:${footerData.contactInfo.email}`}
												className="d-flex align-items-center gap-2 text-decoration-none"
												style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.85)" }}
											>
												<i className="fa-solid fa-envelope text-primary" style={{ fontSize: "12px" }}></i>
												<span>{footerData.contactInfo.email}</span>
											</a>
										</li>
									</ul>
									<div className="social-icons d-flex gap-2">
										{footerData.socialLinks.map((social, index) => (
											<Link
												key={index}
												href={social.link}
												target="_blank"
												className="social-icon-link d-inline-flex align-items-center justify-content-center rounded-circle"
												style={{
													width: "32px",
													height: "32px",
													backgroundColor: "rgba(255,255,255,0.08)",
													color: "rgba(255,255,255,0.85)",
													fontSize: "12px",
													transition: "all 0.2s ease"
												}}
											>
												<i className={social.icon}></i>
											</Link>
										))}
									</div>
								</div>
							</div>
						</div>

						{/* RIGHT SECTION: Navigation Columns + AI Products Showcase + Global Markets Strip (All aligned from Services onwards) */}
						<div className="col-xl-9 col-lg-8 col-md-12">
							{/* ROW 1: Navigation Columns */}
							<div className="row g-4 mb-4">
								{/* Col 1: Services (6 items) */}
								<div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
									<div className="footer-widget widget-nav-menu">
										<h5 className="title">{FOOTER_V2.servicesTitle}</h5>
										<ul className="list-unstyled mb-0">
											{FOOTER_V2.services.map((service, index) => (
												<li key={index} className="mb-2">
													<Link href="/services" style={{ fontSize: "13.5px" }}>
														{service}
													</Link>
												</li>
											))}
										</ul>
									</div>
								</div>

								{/* Col 2: Industries (All 13 items split into 2 sub-columns: 7 + 6) */}
								<div className="col-xl-6 col-lg-6 col-md-12">
									<div className="footer-widget widget-nav-menu">
										<h5 className="title text-center mx-auto" style={{ margin: "0 auto 25px auto", display: "table" }}>
											{FOOTER_V2.industriesTitle}
										</h5>
										<div className="row g-2">
											<div className="col-6">
												<ul className="list-unstyled mb-0">
													{industriesCol1.map((industry, index) => (
														<li key={index} className="mb-2">
															<Link href="/industries" style={{ fontSize: "13px" }}>
																{industry}
															</Link>
														</li>
													))}
												</ul>
											</div>
											<div className="col-6">
												<ul className="list-unstyled mb-0">
													{industriesCol2.map((industry, index) => (
														<li key={index} className="mb-2">
															<Link href="/industries" style={{ fontSize: "13px" }}>
																{industry}
															</Link>
														</li>
													))}
												</ul>
											</div>
										</div>
									</div>
								</div>

								{/* Col 3: Company (8 items) */}
								<div className="col-xl-3 col-lg-3 col-md-6 col-sm-6">
									<div className="footer-widget widget-nav-menu">
										<h5 className="title">Company</h5>
										<ul className="list-unstyled mb-0">
											{footerData.company.map((item, index) => {
												let linkHref = item.link;
												if (item.label === "About Us") linkHref = "/about";
												if (item.label === "Contact Us") linkHref = "/contact-us";
												return (
													<li key={index} className="mb-2">
														<Link href={linkHref} style={{ fontSize: "13.5px" }}>
															{item.label}
														</Link>
													</li>
												);
											})}
										</ul>
									</div>
								</div>
							</div>

							{/* ROW 2: Dedicated AI Products & Platforms Showcase (Aligned from Services Onwards!) */}
							<div
								className="footer-products-showcase py-3 px-4 rounded mb-4"
								style={{
									backgroundColor: "rgba(255, 255, 255, 0.03)",
									border: "1px solid rgba(255, 255, 255, 0.08)"
								}}
							>
								<div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
									<h5 className="title text-white m-0" style={{ fontSize: "15px", fontWeight: "700" }}>
										<i className="tji-box text-primary me-2"></i>AI Products & Platforms
									</h5>
									<Link
										href="/products"
										className="text-primary text-decoration-none d-inline-flex align-items-center gap-1"
										style={{ fontSize: "13px", fontWeight: "600" }}
									>
										View All Products <i className="tji-arrow-right"></i>
									</Link>
								</div>

								<div className="row g-3">
									{productColumns.map((col, colIdx) => (
										<div key={colIdx} className="col-lg-3 col-md-6 col-sm-6">
											<ul className="list-unstyled mb-0">
												{col.map((prod, prodIdx) => (
													<li key={prodIdx} className="mb-2">
														<Link
															href={prod.link}
															className="d-flex align-items-center text-decoration-none"
															style={{ fontSize: "13.5px", color: "rgba(255, 255, 255, 0.8)", transition: "color 0.2s ease" }}
														>
															<i className="fa-solid fa-chevron-right me-2 text-primary" style={{ fontSize: "10px" }}></i>
															<span className="fw-medium">{prod.label}</span>
														</Link>
													</li>
												))}
											</ul>
										</div>
									))}
								</div>
							</div>

							{/* ROW 3: Global Markets Strip (Aligned with the Right Section) */}
							<div
								className="global-markets-strip py-3 px-4 rounded mb-2"
								style={{
									backgroundColor: "rgba(255, 255, 255, 0.05)",
									border: "1px solid rgba(255, 255, 255, 0.12)"
								}}
							>
								<div className="row align-items-center">
									<div className="col-md-8 mb-2 mb-md-0">
										<span
											className="fw-bold text-uppercase d-block mb-1"
											style={{ color: "#60a5fa", fontSize: "11px", letterSpacing: "1px" }}
										>
											{FOOTER_V2.globalTitle}
										</span>
										<h6 className="text-white fw-bold mb-1" style={{ fontSize: "14px", letterSpacing: "0.3px" }}>
											{FOOTER_V2.globalMarkets}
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
					</div>
				</div>

				{/* TIER 4: Copyright & Legal Sub-Footer */}
				<div
					className="footer-bottom text-center py-3"
					style={{
						borderTop: "1px solid rgba(255, 255, 255, 0.08)",
						fontSize: "13px",
						color: "rgba(255, 255, 255, 0.6)"
					}}
				>
					<div className="row align-items-center">
						<div className="col-md-6 text-md-start mb-2 mb-md-0">
							<p className="mb-0">
								© {new Date().getFullYear()} <span className="text-white fw-semibold">enfycon Inc</span>. All Rights Reserved.
							</p>
						</div>
						<div className="col-md-6 text-md-end">
							<div className="d-inline-flex gap-3">
								<Link href="/privacy-policy" className="text-decoration-none" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
									Privacy Policy
								</Link>
								<span>•</span>
								<Link href="/terms-and-conditions" className="text-decoration-none" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
									Terms & Conditions
								</Link>
								<span>•</span>
								<Link href="/cookie-policy" className="text-decoration-none" style={{ color: "rgba(255, 255, 255, 0.6)" }}>
									Cookie Policy
								</Link>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer2V2;
