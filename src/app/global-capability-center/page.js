"use client";
import React from "react";
import Image from "next/image";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

const GCCPage = () => {
	const whyEnfycon = [
		{ title: "Speed to Market", icon: "fa-light fa-rocket", desc: "Launch your GCC faster without long setup cycles." },
		{ title: "Cost Efficiency", icon: "fa-light fa-piggy-bank", desc: "Avoid large upfront investments in infrastructure and operations." },
		{ title: "Scalability", icon: "fa-light fa-chart-line-up", desc: "Expand or optimize your team size based on business demand." },
		{ title: "Operational Control", icon: "fa-light fa-sliders-up", desc: "Maintain full control over your teams, processes, and deliverables." },
		{ title: "India Advantage", icon: "fa-light fa-globe-asia", desc: "Leverage India’s strong talent pool across IT and non-IT domains." }
	];

	return (
		<div>
			<BackToTop />
			<Header />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Global Capability Center"} text={"GCC Facility Provider"} />

						{/* About GCC Section with Image */}
						<section className="tj-about-section section-gap">
							<div className="container">
								<div className="row align-items-center">
									<div className="col-xl-6 col-lg-6 mb-5 mb-lg-0">
										<div className="about-img-area wow fadeInLeft" data-wow-delay=".2s">
											<div className="about-img overflow-hidden rounded shadow-lg" style={{position: 'relative', border: '5px solid #fff'}}>
												<Image
													src="/images/about/about-us.jpg"
													alt="About Enfycon GCC"
													width={650}
													height={500}
													style={{width: '100%', height: 'auto', objectFit: 'cover'}}
												/>
												<div className="position-absolute bottom-0 start-0 p-4 bg-primary text-white m-3 rounded shadow" style={{maxWidth: '250px'}}>
													<h3 className="text-white mb-2 fw-bold">100%</h3>
													<p className="mb-0 fw-medium">Focus on your business outcomes.</p>
												</div>
											</div>
										</div>
									</div>
									<div className="col-xl-6 col-lg-6">
										<div className="about-content-area style-1 wow fadeInRight" data-wow-delay=".2s">
											<div className="sec-heading mb-4">
												<span className="sub-title"><i className="tji-box"></i> About GCC</span>
												<h2 className="sec-title title-anim">
													Fast, Efficient & Controlled <span>Offshore Ops.</span>
												</h2>
											</div>
											<div className="desc">
												<p className="mb-4 fs-5 text-dark">
													Enfycon India Private Limited enables global organizations to establish and scale their Global Capability Centers (GCCs) in India with speed, control, and cost efficiency.
												</p>
												<p className="mb-4">
													We act as a strategic facility and operations partner, helping multinational companies build offshore capabilities without the complexity of setting up and managing infrastructure independently.
												</p>
												<ul className="list-unstyled mb-0">
													<li className="mb-3 d-flex"><i className="fa-solid fa-circle-check text-primary fs-5 me-3 mt-1"></i> <div><strong>Facility Partner:</strong> Modern, ready-to-use office infrastructure.</div></li>
													<li className="d-flex"><i className="fa-solid fa-circle-check text-primary fs-5 me-3 mt-1"></i> <div><strong>Operations Management:</strong> We handle everything else, letting you focus on growth.</div></li>
												</ul>
											</div>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Divider */}
						<div className="container"><div className="border-bottom opacity-25"></div></div>

						{/* Section Wise Detail 1: Infrastructure */}
						<section className="tj-service-details pt-100 pb-100 bg-gray-1">
							<div className="container">
								<div className="row align-items-center">
									<div className="col-lg-6 mb-5 mb-lg-0 order-lg-2">
										<div className="service-details-img wow fadeInRight" data-wow-delay=".2s">
											<Image src="/images/service/offshore-dedicated-teams.png" alt="Infrastructure" width={600} height={400} className="rounded shadow-lg w-100 h-auto" />
										</div>
									</div>
									<div className="col-lg-6 order-lg-1">
										<div className="service-details-content pe-lg-5 wow fadeInLeft" data-wow-delay=".2s">
											<div className="sec-heading mb-4">
												<span className="sub-title"><i className="tji-box"></i> What We Do</span>
												<h2 className="sec-title">1. Fully Managed GCC <span>Infrastructure</span></h2>
											</div>
											<p className="mb-4">We provide state-of-the-art office spaces and secure IT infrastructure customized to your brand and technical requirements.</p>
											<div className="row">
												<div className="col-md-6 mb-3">
													<div className="d-flex align-items-center p-3 bg-white rounded shadow-sm border-start border-primary border-4">
														<i className="fa-light fa-building text-primary fs-3 me-3"></i>
														<span className="fw-medium">Ready-to-use Spaces</span>
													</div>
												</div>
												<div className="col-md-6 mb-3">
													<div className="d-flex align-items-center p-3 bg-white rounded shadow-sm border-start border-primary border-4">
														<i className="fa-light fa-shield-check text-primary fs-3 me-3"></i>
														<span className="fw-medium">Secure IT Env</span>
													</div>
												</div>
												<div className="col-md-6 mb-3">
													<div className="d-flex align-items-center p-3 bg-white rounded shadow-sm border-start border-primary border-4">
														<i className="fa-light fa-arrows-maximize text-primary fs-3 me-3"></i>
														<span className="fw-medium">Scalable Seating</span>
													</div>
												</div>
												<div className="col-md-6 mb-3">
													<div className="d-flex align-items-center p-3 bg-white rounded shadow-sm border-start border-primary border-4">
														<i className="fa-light fa-server text-primary fs-3 me-3"></i>
														<span className="fw-medium">Business Continuity</span>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Section Wise Detail 2: Build-Operate */}
						<section className="tj-service-details pt-100 pb-100">
							<div className="container">
								<div className="row align-items-center">
									<div className="col-lg-6 mb-5 mb-lg-0">
										<div className="service-details-img wow fadeInLeft" data-wow-delay=".2s">
											<Image src="/images/service/ai-agentic-solutions.jpg" alt="Build-Operate-Support" width={600} height={400} className="rounded shadow-lg w-100 h-auto" />
										</div>
									</div>
									<div className="col-lg-6">
										<div className="service-details-content ps-lg-5 wow fadeInRight" data-wow-delay=".2s">
											<div className="sec-heading mb-4">
												<h2 className="sec-title">2. Build-Operate-Support <span>Model</span></h2>
											</div>
											<p className="mb-4">Our comprehensive model allows you to rapidly set up your GCC within weeks, while we provide ongoing operational support and governance.</p>
											<ul className="list-unstyled">
												<li className="mb-3 d-flex align-items-start">
													<i className="fa-solid fa-check text-primary mt-1 me-3"></i>
													<div><strong>Rapid Setup:</strong> Get your specialized teams running in weeks, not months.</div>
												</li>
												<li className="mb-3 d-flex align-items-start">
													<i className="fa-solid fa-check text-primary mt-1 me-3"></i>
													<div><strong>Governance:</strong> Strict oversight to ensure quality and operational efficiency.</div>
												</li>
												<li className="d-flex align-items-start">
													<i className="fa-solid fa-check text-primary mt-1 me-3"></i>
													<div><strong>Transition Flexibility:</strong> Option to operate independently or remain managed.</div>
												</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Section Wise Detail 3: Talent */}
						<section className="tj-service-details pt-100 pb-100 bg-gray-1">
							<div className="container">
								<div className="row align-items-center">
									<div className="col-lg-6 mb-5 mb-lg-0 order-lg-2">
										<div className="service-details-img wow fadeInRight" data-wow-delay=".2s">
											<Image src="/images/service/domestic-it-staffing.png" alt="Talent Enablement" width={600} height={400} className="rounded shadow-lg w-100 h-auto" />
										</div>
									</div>
									<div className="col-lg-6 order-lg-1">
										<div className="service-details-content pe-lg-5 wow fadeInLeft" data-wow-delay=".2s">
											<div className="sec-heading mb-4">
												<h2 className="sec-title">3. Talent Enablement <span>Support</span></h2>
											</div>
											<p className="mb-4">Leverage our expertise in the local market to attract, hire, and manage top-tier talent tailored to your specific technical and cultural needs.</p>
											<div className="d-flex flex-wrap gap-3">
												<span className="badge bg-white text-dark border border-primary p-3 fs-6 rounded-pill"><i className="fa-light fa-magnifying-glass text-primary me-2"></i> Hiring & Onboarding</span>
												<span className="badge bg-white text-dark border border-primary p-3 fs-6 rounded-pill"><i className="fa-light fa-users text-primary me-2"></i> Workforce Management</span>
												<span className="badge bg-white text-dark border border-primary p-3 fs-6 rounded-pill"><i className="fa-light fa-network-wired text-primary me-2"></i> Global Integration</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Why Enfycon Section */}
						<section className="tj-choose-section section-gap position-relative overflow-hidden bg-primary">
							<div className="bg-shape-1 position-absolute top-0 start-0 opacity-25">
								<img src="/images/shape/pattern-2.svg" alt="" />
							</div>
							<div className="container position-relative" style={{zIndex: 2}}>
								<div className="row">
									<div className="col-12">
										<div className="sec-heading text-center mb-5">
											<span className="sub-title text-white"><i className="tji-box"></i> Why Enfycon</span>
											<h2 className="sec-title text-white title-anim">The Advantages We Bring</h2>
										</div>
									</div>
								</div>
								<div className="row row-gap-4">
									{whyEnfycon.map((item, idx) => (
										<div key={idx} className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={`${0.2 + (idx * 0.1)}s`}>
											<div className="choose-box h-100 bg-white" style={{ borderRadius: '15px' }}>
												<div className="choose-content">
													<div className="choose-icon text-primary bg-light rounded-circle d-flex align-items-center justify-content-center" style={{width: '70px', height: '70px', marginBottom: '20px'}}>
														<i className={`${item.icon} fs-3`}></i>
													</div>
													<h4 className="title text-dark">{item.title}</h4>
													<p className="desc text-secondary">{item.desc}</p>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</section>

						{/* Engagement Models (Image Cards) */}
						<section className="tj-service-section section-gap">
							<div className="container">
								<div className="row justify-content-center">
									<div className="col-lg-8">
										<div className="sec-heading text-center mb-5">
											<span className="sub-title wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i> Flexible Engagements</span>
											<h2 className="sec-title title-anim">Engagement Models</h2>
										</div>
									</div>
								</div>
								<div className="row row-gap-4">
									<div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".3s">
										<div className="card border-0 h-100 shadow-sm rounded-4 overflow-hidden">
											<Image src="/images/service/advanced-analytics.jpg" alt="Dedicated GCC" width={400} height={250} className="w-100 h-auto" style={{objectFit: "cover"}} />
											<div className="card-body p-4 text-center">
												<h4 className="card-title mb-3">Dedicated GCC Setup</h4>
												<p className="card-text text-muted mb-4">Fully customized and branded for your organization's specific requirements.</p>
												<a href="/contact-us" className="text-primary fw-medium text-decoration-none">Learn More <i className="fa-regular fa-arrow-right ms-1"></i></a>
											</div>
										</div>
									</div>
									<div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
										<div className="card border-0 h-100 shadow-sm rounded-4 overflow-hidden">
											<Image src="/images/service/cybersecurity-banner.png" alt="Shared Facility" width={400} height={250} className="w-100 h-auto" style={{objectFit: "cover"}} />
											<div className="card-body p-4 text-center">
												<h4 className="card-title mb-3">Shared Facility Model</h4>
												<p className="card-text text-muted mb-4">Cost-effective, plug-and-play setup within our ready-to-use premium infrastructure.</p>
												<a href="/contact-us" className="text-primary fw-medium text-decoration-none">Learn More <i className="fa-regular fa-arrow-right ms-1"></i></a>
											</div>
										</div>
									</div>
									<div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".5s">
										<div className="card border-0 h-100 shadow-sm rounded-4 overflow-hidden">
											<Image src="/images/service/data-engineering.jpg" alt="Hybrid Model" width={400} height={250} className="w-100 h-auto" style={{objectFit: "cover"}} />
											<div className="card-body p-4 text-center">
												<h4 className="card-title mb-3">Hybrid Model</h4>
												<p className="card-text text-muted mb-4">A perfect blend of our managed services and your complete client-side control.</p>
												<a href="/contact-us" className="text-primary fw-medium text-decoration-none">Learn More <i className="fa-regular fa-arrow-right ms-1"></i></a>
											</div>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Target Audience List styling */}
						<section className="tj-team-section pb-100">
							<div className="container bg-light rounded-4 p-5 shadow-sm">
								<div className="row align-items-center">
									<div className="col-lg-5 mb-4 mb-lg-0">
										<div className="sec-heading mb-0">
											<span className="sub-title"><i className="tji-box"></i> Target Audience</span>
											<h2 className="sec-title">Who We Work <span>With</span></h2>
											<p className="mt-3">We partner with a diverse range of organizations looking to establish a robust offshore presence in India.</p>
										</div>
									</div>
									<div className="col-lg-7">
										<div className="row">
											<div className="col-md-6 mb-4">
												<div className="d-flex align-items-center">
													<div className="icon bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center me-3" style={{width: 50, height: 50, minWidth: 50}}>
														<i className="fa-light fa-building fs-4"></i>
													</div>
													<h6 className="mb-0 leading-tight">Multinational corporations setting up offshore delivery centers</h6>
												</div>
											</div>
											<div className="col-md-6 mb-4">
												<div className="d-flex align-items-center">
													<div className="icon bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center me-3" style={{width: 50, height: 50, minWidth: 50}}>
														<i className="fa-light fa-chart-mixed fs-4"></i>
													</div>
													<h6 className="mb-0 leading-tight">Enterprises expanding existing GCC operations</h6>
												</div>
											</div>
											<div className="col-md-6 mb-4 mb-md-0">
												<div className="d-flex align-items-center">
													<div className="icon bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center me-3" style={{width: 50, height: 50, minWidth: 50}}>
														<i className="fa-light fa-users-medical fs-4"></i>
													</div>
													<h6 className="mb-0 leading-tight">Staffing and consulting firms building dedicated offshore teams</h6>
												</div>
											</div>
											<div className="col-md-6">
												<div className="d-flex align-items-center">
													<div className="icon bg-white text-primary rounded-circle shadow-sm d-flex align-items-center justify-content-center me-3" style={{width: 50, height: 50, minWidth: 50}}>
														<i className="fa-light fa-rocket-launch fs-4"></i>
													</div>
													<h6 className="mb-0 leading-tight">Startups scaling global delivery functions</h6>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</section>

						{/* Robust Partner With Us CTA Section */}
						<section className="tj-cta-section text-center section-gap bg-primary position-relative overflow-hidden">
							<div className="bg-shape-1 position-absolute top-0 start-0 opacity-25">
								<img src="/images/shape/pattern-2.svg" alt="" />
							</div>
							<div className="container position-relative" style={{ zIndex: 2 }}>
								<div className="row justify-content-center">
									<div className="col-lg-8">
										<div className="sec-heading text-center mb-5">
											<span className="sub-title text-white wow fadeInUp" data-wow-delay=".2s"><i className="tji-box"></i> Partner With Us</span>
											<h2 className="sec-title text-white title-anim">
												Execute your offshore strategy with confidence.
											</h2>
											<p className="desc text-white mt-4 opacity-75 fs-5 wow fadeInUp" data-wow-delay=".4s">
												Enfycon India Private Limited is more than a facility provider. We are your execution partner in building a strong, scalable, and efficient Global Capability Center in India.
											</p>
										</div>
										<div className="d-flex flex-wrap justify-content-center gap-4 wow fadeInUp" data-wow-delay=".6s">
											<a href="mailto:info@enfycon.com" className="tj-primary-btn btn-white">
												<span className="btn-text">
													<span className="text-dark">Email Us</span>
												</span>
												<span className="btn-icon text-dark">
													<i className="tji-arrow-right-long"></i>
												</span>
											</a>
											<a href="/contact-us" className="tj-primary-btn btn-white">
												<span className="btn-text">
													<span className="text-dark">Contact Us</span>
												</span>
												<span className="btn-icon text-dark">
													<i className="tji-arrow-right-long"></i>
												</span>
											</a>
										</div>
									</div>
								</div>
							</div>
						</section>

					</main>
					<Footer2 />
				</div>
			</div>
			<ClientWrapper />
		</div>
	);
};

export default GCCPage;
