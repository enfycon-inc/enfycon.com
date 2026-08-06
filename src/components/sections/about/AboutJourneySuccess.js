"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import modifyNumber from "@/libs/modifyNumber";

const metrics = [
    { number: "20+", label: "Global Enterprise Clients", icon: "fa-regular fa-building", detail: "Fortune 500 & Tech Leaders" },
    { number: "99.4%", label: "On-Time SLA Delivery", icon: "fa-regular fa-clock-check", detail: "Transparent Governance" },
    { number: "2", label: "Global Delivery Hubs", icon: "fa-regular fa-globe", detail: "USA & India Operations" },
    { number: "100%", label: "IP & Compliance Standards", icon: "fa-regular fa-shield-check", detail: "Zero-Trust & DevSecOps" }
];

const journeyMilestones = [
    {
        year: "2018",
        phase: "Founding & Core Vision",
        title: "Establishing Enterprise Technology Roots",
        subtitle: "Inception & Human-Centric Philosophy",
        desc: "Founded by Ashutosh Dash to deliver human-centric enterprise tech & advisory solutions built on trust and engineering integrity.",
        primaryImage: "/images/history/history-inception.png",
        secondaryImage: "/images/service/enterprise-modernization..jpg",
        rotationFront: "-3deg",
        rotationBack: "5deg",
        highlights: [
            "Incorporated in United States & India",
            "Initial Enterprise Cloud Architecture Mandates",
            "Built Core Engineering & Advisory Team"
        ]
    },
    {
        year: "2019",
        phase: "Building Foundations",
        title: "Client Partnership & Value Creation",
        subtitle: "Scaling Long-Term Enterprise Relationships",
        desc: "Established zero-friction governance and multi-cloud transformation practices across Fortune 500 client relationships.",
        primaryImage: "/images/history/history-foundation.png",
        secondaryImage: "/images/service/us-it-staffing.png",
        rotationFront: "4deg",
        rotationBack: "-4deg",
        highlights: [
            "Multi-Year Enterprise Transformation Deals",
            "Zero-Friction Client Governance Protocols",
            "Expanded Multi-Cloud Engineering Practice"
        ]
    },
    {
        year: "2021",
        phase: "Global Expansion",
        title: "Dual-Geography & GCC Enablement",
        subtitle: "Establishing 24/7 Global Capability Centers",
        desc: "Expanded delivery hubs across USA and India for seamless dual-geography Global Capability Center (GCC) engineering scale.",
        primaryImage: "/images/history/history-expansion.png",
        secondaryImage: "/images/service/offshore-dedicated-teams.png",
        rotationFront: "-4deg",
        rotationBack: "6deg",
        highlights: [
            "Dual US-India Delivery Ecosystem",
            "Turnkey GCC Enablement Solutions",
            "24/7 Extended Engineering Operations"
        ]
    },
    {
        year: "2024",
        phase: "AI-Led Innovation",
        title: "Platform Modernization & Product Engineering",
        subtitle: "Integrating DevSecOps & Enterprise AI",
        desc: "Evolved into AI-led product engineering, automated DevSecOps pipelines, and domain solutions for Banking & HCM sectors.",
        primaryImage: "/images/history/history-innovation.png",
        secondaryImage: "/images/service/ai-first-platforms.jpg",
        rotationFront: "3deg",
        rotationBack: "-5deg",
        highlights: [
            "AI-Driven Platform Engineering Practice",
            "Specialized Banking & HCM Solutions",
            "Automated CI/CD & Security Pipelines"
        ]
    },
    {
        year: "2026",
        phase: "Agentic Era & Strategic Scale",
        title: "Intelligent Workflows & Strategic Ecosystems",
        subtitle: "Pioneering Autonomous Enterprise Platforms",
        desc: "Pioneering agentic AI workflows, machine learning systems, and strategic enterprise partnerships driving high ROI.",
        primaryImage: "/images/history/history-partnerships.png",
        secondaryImage: "/images/service/ai-agentic-solutions.jpg",
        rotationFront: "-3deg",
        rotationBack: "4deg",
        highlights: [
            "Agentic AI & Autonomous Solution Suite",
            "Intelligent Workforce & Analytics Engines",
            "Strategic Government & Industry Partnerships"
        ]
    }
];

