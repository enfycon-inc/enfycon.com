"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Top-level fallback ref ensuring any hot-reloaded or detached timer callbacks never throw ReferenceError
var isPausedRef = { current: false };
if (typeof window !== "undefined") {
    window.isPausedRef = isPausedRef;
}

const ResourceAugmentationModels = ({
    models,
    title = "Our Resource Augmentation Models",
    subtitle = "Whether you need a single specialized engineer deployed this week or a scalable offshore development center, enfycon provides structured models calibrated to your speed, governance, and budget.",
    badgeText = "Engagement Architecture"
}) => {
    const [activeIdx, setActiveIdx] = useState(0);

    if (!models || models.length === 0) return null;

    const badges = [
        { label: "Most Popular", icon: "fa-solid fa-bolt" },
        { label: "Local & Hybrid", icon: "fa-solid fa-building" },
        { label: "Global Scale", icon: "fa-solid fa-globe" }
    ];

    // Automatically move to the next model every 3.5 seconds when user is not hovering
    useEffect(() => {
        const timer = setInterval(() => {
            if (!isPausedRef.current) {
                setActiveIdx((prev) => (prev + 1) % models.length);
            }
        }, 3500);
        return () => clearInterval(timer);
    }, [models.length]);

    return (
        <section
            id="resource-models-section"
            className="section-gap position-relative"
            style={{
                background: "linear-gradient(180deg, #fbfcfe 0%, #f8fafc 50%, #f1f5f9 100%)",
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0",
                scrollMarginTop: "90px"
            }}
        >
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-center text-center mb-4">
                    <div className="col-lg-8">
                        <span
                            className="badge px-3 py-1.5 rounded-pill mb-2 fw-semibold text-uppercase"
                            style={{
                                backgroundColor: "rgba(14, 14, 41, 0.06)",
                                color: "rgb(14, 14, 41)",
                                border: "1px solid rgba(14, 14, 41, 0.16)",
                                fontSize: "11px",
                                letterSpacing: "0.08em"
                            }}
                        >
                            {badgeText}
                        </span>
                        <h2
                            className="title fw-bold text-dark mt-1 mb-2"
                            style={{ fontSize: "30px", letterSpacing: "-0.02em", lineHeight: "1.25" }}
                        >
                            {title}
                        </h2>
                        <p
                            className="text-secondary mx-auto mb-0"
                            style={{ fontSize: "15.5px", maxWidth: "660px", lineHeight: "1.65", color: "#475569" }}
                        >
                            {subtitle}
                        </p>
                    </div>
                </div>

                {/* 3 Model Cards Comparison Grid */}
                <div
                    className="row g-4 align-items-stretch"
                    onMouseEnter={() => { isPausedRef.current = true; }}
                    onMouseLeave={() => { isPausedRef.current = false; }}
                >
                    {models.map((model, idx) => {
                        const isActive = activeIdx === idx;
                        const badgeInfo = badges[idx] || { label: "Enterprise Ready", icon: "fa-solid fa-check" };

                        const specs = model.specs || [
                            {
                                label: "Deployment SLA",
                                val: idx === 0 ? "48–72 Hours" : idx === 1 ? "1–2 Weeks" : "2–4 Weeks",
                                icon: idx === 0 ? "fa-solid fa-bolt" : null
                            },
                            {
                                label: "Timezone Overlap",
                                val: idx === 0 ? "100% US (EST / PST)" : idx === 1 ? "Local / Regional" : "Full US Overlap + 24/7",
                                icon: null
                            },
                            {
                                label: "Engagement Type",
                                val: idx === 0 ? "Contract / C2H / Direct" : idx === 1 ? "Project / Hybrid / On-site" : "Dedicated Pods / GCC",
                                icon: null
                            }
                        ];

                        const highlights = model.highlights || (idx === 0
                            ? [
                                "Rapid talent shortlist vetted within 48 hours",
                                "Covers Software, Cloud/DevOps, AI/ML & Cyber",
                                "Zero long-term lock-in: scale up or down on demand",
                                "Full US compliance, payroll & IP protection"
                            ]
                            : idx === 1
                            ? [
                                "Onsite, hybrid, and remote local engineers",
                                "Cultural & operational alignment with your teams",
                                "Ideal for project-based sprints & urgent gaps",
                                "Direct integration into your daily agile workflows"
                            ]
                            : [
                                "Full engineering pods dedicated 100% to you",
                                "You control: roadmaps, sprint goals, and code",
                                "enfycon handles: payroll, hardware, HR & compliance",
                                "High cost-efficiency with enterprise security"
                            ]);

                        return (
                            <div className="col-lg-4 d-flex" key={model.id || idx}>
                                <div
                                    className={`saas-model-card w-100 d-flex flex-column position-relative ${isActive ? "is-active" : ""}`}
                                    onMouseEnter={() => {
                                        setActiveIdx(idx);
                                        isPausedRef.current = true;
                                    }}
                                    onMouseLeave={() => { isPausedRef.current = false; }}
                                    onClick={() => {
                                        setActiveIdx(idx);
                                        isPausedRef.current = true;
                                    }}
                                    style={{
                                        backgroundColor: "#ffffff",
                                        borderRadius: "16px",
                                        padding: "32px 24px 24px",
                                        border: isActive ? "1.5px solid rgb(14, 14, 41)" : "1px solid #e2e8f0",
                                        boxShadow: isActive
                                            ? "0 20px 38px -8px rgba(14, 14, 41, 0.16), 0 4px 12px -2px rgba(14, 14, 41, 0.05)"
                                            : "0 1px 3px 0 rgba(15, 23, 42, 0.03)",
                                        transform: isActive ? "translateY(-8px) scale(1.01)" : "translateY(0) scale(1)",
                                        opacity: isActive ? 1 : 0.88,
                                        transition: "transform 320ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 320ms ease, opacity 320ms ease",
                                        overflow: "hidden",
                                        cursor: "pointer"
                                    }}
                                >
                                    {/* 1. Card Top: Tier Badge on Left, Feature Badge on Right */}
                                    <div className="d-flex justify-content-between align-items-center mb-3" style={{ minHeight: "36px" }}>
                                        {/* Tier Badge Frame (Left) */}
                                        <span
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                height: "28px",
                                                padding: "0 10px",
                                                borderRadius: "6px",
                                                fontSize: "10.5px",
                                                fontWeight: "600",
                                                letterSpacing: "0.06em",
                                                textTransform: "uppercase",
                                                lineHeight: "1",
                                                boxSizing: "border-box",
                                                backgroundColor: isActive ? "rgb(14, 14, 41)" : "#f1f5f9",
                                                color: isActive ? "#ffffff" : "#475569",
                                                border: isActive ? "1px solid rgb(14, 14, 41)" : "1px solid #e2e8f0",
                                                transition: "all 200ms ease-out"
                                            }}
                                        >
                                            Tier {model.number}
                                        </span>

                                        {/* Feature Badge Frame (Right) */}
                                        <span
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                height: "28px",
                                                padding: "0 10px",
                                                borderRadius: "6px",
                                                fontSize: "11px",
                                                fontWeight: isActive ? "600" : "500",
                                                lineHeight: "1",
                                                boxSizing: "border-box",
                                                backgroundColor: isActive ? "rgba(14, 14, 41, 0.06)" : "#f8fafc",
                                                color: isActive ? "rgb(14, 14, 41)" : "#64748b",
                                                border: isActive ? "1px solid rgba(14, 14, 41, 0.18)" : "1px solid #e2e8f0",
                                                transition: "all 200ms ease-out"
                                            }}
                                        >
                                            <i
                                                className={badgeInfo.icon}
                                                style={{
                                                    fontSize: "10.5px",
                                                    marginRight: "6px",
                                                    color: isActive ? "rgb(14, 14, 41)" : "#64748b",
                                                    lineHeight: "1",
                                                    display: "inline-block"
                                                }}
                                            ></i>
                                            <span style={{ lineHeight: "1" }}>{badgeInfo.label}</span>
                                        </span>
                                    </div>

                                    {/* 2. Title & Editorial Subtitle (Clean Classical Typography, Not Overused Blue) */}
                                    <h3
                                        className="fw-bold text-dark mb-2"
                                        style={{
                                            fontSize: "20px",
                                            letterSpacing: "-0.015em",
                                            lineHeight: "1.3",
                                            minHeight: "52px"
                                        }}
                                    >
                                        {model.title}
                                    </h3>
                                    <p
                                        className="mb-4 text-secondary"
                                        style={{
                                            fontSize: "14px",
                                            lineHeight: "1.55",
                                            color: "#475569",
                                            minHeight: "44px"
                                        }}
                                    >
                                        {model.tagline}
                                    </p>

                                    {/* 3. Metadata Area (Subtle, Clean Slate & Navy Rhythm) */}
                                    <div className="mb-4">
                                        <div className="d-flex flex-column">
                                            {specs.map((s, sIdx) => (
                                                <div
                                                    key={sIdx}
                                                    className="d-flex justify-content-between align-items-baseline py-2"
                                                    style={{
                                                        borderBottom: sIdx < specs.length - 1 ? "1px solid #f1f5f9" : "none"
                                                    }}
                                                >
                                                    <span style={{ fontSize: "12.5px", color: "#64748b", fontWeight: "500" }}>
                                                        {s.label}
                                                    </span>
                                                    <span className="text-end d-inline-flex align-items-center" style={{ fontSize: "13px", color: "#0f172a", fontWeight: "600" }}>
                                                        {s.icon && (
                                                            <i
                                                                className={s.icon}
                                                                style={{
                                                                    fontSize: "10.5px",
                                                                    marginRight: "6px",
                                                                    color: s.icon === "fa-solid fa-bolt" ? "#f59e0b" : "#64748b"
                                                                }}
                                                            ></i>
                                                        )}
                                                        <span>{s.val}</span>
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* 4. Capabilities (Clean List, Fixed-Width 18px Icon Column) */}
                                    <div className="mb-4">
                                        <div
                                            className="text-uppercase mb-3"
                                            style={{
                                                fontSize: "11px",
                                                letterSpacing: "0.06em",
                                                fontWeight: "600",
                                                color: "#64748b"
                                            }}
                                        >
                                            Capabilities
                                        </div>
                                        <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                                            {highlights.map((point, hIdx) => (
                                                <li
                                                    key={hIdx}
                                                    className="d-flex align-items-start"
                                                    style={{ fontSize: "13.5px", lineHeight: "1.55", color: "#334155" }}
                                                >
                                                    <span
                                                        className="d-inline-flex align-items-center justify-content-center"
                                                        style={{
                                                            width: "18px",
                                                            minWidth: "18px",
                                                            height: "21px",
                                                            marginRight: "10px",
                                                            flexShrink: 0,
                                                            color: "#475569"
                                                        }}
                                                    >
                                                        <i className="fa-solid fa-check" style={{ fontSize: "12px" }}></i>
                                                    </span>
                                                    <span style={{ flex: 1 }}>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* 5. Editorial Callout (Best Suited For) & CTA Anchor */}
                                    <div className="mt-auto pt-4 border-top" style={{ borderColor: "#f1f5f9" }}>
                                        <div
                                            className="mb-4 ps-3"
                                            style={{
                                                borderLeft: "2px solid #cbd5e1",
                                                minHeight: "68px"
                                            }}
                                        >
                                            <span
                                                className="d-block text-uppercase mb-1"
                                                style={{
                                                    fontSize: "10.5px",
                                                    letterSpacing: "0.06em",
                                                    fontWeight: "600",
                                                    color: "#64748b"
                                                }}
                                            >
                                                Best Suited For
                                            </span>
                                            <p className="mb-0" style={{ fontSize: "13px", lineHeight: "1.55", color: "#475569" }}>
                                                {model.bestFor}
                                            </p>
                                        </div>

                                        {/* 6. Action Button: COLORED IN NAVBAR MIDNIGHT NAVY for Active Card */}
                                        <div>
                                            <Link
                                                href={`/contact-us?subject=${encodeURIComponent(model.title)}`}
                                                className={`saas-card-btn btn w-100 fw-semibold d-inline-flex align-items-center justify-content-center ${
                                                    isActive ? "btn-active-navy" : "btn-standard"
                                                }`}
                                                style={{
                                                    height: "44px",
                                                    borderRadius: "10px",
                                                    padding: "0 16px",
                                                    fontSize: "13.5px",
                                                    fontWeight: "600",
                                                    backgroundColor: isActive ? "rgb(14, 14, 41)" : "#ffffff",
                                                    color: isActive ? "#ffffff" : "#0f172a",
                                                    border: isActive ? "1px solid rgb(14, 14, 41)" : "1px solid #cbd5e1",
                                                    boxShadow: isActive ? "0 4px 14px rgba(14, 14, 41, 0.28)" : "none",
                                                    transition: "background-color 200ms ease-out, color 200ms ease-out, border-color 200ms ease-out, box-shadow 200ms ease-out"
                                                }}
                                            >
                                                <span>Request Resource Profiles</span>
                                                <i
                                                    className="fa-solid fa-arrow-right ms-2 cta-arrow"
                                                    style={{
                                                        fontSize: "11px",
                                                        transition: "transform 200ms ease-out"
                                                    }}
                                                ></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <style>{`
                .saas-card-btn:hover .cta-arrow {
                    transform: translateX(3px);
                }
                .btn-active-navy:hover {
                    background-color: rgb(28, 28, 70) !important;
                    border-color: rgb(28, 28, 70) !important;
                    color: #ffffff !important;
                }
                .btn-standard:hover {
                    background-color: #f8fafc !important;
                    border-color: #94a3b8 !important;
                }
                .saas-card-btn:active {
                    transform: scale(0.99);
                }
                @media (max-width: 991px) {
                    .saas-model-card h3,
                    .saas-model-card p.mb-4,
                    .saas-model-card .ps-3 {
                        min-height: auto !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default ResourceAugmentationModels;
