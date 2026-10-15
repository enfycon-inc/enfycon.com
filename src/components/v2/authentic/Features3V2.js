"use client";
import React from "react";
import Link from "next/link";
import { ABOUT_V2 } from "@/data/v2/contentV2";

const differentiators = [
	{
		id: "tech-talent",
		icon: "fa-light fa-laptop-code",
		heading: "Technology + Talent",
		description: "We build the technology and bring together the teams that make it work.",
	},
	{
		id: "global-design",
		icon: "fa-light fa-globe",
		heading: "Global by Design",
		description: "Connected teams and delivery across markets, built around your business.",
	},
	{
		id: "industry-focused",
		icon: "fa-light fa-industry",
		heading: "Industry Focused",
		description: "Solutions shaped around your industry's workflows, workforce, and challenges.",
	},
	{
		id: "outcome-driven",
		icon: "fa-light fa-chart-line-up",
		heading: "Outcome Driven",
		description: "Every engagement is designed to move a measurable business outcome forward.",
	},
];

const values = [
	{
		id: 1,
		title: "Care",
		icon: "fa-light fa-hands-holding-heart",
		desc: "We care for our people, our clients, and our communities, fostering a culture of empathy and support.",
	},
	{
		id: 2,
		title: "Openness",
		icon: "fa-light fa-book-open",
		desc: "We embrace change and new ideas, believing that transparency and collaboration lead to the best outcomes.",
	},
	{
		id: 3,
		title: "Respect",
		icon: "fa-light fa-handshake",
		desc: "We treat everyone with dignity and respect, building strong relationships based on trust and mutual understanding.",
	},
	{
		id: 4,
		title: "Excellence",
		icon: "fa-light fa-medal",
		desc: "We strive for excellence in everything we do, setting high standards and continuously improving to deliver the best results.",
	},
	{
		id: 5,
		title: "Innovation",
		icon: "fa-light fa-lightbulb",
		desc: "We not only adapt to the future but create it, leveraging technology to solve complex challenges.",
	},
];