const AboutJourneySuccess = () => {
    return (
        <section id="history" className="tj-history-area section-gap bg-gray-1 overflow-hidden">
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-8">
                        <div className="sec-heading style-4 mb-3 text-center">
                            <span className="sub-title wow fadeInUp" data-wow-delay=".2s">
                                <i className="tji-box"></i>Our Strategic Roadmap
                            </span>
                            <h2 className="sec-title mt-2 wow fadeInUp" data-wow-delay=".3s">
                                Milestones of Our <span>Success</span>
                            </h2>
                        </div>
                        <p className="text-secondary wow fadeInUp" data-wow-delay=".4s" style={{ fontSize: "16px", lineHeight: "1.6" }}>
                            A continuous evolution connecting our founding roots to the AI-first era. Scroll down to explore each milestone.
                        </p>
                    </div>
                </div>

                {/* Integrated Metrics Highlights Bar */}
                <div className="row row-gap-4 justify-content-center mb-5">
                    {metrics.map((item, idx) => (
                        <div key={idx} className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay={`${0.2 + idx * 0.1}s`}>
                            <div
                                className="bg-white p-4 text-center rounded-4 shadow-sm border h-100"
                                style={{
                                    borderColor: "#e2e8f0",
                                    borderRadius: "18px",
                                    transition: "all 0.3s ease"
                                }}
                            >
                                <div className="mb-2 text-primary" style={{ fontSize: "22px", color: "#2563eb" }}>
                                    <i className={item.icon}></i>
                                </div>
                                <h3 className="fw-extrabold mb-1" style={{ fontSize: "34px", color: "#0d1322", letterSpacing: "-0.5px" }}>
                                    {item.number}
                                </h3>
                                <h4 className="fw-semibold mb-1" style={{ fontSize: "14px", color: "#0d1322" }}>
                                    {item.label}
                                </h4>
                                <span className="text-muted small" style={{ fontSize: "12px" }}>
                                    {item.detail}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Winding S-Curve Spatial Card Layout (Layered 2-Photo Stack: One Front, One Behind) */}
                <div className="scurve-spatial-timeline py-3">
                    {journeyMilestones.map((item, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <div key={idx} className="row mb-5 pb-3">
                                <div className={`col-lg-10 ${isEven ? "offset-lg-0" : "offset-lg-2"} wow fadeInUp`} data-wow-delay=".25s">
                                    <div
                                        className="bg-white p-4 p-md-5 rounded-4 shadow-sm border"
                                        style={{
                                            borderRadius: "24px",
                                            borderColor: "#e2e8f0",
                                            boxShadow: "0 12px 32px rgba(13, 19, 34, 0.05)"
                                        }}
                                    >
                                        <div className="row align-items-center row-gap-4">
                                            {/* Left/Right Column: Concise Writings */}
                                            <div className={`col-lg-6 ${isEven ? "order-lg-1" : "order-lg-2"}`}>
                                                {/* Header Badges */}
                                                <div className="d-flex align-items-center gap-2.5 mb-3 flex-wrap">
                                                    <span
                                                        className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold shadow-sm"
                                                        style={{ width: "40px", height: "40px", backgroundColor: "#2563eb", fontSize: "15px" }}
                                                    >
                                                        {modifyNumber(idx + 1)}
                                                    </span>

                                                    <span
                                                        className="px-3 py-1 rounded-pill fw-semibold"
                                                        style={{ backgroundColor: "#eff6ff", color: "#1d4ed8", fontSize: "13px" }}
                                                    >
                                                        {item.phase}
                                                    </span>

                                                    <span
                                                        className="px-3 py-1 rounded-pill fw-bold text-white shadow-sm"
                                                        style={{ backgroundColor: "#0d1322", fontSize: "13px" }}
                                                    >
                                                        {item.year}
                                                    </span>
                                                </div>

                                                {/* Concise Writings */}
                                                <h3 className="fw-bold mb-1" style={{ color: "#0d1322", fontSize: "22px", lineHeight: "1.3" }}>
                                                    {item.title}
                                                </h3>
                                                <h4 className="fw-semibold text-primary mb-2.5" style={{ fontSize: "14.5px", color: "#2563eb" }}>
                                                    {item.subtitle}
                                                </h4>

                                                <p className="text-secondary mb-3.5" style={{ fontSize: "14.5px", lineHeight: "1.6" }}>
                                                    {item.desc}
                                                </p>

                                                {/* Bullet Highlights Checklist */}
                                                <div className="d-flex flex-column gap-2">
                                                    {item.highlights.map((h, hIdx) => (
                                                        <div key={hIdx} className="d-flex align-items-center gap-2 text-secondary" style={{ fontSize: "13.5px" }}>
                                                            <i className="fa-regular fa-circle-check text-primary"></i>
                                                            <span className="fw-medium" style={{ color: "#334155" }}>{h}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Right/Left Column: Layered 2-Photo Stack (One Front, One Behind) */}
                                            <div className={`col-lg-6 ${isEven ? "order-lg-2 text-center" : "order-lg-1 text-center"}`}>
                                                <div
                                                    className="photo-stack-container position-relative d-inline-block py-3 px-2"
                                                    style={{ maxWidth: "340px", width: "100%" }}
                                                >
                                                    {/* Background Card (Behind) */}
                                                    <div
                                                        className="photo-card-back position-absolute bg-white shadow-sm"
                                                        style={{
                                                            top: "12px",
                                                            left: isEven ? "20px" : "8px",
                                                            right: isEven ? "8px" : "20px",
                                                            bottom: "12px",
                                                            padding: "6px 6px 14px 6px",
                                                            borderRadius: "16px",
                                                            border: "1px solid #e2e8f0",
                                                            transform: `rotate(${item.rotationBack}) scale(0.95)`,
                                                            transformOrigin: "center center",
                                                            zIndex: 1,
                                                            opacity: 0.85
                                                        }}
                                                    >
                                                        <Image
                                                            src={item.secondaryImage}
                                                            alt={`${item.title} background detail`}
                                                            width={340}
                                                            height={200}
                                                            className="rounded-3"
                                                            style={{ width: "100%", height: "190px", objectFit: "cover" }}
                                                        />
                                                    </div>

                                                    {/* Foreground Card (Front) */}
                                                    <div
                                                        className="photo-card-front bg-white shadow position-relative"
                                                        style={{
                                                            padding: "8px 8px 16px 8px",
                                                            borderRadius: "18px",
                                                            border: "1px solid #e2e8f0",
                                                            transform: `rotate(${item.rotationFront})`,
                                                            transformOrigin: "center center",
                                                            zIndex: 2,
                                                            boxShadow: "0 14px 32px rgba(13, 19, 34, 0.12)"
                                                        }}
                                                    >
                                                        <Image
                                                            src={item.primaryImage}
                                                            alt={item.title}
                                                            width={340}
                                                            height={200}
                                                            className="rounded-3"
                                                            style={{ width: "100%", height: "200px", objectFit: "cover" }}
                                                        />
                                                        <div className="text-center mt-2">
                                                            <span className="fw-semibold text-muted" style={{ fontSize: "11.5px", letterSpacing: "0.5px" }}>
                                                                ENFYCON • {item.year}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default AboutJourneySuccess;
