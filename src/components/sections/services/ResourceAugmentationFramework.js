"use client";

import React, { useState, useEffect, useRef } from "react";

// Top-level fallback ref ensuring any hot-reloaded or detached timer callbacks in the browser never throw ReferenceError
var isPausedRef = { current: false };
if (typeof window !== "undefined") {
    window.isPausedRef = isPausedRef;
}

const ResourceAugmentationFramework = ({
    stages: customStages,
    title = "The enfycon Resource Augmentation Framework",
    subtitle = "A structured 6-stage delivery framework to systematically identify, evaluate, deploy, and scale your technology workforce."
} = {}) => {
    const [activeStage, setActiveStage] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    isPausedRef.current = isPaused;

    const defaultStages = [
        {
            step: "01",
            navTitle: "UNDERSTAND",
            title: "Understand & Discover",
            subtitle: "Technical Scoping & Resource Gap Audit",
            timeframe: "Days 1–2",
            desc: "We conduct a thorough technical discovery of your project roadmap, tech stack, internal bottlenecks, and delivery milestones to scope the exact skill profiles needed.",
            activities: [
                "Tech stack & system architecture review",
                "Internal team velocity & capacity gap audit",
                "Delivery milestones & timeline alignment"
            ],
            deliverable: "Requirement & Gap Analysis Report",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        },
        {
            step: "02",
            navTitle: "DEFINE",
            title: "Define Architecture",
            subtitle: "Role Specification & Competency Mapping",
            timeframe: "Days 2–3",
            desc: "We define precise competency profiles, seniority benchmarks, timezone overlap needs, and the optimal engagement structure (individual specialists vs. hybrid pods).",
            activities: [
                "Seniority & skill matrix benchmark definition",
                "Timezone overlap & communication protocols",
                "Model selection (Contract, C2H, or Squad)"
            ],
            deliverable: "Role Specification & Competency Matrix",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        },
        {
            step: "03",
            navTitle: "SOURCE",
            title: "Source & Match",
            subtitle: "Curated Talent Pool Querying & Shortlisting",
            timeframe: "< 48 Hours",
            desc: "We query our pre-screened technical talent network to present a curated shortlist of top-tier engineers whose capabilities match your stack.",
            activities: [
                "Domain-specific talent network querying",
                "Candidate rate, availability & interest verification",
                "Detailed candidate profiles delivered in 24–48 hours"
            ],
            deliverable: "48-Hour Pre-Vetted Talent Shortlist",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        },
        {
            step: "04",
            navTitle: "VET",
            title: "Rigorous Vetting",
            subtitle: "Multi-Stage Coding & System Design Assessment",
            timeframe: "Days 3–5",
            desc: "Every candidate undergoes hands-on technical coding assessments, architecture evaluations, and cultural fit vetting before meeting your team.",
            activities: [
                "Live coding & architectural problem solving",
                "Communication, agile & English fluency checks",
                "Direct client interview coordination"
            ],
            deliverable: "Technical Assessment & Code Vetting Report",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        },
        {
            step: "05",
            navTitle: "DEPLOY",
            title: "Deploy & Onboard",
            subtitle: "Frictionless Day-1 Workflow & Tool Integration",
            timeframe: "Week 1",
            desc: "Selected engineers are provisioned with security clearances, credentials, repo access, and tool integrations, making productive contributions from Day 1.",
            activities: [
                "NDAs, IP protection & compliance clearance",
                "Dev environment setup & repo access provisioning",
                "Integration into daily standups & sprint ceremonies"
            ],
            deliverable: "Day-1 Workflow & Production Integration",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        },
        {
            step: "06",
            navTitle: "SCALE",
            title: "Scale on Demand",
            subtitle: "Elastic Capacity Adjustments & Active Governance",
            timeframe: "Ongoing",
            desc: "We monitor ongoing sprint velocity, ensure high retention, and provide the flexibility to scale team headcount up or down as project requirements evolve.",
            activities: [
                "Dedicated enfycon delivery manager oversight",
                "Sprint productivity & code quality monitoring",
                "Frictionless capacity scaling or phased roll-off"
            ],
            deliverable: "Elastic Capacity & Performance Governance",
            deliverableDetail: "Delivered and approved before proceeding to next stage."
        }
    ];

    const stages = customStages && customStages.length > 0 ? customStages : defaultStages;
    const current = stages[activeStage] || stages[0];

    // Automatically advance through the stages every 3.8 seconds when user is not hovering
    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveStage((prev) => (prev + 1) % stages.length);
        }, 3800);
        return () => clearInterval(timer);
    }, [isPaused, activeStage, stages.length]);

    // Accessible keyboard arrow navigation
    const handleKeyDown = (e, idx) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            const next = (idx + 1) % stages.length;
            setActiveStage(next);
            document.getElementById(`process-marker-${next}`)?.focus();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            const prev = (idx - 1 + stages.length) % stages.length;
            setActiveStage(prev);
            document.getElementById(`process-marker-${prev}`)?.focus();
        } else if (e.key === "Home") {
            e.preventDefault();
            setActiveStage(0);
            document.getElementById(`process-marker-0`)?.focus();
        } else if (e.key === "End") {
            e.preventDefault();
            setActiveStage(stages.length - 1);
            document.getElementById(`process-marker-${stages.length - 1}`)?.focus();
        }
    };

    return (
        <section
            id="resource-framework-section"
            style={{
                background: "linear-gradient(180deg, #fbfcfe 0%, #f8fafc 50%, #f1f5f9 100%)",
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0",
                padding: "60px 0 68px 0",
                scrollMarginTop: "90px"
            }}
        >
            <div className="container">
                {/* 1. Section Header */}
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
                            Delivery Framework
                        </span>
                        <h2
                            className="title fw-bold text-dark mt-1 mb-2"
                            style={{ fontSize: "28px", letterSpacing: "-0.02em", lineHeight: "1.25" }}
                        >
                            {title}
                        </h2>
                        <p
                            className="text-secondary mx-auto mb-0"
                            style={{ fontSize: "15px", maxWidth: "660px", lineHeight: "1.65", color: "#475569" }}
                        >
                            {subtitle}
                        </p>
                    </div>
                </div>

                {/* 2. Process Rail — Constrained to ~90–92% Content Width (980px max) */}
                <div
                    className="process-journey-wrapper position-relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    style={{
                        maxWidth: "980px",
                        margin: "0 auto 36px auto"
                    }}
                >
                    {/* Background Connector Line Track */}
                    <div
                        className="process-connector-track position-absolute"
                        style={{
                            height: "2px",
                            backgroundColor: "#e2e8f0",
                            top: "17px",
                            left: "8.333%",
                            width: "83.334%",
                            zIndex: 1
                        }}
                    >
                        {/* Completed Process Line Segment */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                height: "100%",
                                width: `${(activeStage / (stages.length - 1)) * 100}%`,
                                backgroundColor: "#2563eb",
                                transition: "width 240ms cubic-bezier(0.4, 0, 0.2, 1)"
                            }}
                        />

                        {/* Animated Line that passes automatically from current stage to the next */}
                        {activeStage < stages.length - 1 && !isPaused && (
                            <div
                                key={`passing-line-${activeStage}`}
                                className="passing-connector-line"
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: `${(activeStage / (stages.length - 1)) * 100}%`,
                                    height: "100%",
                                    backgroundColor: "#2563eb",
                                    animation: "passSegmentFill 3800ms linear forwards"
                                }}
                            >
                                {/* Subtle passing telemetry dot at the line tip */}
                                <div
                                    style={{
                                        position: "absolute",
                                        right: "-3px",
                                        top: "-2px",
                                        width: "6px",
                                        height: "6px",
                                        borderRadius: "50%",
                                        backgroundColor: "#2563eb",
                                        boxShadow: "0 0 6px rgba(37, 99, 235, 0.5)"
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Six Stage Markers Row */}
                    <div
                        role="tablist"
                        aria-label="Delivery Process Stages"
                        className="process-markers-row d-flex justify-content-between position-relative"
                        style={{ zIndex: 2 }}
                    >
                        {stages.map((st, i) => {
                            const isActive = activeStage === i;

                            return (
                                <button
                                    key={st.step}
                                    id={`process-marker-${i}`}
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-controls={`stage-detail-${i}`}
                                    tabIndex={isActive ? 0 : -1}
                                    type="button"
                                    onMouseEnter={() => {
                                        setActiveStage(i);
                                        setIsPaused(true);
                                    }}
                                    onMouseLeave={() => setIsPaused(false)}
                                    onClick={() => {
                                        setActiveStage(i);
                                        setIsPaused(true);
                                    }}
                                    onKeyDown={(e) => handleKeyDown(e, i)}
                                    className={`process-marker-btn text-center border-0 bg-transparent p-0 d-flex flex-column align-items-center position-relative ${
                                        isActive ? "active-marker" : ""
                                    }`}
                                    style={{
                                        cursor: "pointer",
                                        flex: "1 1 0",
                                        minWidth: "90px",
                                        outline: "none"
                                    }}
                                >
                                    {/* Circular Marker: Numbers are the Primary Element */}
                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center mb-2 position-relative"
                                        style={{
                                            width: "36px",
                                            height: "36px",
                                            fontSize: "12px",
                                            fontWeight: isActive ? "700" : "600",
                                            letterSpacing: "0.04em",
                                            backgroundColor: isActive ? "#2563eb" : "#ffffff",
                                            color: isActive ? "#ffffff" : "#64748b",
                                            border: isActive ? "2px solid #2563eb" : "1.5px solid #cbd5e1",
                                            boxShadow: isActive ? "0 0 0 3.5px rgba(37, 99, 235, 0.2)" : "none",
                                            transition: "all 180ms ease-out"
                                        }}
                                    >
                                        {st.step}
                                    </div>

                                    {/* Stage Title */}
                                    <div
                                        className="text-uppercase mb-0.5"
                                        style={{
                                            fontSize: "12px",
                                            fontWeight: isActive ? "700" : "500",
                                            letterSpacing: "0.05em",
                                            color: isActive ? "#0f172a" : "#64748b",
                                            transition: "color 160ms ease"
                                        }}
                                    >
                                        {st.navTitle}
                                    </div>

                                    {/* Timeframe */}
                                    <div
                                        style={{
                                            fontSize: "11px",
                                            fontWeight: isActive ? "600" : "400",
                                            color: isActive ? "#334155" : "#94a3b8",
                                            transition: "color 160ms ease"
                                        }}
                                    >
                                        {st.timeframe}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 3. Spacious Editorial Two-Column Stage Detail (60% / 40%) */}
                <div
                    id={`stage-detail-${activeStage}`}
                    role="tabpanel"
                    aria-labelledby={`process-marker-${activeStage}`}
                    key={activeStage}
                    className="editorial-detail-area"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="row g-4 g-lg-5 align-items-start">
                        {/* LEFT COLUMN: ~60% — Title, Subtitle, Narrative & Key Activities */}
                        <div className="col-lg-7">
                            {/* Stage Title */}
                            <h3
                                className="fw-bold mb-1.5"
                                style={{
                                    fontSize: "25px",
                                    letterSpacing: "-0.015em",
                                    color: "#0f172a",
                                    lineHeight: "1.25"
                                }}
                            >
                                {current.title}
                            </h3>

                            {/* Subtitle */}
                            <p
                                className="fw-medium mb-3"
                                style={{
                                    fontSize: "14.5px",
                                    color: "#64748b"
                                }}
                            >
                                {current.subtitle}
                            </p>

                            {/* Description — Constrained to Comfortable Reading Width (~660px) */}
                            <p
                                className="mb-4"
                                style={{
                                    fontSize: "15px",
                                    lineHeight: "1.65",
                                    color: "#334155",
                                    maxWidth: "660px"
                                }}
                            >
                                {current.desc}
                            </p>

                            {/* Key Activities with Clean Fixed-Width Checkmark Column */}
                            <div>
                                <div
                                    style={{
                                        fontSize: "11px",
                                        fontWeight: "600",
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        color: "#64748b",
                                        marginBottom: "12px"
                                    }}
                                >
                                    Key Activities
                                </div>
                                <ul className="list-unstyled mb-0 d-flex flex-column gap-2.5">
                                    {current.activities.map((act, aIdx) => (
                                        <li
                                            key={aIdx}
                                            className="d-flex align-items-start"
                                            style={{
                                                fontSize: "14px",
                                                lineHeight: "1.55",
                                                color: "#334155"
                                            }}
                                        >
                                            <span
                                                style={{
                                                    width: "18px",
                                                    minWidth: "18px",
                                                    height: "21px",
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    marginRight: "10px",
                                                    flexShrink: 0,
                                                    color: "#0f172a"
                                                }}
                                            >
                                                <i className="fa-solid fa-check" style={{ fontSize: "12px" }}></i>
                                            </span>
                                            <span style={{ flex: 1 }}>{act}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: ~40% — Editorial Stage Output & Governance Metadata */}
                        <div className="col-lg-5 ps-lg-5" style={{ borderLeft: "1px solid #f1f5f9" }}>
                            {/* Stage Output Header with Small Accent Rule */}
                            <div>
                                <div
                                    style={{
                                        fontSize: "11px",
                                        fontWeight: "600",
                                        letterSpacing: "0.08em",
                                        textTransform: "uppercase",
                                        color: "#64748b",
                                        marginBottom: "6px"
                                    }}
                                >
                                    Stage Output
                                </div>
                                <div
                                    style={{
                                        width: "24px",
                                        height: "1.5px",
                                        backgroundColor: "#0f172a",
                                        marginBottom: "10px"
                                    }}
                                />
                                <div
                                    className="fw-bold mb-1.5"
                                    style={{
                                        fontSize: "16.5px",
                                        color: "#0f172a",
                                        lineHeight: "1.35"
                                    }}
                                >
                                    {current.deliverable}
                                </div>
                                <div
                                    style={{
                                        fontSize: "13px",
                                        color: "#64748b",
                                        lineHeight: "1.55",
                                        marginBottom: "28px"
                                    }}
                                >
                                    {current.deliverableDetail}
                                </div>
                            </div>

                            {/* Governance Metadata Rows (Strictly Typographic, Zero Boxes) */}
                            <div className="pt-3 border-top" style={{ borderColor: "#e2e8f0" }}>
                                <div style={{ marginBottom: "18px" }}>
                                    <div
                                        style={{
                                            fontSize: "10.5px",
                                            fontWeight: "600",
                                            letterSpacing: "0.06em",
                                            textTransform: "uppercase",
                                            color: "#64748b",
                                            marginBottom: "4px"
                                        }}
                                    >
                                        Client Governance
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "14px",
                                            fontWeight: "600",
                                            color: "#0f172a"
                                        }}
                                    >
                                        100% Client Control
                                    </div>
                                </div>

                                <div>
                                    <div
                                        style={{
                                            fontSize: "10.5px",
                                            fontWeight: "600",
                                            letterSpacing: "0.06em",
                                            textTransform: "uppercase",
                                            color: "#64748b",
                                            marginBottom: "4px"
                                        }}
                                    >
                                        Execution Support
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "14px",
                                            fontWeight: "600",
                                            color: "#0f172a"
                                        }}
                                    >
                                        enfycon Dedicated Lead
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .process-marker-btn:hover:not(.active-marker) .rounded-circle {
                    border-color: #94a3b8 !important;
                    color: #0f172a !important;
                }
                .process-marker-btn:focus-visible .rounded-circle {
                    box-shadow: 0 0 0 3px #2563eb !important;
                }
                .editorial-detail-area {
                    animation: editorialFade 160ms ease-out;
                }
                @keyframes editorialFade {
                    from {
                        opacity: 0;
                        transform: translateY(3px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes passSegmentFill {
                    from {
                        width: 0%;
                    }
                    to {
                        width: 20%;
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    .editorial-detail-area,
                    .passing-connector-line {
                        animation: none !important;
                    }
                }
                @media (max-width: 767px) {
                    .process-journey-wrapper {
                        overflow-x: auto;
                        padding-bottom: 8px;
                        -webkit-overflow-scrolling: touch;
                    }
                    .process-markers-row {
                        min-width: 540px;
                    }
                    .process-connector-track {
                        min-width: 450px;
                    }
                    .editorial-detail-area .ps-lg-5 {
                        border-left: none !important;
                        border-top: 1px solid #f1f5f9;
                        padding-top: 24px;
                        padding-left: 0 !important;
                        margin-top: 8px;
                    }
                }
            `}</style>
        </section>
    );
};

export default ResourceAugmentationFramework;