const Features3V2 = ({ id }) => {
	const { whatMakesUsDifferent } = ABOUT_V2 || {};

	return (
		<>
			{/* CLEAN, MINIMALIST STYLING FOR BOTH SECTIONS */}
			<style jsx>{`
				.clean-feature-card {
					background: #ffffff;
					border-radius: 16px;
					border: 1px solid #e2e8f0;
					box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
					padding: 44px 32px 38px;
					display: flex;
					flex-direction: column;
					height: 100%;
					transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
						box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1),
						border-color 0.28s ease;
				}
				.clean-feature-card:hover {
					transform: translateY(-6px);
					box-shadow: 0 20px 35px -10px rgba(15, 23, 42, 0.12);
					border-color: #3b82f6;
				}
				.clean-feature-icon {
					font-size: 52px;
					line-height: 1;
					color: #2563eb;
					margin-bottom: 28px;
					display: inline-block;
					transition: transform 0.25s ease, color 0.25s ease;
				}
				.clean-feature-card:hover .clean-feature-icon {
					transform: translateY(-3px) scale(1.06);
					color: #1d4ed8;
				}
				.clean-feature-title {
					font-size: 22px;
					font-weight: 700;
					color: #0f172a;
					line-height: 1.35;
					margin-bottom: 14px;
					letter-spacing: -0.01em;
				}
				.clean-feature-desc {
					font-size: 15px;
					font-weight: 400;
					color: #475569;
					line-height: 1.65;
					margin-bottom: 0;
				}

				@media (max-width: 991px) {
					.clean-feature-card {
						padding: 32px 24px 28px;
					}
					.clean-feature-icon {
						font-size: 44px;
						margin-bottom: 20px;
					}
					.clean-feature-title {
						font-size: 20px;
					}
				}
			`}</style>

			{/* SECTION 1: WHAT MAKES US DIFFERENT — CLEAN LIKE PICTURE 2 (NO BADGES, NO CHECKMARKS) */}
			<section
				className="enfycon-differentiators-section"
				style={{
					backgroundColor: "var(--tj-color-grey-1, #f1f5f9)",
					borderTop: "1px solid #e2e8f0",
					borderBottom: "1px solid #e2e8f0",
					padding: "90px 0 100px",
				}}
			>
				<div className="container" style={{ maxWidth: "1380px" }}>
					{/* Section Header */}
					<div className="row justify-content-center text-center mb-5">
						<div className="col-xl-8 col-lg-10">
							<span
								className="sub-title d-inline-flex align-items-center gap-2 mb-2"
								style={{
									color: "#2563eb",
									fontWeight: 600,
									fontSize: "13px",
									letterSpacing: "0.06em",
									textTransform: "uppercase",
								}}
							>
								<i className="tji-box" style={{ fontSize: "13px" }}></i> Why enfycon
							</span>
							<h2
								className="sec-title mb-3"
								style={{
									fontSize: "36px",
									fontWeight: 700,
									color: "#0f172a",
									letterSpacing: "-0.02em",
								}}
							>
								{whatMakesUsDifferent?.title || "What Makes Us Different?"}
							</h2>
							<p
								className="mx-auto mb-0"
								style={{
									fontSize: "17px",
									lineHeight: "1.65",
									color: "#475569",
									maxWidth: "700px",
								}}
							>
								We combine AI, engineering, data, security, and global talent to turn ambitious ideas into practical business outcomes.
							</p>
						</div>
					</div>

					{/* 4 Clean Minimalist Cards: Icon -> Title -> Description */}
					<div className="row g-4 justify-content-center">
						{differentiators.map((card) => (
							<div key={card.id} className="col-xl-3 col-lg-6 col-md-6 col-12">
								<div className="clean-feature-card">
									<div className="clean-feature-icon" aria-hidden="true">
										<i className={card.icon}></i>
									</div>
									<h3 className="clean-feature-title">{card.heading}</h3>
									<p className="clean-feature-desc">{card.description}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* SECTION 2: VALUES SECTION — 2ND PICTURE LAYOUT CLEANED UP */}
			<section
				id={id ? id : "choose"}
				className="tj-choose-section"
				style={{
					backgroundColor: "#ffffff",
					padding: "90px 0 100px",
				}}
			>
				<div className="container" style={{ maxWidth: "1380px" }}>
					<div className="row row-gap-4 align-items-stretch">
						{/* Slot 0 (Top Left): Openness */}
						<div className="col-lg-4 col-md-6 order-lg-0 order-1">
							<div className="clean-feature-card">
								<div className="clean-feature-icon" aria-hidden="true">
									<i className={values[1].icon}></i>
								</div>
								<h3 className="clean-feature-title">{values[1].title}</h3>
								<p className="clean-feature-desc">{values[1].desc}</p>
							</div>
						</div>

						{/* Slot 1 (Top Center): Central Heading & CTA */}
						<div className="col-lg-4 col-md-6 order-lg-1 order-0 d-flex align-items-center justify-content-center">
							<div className="text-center px-lg-3 py-4">
								<span
									className="sub-title d-inline-flex align-items-center gap-2 mb-2"
									style={{
										color: "#2563eb",
										fontWeight: 600,
										fontSize: "13px",
										letterSpacing: "0.06em",
										textTransform: "uppercase",
										backgroundColor: "#eff6ff",
										border: "1px solid rgba(37, 99, 235, 0.18)",
										padding: "5px 14px",
										borderRadius: "20px",
									}}
								>
									<i className="tji-box" style={{ fontSize: "13px" }}></i> Why enfycon?
								</span>
								<h2
									style={{
										fontSize: "32px",
										fontWeight: 700,
										color: "#0f172a",
										lineHeight: 1.25,
										letterSpacing: "-0.02em",
										margin: "14px 0 24px",
									}}
								>
									Driven by Values, Defined by Excellence.
								</h2>
								<Link
									href="/contact-us"
									className="tj-primary-btn"
									style={{
										display: "inline-flex",
										alignItems: "center",
										gap: "10px",
										padding: "14px 28px",
										borderRadius: "10px",
										fontWeight: 600,
									}}
								>
									<span className="btn-text">
										<span>Partner With Us</span>
									</span>
									<span className="btn-icon">
										<i className="tji-arrow-right-long"></i>
									</span>
								</Link>
							</div>
						</div>

						{/* Slot 2 (Top Right): Respect */}
						<div className="col-lg-4 col-md-6 order-lg-2 order-2">
							<div className="clean-feature-card">
								<div className="clean-feature-icon" aria-hidden="true">
									<i className={values[2].icon}></i>
								</div>
								<h3 className="clean-feature-title">{values[2].title}</h3>
								<p className="clean-feature-desc">{values[2].desc}</p>
							</div>
						</div>

						{/* Slot 3 (Bottom Left): Excellence */}
						<div className="col-lg-4 col-md-6 order-lg-3 order-3">
							<div className="clean-feature-card">
								<div className="clean-feature-icon" aria-hidden="true">
									<i className={values[3].icon}></i>
								</div>
								<h3 className="clean-feature-title">{values[3].title}</h3>
								<p className="clean-feature-desc">{values[3].desc}</p>
							</div>
						</div>

						{/* Slot 4 (Bottom Center): Care */}
						<div className="col-lg-4 col-md-6 order-lg-4 order-4">
							<div className="clean-feature-card">
								<div className="clean-feature-icon" aria-hidden="true">
									<i className={values[0].icon}></i>
								</div>
								<h3 className="clean-feature-title">{values[0].title}</h3>
								<p className="clean-feature-desc">{values[0].desc}</p>
							</div>
						</div>

						{/* Slot 5 (Bottom Right): Innovation */}
						<div className="col-lg-4 col-md-6 order-lg-5 order-5">
							<div className="clean-feature-card">
								<div className="clean-feature-icon" aria-hidden="true">
									<i className={values[4].icon}></i>
								</div>
								<h3 className="clean-feature-title">{values[4].title}</h3>
								<p className="clean-feature-desc">{values[4].desc}</p>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};

export default Features3V2;
