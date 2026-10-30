"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
const BranchShowcase = ({ category }) => {
    if (!category) return null;

    const { id: categoryId, name, desc, services = [] } = category;

    const pillarBadges = ["01", "02", "03", "04", "05"];
    const pillarThemes = [
        "Specialized Capability",
        "Platform Architecture",
        "Intelligent Experience",
        "Advanced Solutions",
        "Core Engineering"
    ];

    // Smooth scroll handler for anchor links
    const handleScrollTo = (e, targetId) => {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
            const headerOffset = 110;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    const colClass = services.length === 2 ? "col-lg-6 col-md-6" : "col-lg-4 col-md-6";

    return (
        <div className="branch-showcase-master">
            {/* Top Overview: Executive Architecture Pillars */}
            <section className="section-gap tj-service-section service-4">
                <div className="container">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-lg-9 col-md-11">
                            <div className="sec-heading">
                                <span className="sub-title d-inline-flex align-items-center gap-2 mb-2 text-primary fw-semibold text-uppercase" style={{ fontSize: "13px", letterSpacing: "1px" }}>
                                    <i className="tji-box"></i> Core Architecture
                                </span>
                                <h2 className="sec-title mb-3" style={{ fontSize: "36px", fontWeight: "700" }}>
                                    Enterprise Capability Pillars
                                </h2>
                                <p className="desc text-muted mb-0" style={{ fontSize: "16px", lineHeight: "1.7", maxWidth: "780px", margin: "0 auto" }}>
                                    Explore the specialized engineering disciplines and deployment models designed for enterprise scale.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Executive Pillar Cards Grid */}
                    <div className="row row-gap-4">
                        {services.map((service, idx) => {
                            const subbranchHref = `/services/${categoryId}/${service.id}`;
                            const targetAnchor = `pillar-${service.id}`;

                            return (
                                <div key={service.id} className={colClass}>
                                    <div
                                        className="h6-service-item h-100 d-flex flex-column p-4 border rounded-3 bg-white shadow-sm"
                                        style={{ transition: "all 0.3s ease" }}
                                    >
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <span
                                                className="badge bg-primary text-white px-3 py-2 rounded-pill fw-semibold"
                                                style={{ fontSize: "11px", letterSpacing: "1px" }}
                                            >
                                                PILLAR {pillarBadges[idx] || `0${idx + 1}`}
                                            </span>
                                            <span className="text-muted fw-semibold" style={{ fontSize: "12px", textTransform: "uppercase" }}>
                                                {pillarThemes[idx] || "Capability"}
                                            </span>
                                        </div>

                                        <div className="h6-service-thumb mb-3 overflow-hidden rounded-3" style={{ height: "200px" }}>
                                            <Link href={subbranchHref}>
                                                <Image
                                                    src={service.img4 || "/images/service/service-details.webp"}
                                                    alt={service.title}
                                                    width={400}
                                                    height={220}
                                                    className="w-100 h-100 object-fit-cover"
                                                    style={{ transition: "transform 0.5s ease" }}
                                                />
                                            </Link>
                                        </div>

                                        <h4 className="title mb-2" style={{ fontSize: "20px", fontWeight: "700" }}>
                                            <Link href={subbranchHref} className="text-decoration-none text-dark">
                                                {service.title}
                                            </Link>
                                        </h4>

                                        {service.catchyTitle && (
                                            <p className="text-primary fw-medium mb-3" style={{ fontSize: "14px" }}>
                                                {service.catchyTitle}
                                            </p>
                                        )}

                                        <p className="desc text-muted mb-4 flex-grow-1" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                                            {service.contextDescription || service.desc}
                                        </p>

                                        <div className="pt-2 border-top d-flex align-items-center justify-content-between">
                                            <a
                                                href={`#${targetAnchor}`}
                                                onClick={(e) => handleScrollTo(e, targetAnchor)}
                                                className="text-decoration-none text-primary fw-semibold d-inline-flex align-items-center gap-2"
                                                style={{ fontSize: "13px", cursor: "pointer" }}
                                            >
                                                <span>View Overview</span>
                                                <i className="fa-solid fa-arrow-down" style={{ fontSize: "12px" }}></i>
                                            </a>
                                            <Link
                                                href={subbranchHref}
                                                className="text-btn d-inline-flex align-items-center justify-content-center rounded-circle"
                                                style={{
                                                    width: "36px",
                                                    height: "36px",
                                                    backgroundColor: "var(--tj-color-theme-primary, #0d6efd)",
                                                    color: "#ffffff"
                                                }}
                                            >
                                                <i className="tji-arrow-right-long"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* THREE PROMINENT SPOTLIGHT SECTIONS (ONE FOR EACH SUBBRANCH) */}
            <div className="branch-deep-dive-sections">
                {services.map((service, idx) => {
                    const isEven = idx % 2 === 0;
                    const subbranchHref = `/services/${categoryId}/${service.id}`;
                    const challenges = service.challenges || [];
                    const benefits = service.keyBenefits || [];

                    // Paragraphs from overview
                    const overviewText = service.overview || service.desc || "";
                    const paragraphs = overviewText.split("\n").filter((p) => p.trim().length > 0);
                    const leadParagraph = paragraphs[0] || service.desc;
                    const secondaryParagraph = paragraphs[1] || "";

                    return (
                        <section
                            key={service.id}
                            id={`pillar-${service.id}`}
                            className={`subbranch-spotlight-section section-gap ${
                                !isEven ? "bg-light border-top border-bottom" : "bg-white"
                            }`}
                        >
                            <div className="container">
                                <div className={`row align-items-center g-5 ${!isEven ? "flex-lg-row-reverse" : ""}`}>
                                    {/* Visual Column */}
                                    <div className="col-lg-5">
                                        <div className="spotlight-visual-wrapper position-relative">
                                            <div className="spotlight-image-card overflow-hidden rounded-4 shadow-lg position-relative">
                                                <Image
                                                    src={service.img4 || "/images/service/service-details.webp"}
                                                    alt={service.title}
                                                    width={580}
                                                    height={420}
                                                    className="w-100 object-fit-cover"
                                                    style={{ height: "420px" }}
                                                />
                                                <div
                                                    className="position-absolute bottom-0 start-0 w-100 p-4 text-white"
                                                    style={{
                                                        background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(11,19,43,0.92) 100%)"
                                                    }}
                                                >
                                                    <span className="badge bg-primary text-white mb-2 px-3 py-1 fw-bold" style={{ fontSize: "11px", letterSpacing: "1px" }}>
                                                        PILLAR {pillarBadges[idx] || `0${idx + 1}`}
                                                    </span>
                                                    <h5 className="text-white mb-1 fw-bold" style={{ fontSize: "18px" }}>
                                                        {service.title}
                                                    </h5>
                                                    <p className="text-white-50 mb-0" style={{ fontSize: "13px" }}>
                                                        {service.catchyTitle}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Column */}
                                    <div className="col-lg-7">
                                        <div className="spotlight-content ps-lg-3">
                                            {/* Eyebrow & Number */}
                                            <div className="sec-heading mb-3">
                                                <span className="sub-title d-inline-flex align-items-center gap-2 mb-2">
                                                    <i className="tji-box"></i> Pillar {pillarBadges[idx] || `0${idx + 1}`} • {pillarThemes[idx] || "Capability"}
                                                </span>
                                                <h2 className="sec-title mb-2" style={{ fontSize: "34px", fontWeight: "700", lineHeight: "1.25" }}>
                                                    {service.title}
                                                </h2>
                                                {service.catchyTitle && (
                                                    <h5 className="text-primary fw-semibold mb-3" style={{ fontSize: "16px" }}>
                                                        {service.catchyTitle}
                                                    </h5>
                                                )}
                                            </div>

                                            {/* Overview Text */}
                                            <p className="desc text-muted mb-3" style={{ fontSize: "16px", lineHeight: "1.7" }}>
                                                {leadParagraph}
                                            </p>

                                            {secondaryParagraph && (
                                                <p className="desc text-muted mb-4 d-none d-md-block" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                                                    {secondaryParagraph.slice(0, 220)}...
                                                </p>
                                            )}

                                            {/* Key Capabilities / Challenges Solved */}
                                            {challenges.length > 0 && (
                                                <div className="mb-4">
                                                    <h6 className="text-uppercase fw-bold text-dark mb-3" style={{ fontSize: "12px", letterSpacing: "1px" }}>
                                                        Critical Architectural Roadblocks Solved:
                                                    </h6>
                                                    <div className="row g-3">
                                                        {challenges.slice(0, 2).map((ch, cIdx) => (
                                                            <div key={cIdx} className="col-sm-6">
                                                                <div className="p-3 rounded-3 border bg-white h-100 shadow-sm">
                                                                    <div className="d-flex align-items-center gap-2 mb-1">
                                                                        <i className="fa-solid fa-circle-check text-primary" style={{ fontSize: "14px" }}></i>
                                                                        <span className="fw-semibold text-dark" style={{ fontSize: "14px" }}>
                                                                            {ch.title}
                                                                        </span>
                                                                    </div>
                                                                    <p className="text-muted mb-0" style={{ fontSize: "12px", lineHeight: "1.5" }}>
                                                                        {ch.desc?.slice(0, 110)}...
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Key Benefits List */}
                                            {benefits.length > 0 && (
                                                <div className="mb-4 pb-2">
                                                    <h6 className="text-uppercase fw-bold text-dark mb-2" style={{ fontSize: "12px", letterSpacing: "1px" }}>
                                                        Key Enterprise Outcomes:
                                                    </h6>
                                                    <ul className="list-unstyled row g-2 mb-0">
                                                        {benefits.slice(0, 3).map((ben, bIdx) => (
                                                            <li key={bIdx} className="col-sm-6 d-flex align-items-center gap-2">
                                                                <i className="fa-solid fa-check text-primary" style={{ fontSize: "13px" }}></i>
                                                                <span className="text-dark fw-medium" style={{ fontSize: "14px" }}>
                                                                    {ben.title}
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {/* Action Button using Classic ButtonPrimary */}
                                            <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
                                                <ButtonPrimary
                                                    url={subbranchHref}
                                                    text={`Explore ${service.title}`}
                                                />
                                                <Link
                                                    href="/contact-us"
                                                    className="btn btn-outline-dark rounded-pill px-4 py-3 fw-semibold"
                                                    style={{ fontSize: "14px" }}
                                                >
                                                    Talk to Specialists
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
};

export default BranchShowcase;
