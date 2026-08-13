"use client";
import ServiceCard from "@/components/shared/cards/ServiceCard7";
import ServicesSlider3 from "@/components/shared/services/ServicesSlider3";
import { serviceCategories } from "@/data/servicesData";
import Link from "next/link";
import { useState, useRef } from "react";

const Services6 = () => {
	const [activeTab, setActiveTab] = useState(0);

	const prevRef = useRef(null);
	const nextRef = useRef(null);

	const tabs = serviceCategories;

	return (
		<section className="h6-service section-gap bg-dark">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="sec-heading sec-heading-left style-2 style-6 ">
							<span className="sub-title">
								<i className="tji-box"></i>OUR Services
							</span>
							<h2
								className="sec-title"
								style={{
									backgroundImage: "linear-gradient(90deg, #8fa1d0 0%, #4361ee 80%, #8fa1d0 100%)",
									WebkitBackgroundClip: "text",
									backgroundClip: "text",
									WebkitTextFillColor: "transparent",
									color: "transparent"
								}}
							>
								Innovative Solutions for Modern Enterprises
							</h2>
						</div>
					</div>
				</div>

				{/* Desktop View (Tabs + Slider) */}
				<div className="d-none d-lg-block">
					{/* Tabs Navigation */}
					<div className="row mb-5 justify-content-center">
						<div className="col-12 col-lg-12">
							<ul className="service-tabs d-flex flex-wrap  gap-1 list-unstyled border-bottom pb-2 border-secondary" style={{ borderColor: "rgba(255,255,255,0.1)!important" }}>
								{tabs.map((tab, index) => (
									<li key={index} className="nav-item">
										<button
											className={`nav-link bg-transparent border-0 px-3 py-2 w-full service-tab-btn ${activeTab === index
												? "text-white fw-bold active"
												: "inactive-tab"
												}`}
											onClick={() => setActiveTab(index)}
											style={{
												transition: "all 0.3s ease",
												cursor: "pointer",
												fontSize: "16px",
												position: "relative",
												width: "100%",
												textAlign: "left",

											}}
										>
											{tab.name}
											{activeTab === index && (
												<span
													style={{
														position: "absolute",
														bottom: "-9px",
														left: "0",
														width: "100%",
														height: "2px",
														backgroundColor: "#ffffff",
													}}
												/>
											)}
										</button>
									</li>
								))}
							</ul>
						</div>
					</div>

					{/* Tab Content */}
					<div className="row mb-4 align-items-end justify-content-between">
						<div className="col-lg-8 col-12">
							<div className="tab-content-header mb-4 mb-lg-0">
								<h3 className="section-title text-white mb-3 wow fadeInUp" data-wow-delay=".3s">
									{tabs[activeTab].title}
								</h3>
								<p className="text-light opacity-80 wow fadeInUp" data-wow-delay=".4s" style={{ maxWidth: "700px" }}>
									{tabs[activeTab].desc}
								</p>
							</div>
						</div>
						<div className="col-lg-4 col-12 text-end">
							<div className="slider-navigation d-flex justify-content-lg-end justify-content-start mb-4 gap-2 wow fadeInUp" data-wow-delay=".5s">
								<button ref={prevRef} className="service-3-prev slider-prev service-nav-btn">
									<span className="anim-icon">
										<i className="tji-arrow-left"></i>
										<i className="tji-arrow-left"></i>
									</span>
								</button>
								<button ref={nextRef} className="service-3-next slider-next service-nav-btn">
									<span className="anim-icon">
										<i className="tji-arrow-right"></i>
										<i className="tji-arrow-right"></i>
									</span>
								</button>
							</div>
						</div>
					</div>

					<div className="row ">
						<div className="col-12 ">
							<ServicesSlider3 services={tabs[activeTab].services} categoryId={tabs[activeTab].id} hideNavigation={true} prevRef={prevRef} nextRef={nextRef} />
						</div>
					</div>
				</div>

				{/* Mobile View (List of Categories) */}
				<div className="d-block d-lg-none">
					<div className="row">
						{tabs.map((tab, index) => (
							<div key={index} className="col-12 mb-5">
								<div className="mobile-service-category">
									<h3 className="section-title text-white mb-3">
										<Link href={`/services/${tab.id}`}>{tab.title}</Link>
									</h3>
									<p className="text-light opacity-75 mb-4">
										{tab.desc}
									</p>
									<div className="mobile-service-card">
										{/* Show the first service card as representative */}
										{tab.services && tab.services.length > 0 && (
											<ServiceCard service={tab.services[0]} categoryId={tab.id} idx={0} />
										)}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Services6;
