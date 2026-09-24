"use client";

import React, { useState, useEffect, useRef } from "react";

// Rich default enterprise data for iCognito.ai
const I_COGNITO_SCENARIOS = [
    {
        id: "ecommerce",
        num: "01",
        navTitle: "E-Commerce & Retail",
        navCategory: "Retail Operations & Logistics",
        domainTag: "01 / RETAIL OPERATIONS",
        title: "E-Commerce & Retail",
        description:
            "Autonomous omnichannel customer resolution, return merchandise authorization, and inventory-aware order operations across web, mobile messaging, and physical retail touchpoints.",
        capabilities: [
            {
                num: "01",
                title: "Autonomous Return Merchandise Authorization",
                desc: "Validates policy terms and reconciles return workflows with commerce and ERP systems in real time."
            },
            {
                num: "02",
                title: "Context-aware merchandising recommendations",
                desc: "Drives high-intent upsell and customer assistance grounded strictly in product catalogs with zero hallucination."
            },
            {
                num: "03",
                title: "Packaging-embedded post-purchase triage",
                desc: "Connects camera-scanned package QR codes directly to order context for immediate, app-free support."
            }
        ],
        workflow: [
            { role: "CUSTOMER", action: "Omnichannel Inquiry", sub: "Web, WhatsApp, or packaging QR" },
            { role: "COGNITO AI", action: "Intent & Policy Reasoning", sub: "RAG & policy evaluation" },
            { role: "COMMERCE SYSTEMS", action: "Inventory & ERP Core", sub: "SAP S/4HANA / Shopify Plus" },
            { role: "ORDER / RETURN", action: "Autonomous Action", sub: "Instant RMA label & exchange" }
        ],
        systems: ["SAP S/4HANA", "Shopify Plus", "Salesforce Service Cloud", "Zendesk"],
        security: [
            "PCI-DSS Level 1 compliant",
            "SOC 2 Type II certified",
            "Encrypted session telemetry"
        ],
        deploymentSpecs: [
            { label: "Deployment", value: "Multi-Region Cloud / VPC" },
            { label: "Execution SLA", value: "< 750ms Deterministic" },
            { label: "Data Pipeline", value: "Direct ERP Inventory Bus" },
            { label: "Compliance", value: "PCI-DSS & SOC 2 Type II" }
        ]
    },
    {
        id: "banking",
        num: "02",
        navTitle: "Banking, Insurance & FinTech",
        navCategory: "Financial Operations & Compliance",
        domainTag: "02 / FINANCIAL OPERATIONS",
        title: "Banking, Insurance & FinTech",
        description:
            "Audited conversational self-service workflows with strict regulatory guardrails, multi-factor identity validation, and core banking integration.",
        capabilities: [
            {
                num: "01",
                title: "Conversational KYC & AML verification",
                desc: "Guides applicants through identity validation and document collection with encrypted multi-factor authentication."
            },
            {
                num: "02",
                title: "Automated First Notice of Loss (FNOL)",
                desc: "Extracts incident data, validates policy coverage, and registers claims directly into core ledger systems."
            },
            {
                num: "03",
                title: "Peak-event queue deflection",
                desc: "Absorbs call center surges during market shifts with automated statement delivery, fraud alerts, and balance triage."
            }
        ],
        workflow: [
            { role: "CUSTOMER", action: "Secure Client Request", sub: "Mobile banking or customer portal" },
            { role: "COGNITO AI", action: "MFA & Compliance Gate", sub: "Deterministic policy verification" },
            { role: "CORE BANKING", action: "Ledger Reconciliation", sub: "Finacle / Temenos core APIs" },
            { role: "RESOLUTION", action: "Audited Ledger Action", sub: "Automated statement / claim execution" }
        ],
        systems: ["Finacle", "FIS Core Banking", "Temenos", "Plaid", "Salesforce Financial Services"],
        security: [
            "Bank-grade 256-bit TLS encryption",
            "SOC 2 Type II & ISO 27001",
            "Role-based audit logging"
        ],
        deploymentSpecs: [
            { label: "Deployment", value: "Dedicated VPC / On-Premise" },
            { label: "Security Level", value: "Bank-Grade 256-Bit TLS" },
            { label: "Audit Ledger", value: "Immutable Session History" },
            { label: "Compliance", value: "ISO 27001 & SOC 2 Type II" }
        ]
    },
    {
        id: "healthcare",
        num: "03",
        navTitle: "Healthcare & Wellness",
        navCategory: "Clinical Operations & Triage",
        domainTag: "03 / CLINICAL OPERATIONS",
        title: "Healthcare & Wellness",
        description:
            "Clinical workflow triage, patient navigation, and appointment coordination built with strict PHI safeguards and bi-directional EHR synchronization.",
        capabilities: [
            {
                num: "01",
                title: "Intelligent provider matching & scheduling",
                desc: "Matches clinical specialty, insurance eligibility, and calendar availability directly through bi-directional EHR sync."
            },
            {
                num: "02",
                title: "Prescription refill & lab result routing",
                desc: "Performs strict identity verification and triages routine administrative requests before clinical staff handoff."
            },
            {
                num: "03",
                title: "Post-discharge protocol adherence",
                desc: "Automates follow-up check-ins and detects recovery warning signals for prompt clinical escalation."
            }
        ],
        workflow: [
            { role: "PATIENT", action: "Care Request", sub: "SMS, patient portal, or voice" },
            { role: "COGNITO AI", action: "Clinical Intent Triage", sub: "HIPAA-verified protocol reasoning" },
            { role: "EHR / SCHEDULING", action: "Bi-Directional Calendar Sync", sub: "Epic / Cerner FHIR integration" },
            { role: "CLINICAL ACTION", action: "Confirmed Clinical Action", sub: "Automated appointment & care update" }
        ],
        systems: ["Epic Systems", "Cerner EHR", "AthenaHealth", "Twilio Healthcare"],
        security: [
            "HIPAA compliant architecture",
            "BAA contract ready",
            "Zero data retention mode"
        ],
        deploymentSpecs: [
            { label: "Privacy Mode", value: "Zero Data Retention (BAA)" },
            { label: "FHIR Integration", value: "Epic & Cerner Real-Time" },
            { label: "PHI Encryption", value: "End-to-End Encrypted Triage" },
            { label: "Compliance", value: "HIPAA & BAA Ready" }
        ]
    },
    {
        id: "education",
        num: "04",
        navTitle: "Education & EdTech",
        navCategory: "Academic Administration",
        domainTag: "04 / ACADEMIC ADMINISTRATION",
        title: "Education & EdTech",
        description:
            "Scalable prospective student advisory, financial aid guidance, and administrative workflow automation operating across global time zones.",
        capabilities: [
            {
                num: "01",
                title: "24/7 prospective applicant counseling",
                desc: "Provides verified guidance on program prerequisites, application deadlines, and tuition schedules without staff dependency."
            },
            {
                num: "02",
                title: "Automated administrative query resolution",
                desc: "Resolves high-volume student registrar inquiries, campus housing questions, and course registration workflows."
            },
            {
                num: "03",
                title: "Multilingual student support",
                desc: "Communicates fluently across 30+ languages, removing language barriers for international applicants and families."
            }
        ],
        workflow: [
            { role: "APPLICANT", action: "Admissions Inquiry", sub: "Student portal or campus mobile app" },
            { role: "COGNITO AI", action: "Multilingual Knowledge RAG", sub: "Curriculum & financial aid rules" },
            { role: "CAMPUS SYSTEM", action: "SIS & LMS Verification", sub: "Canvas LMS / Ellucian Banner API" },
            { role: "ADMISSION", action: "Instant Enrollment Action", sub: "Verified guidance & student record sync" }
        ],
        systems: ["Canvas LMS", "Ellucian Banner", "Salesforce Education", "Blackboard"],
        security: [
            "FERPA compliant workflows",
            "WCAG 2.1 AA accessible",
            "Tenant-isolated permissions"
        ],
        deploymentSpecs: [
            { label: "Accessibility", value: "WCAG 2.1 AA Compliant" },
            { label: "Language Engine", value: "30+ Languages Real-Time" },
            { label: "SIS Integration", value: "Canvas & Banner Connectors" },
            { label: "Compliance", value: "FERPA Student Privacy" }
        ]
    }
];

// Helper to transform any product's useCases array into Master Console schema
const buildProductScenarios = (productTitle, items) => {
    if (!items || items.length === 0) return I_COGNITO_SCENARIOS;

    return items.map((uCase, idx) => {
        const numStr = String(idx + 1).padStart(2, "0");
        const titleStr = uCase.title || `Use Case ${numStr}`;
        const bulletItems = uCase.items || [];

        return {
            id: `sector-${idx}`,
            num: numStr,
            navTitle: titleStr,
            navCategory: `Domain Operations 0${idx + 1}`,
            domainTag: `${numStr} / ${titleStr.toUpperCase()}`,
            title: titleStr,
            description: `Automated workflows and practice operations engineered specifically for ${titleStr}.`,
            metrics: null, // Zero fake numbers - only render when authentic metrics exist
            capabilities: bulletItems.map((itemText, iIdx) => ({
                num: String(iIdx + 1).padStart(2, "0"),
                title: itemText.split(".")[0] || itemText,
                desc: itemText
            })),
            workflow: [
                { role: "CLIENT / USER", action: "Domain Service Trigger", sub: "Web, portal, or mobile interface" },
                { role: productTitle.toUpperCase(), action: "AI Engine Reasoning", sub: "Real-time policy & data validation" },
                { role: "ENTERPRISE CORE", action: "System Reconciliation", sub: "Direct bi-directional API sync" },
                { role: "BUSINESS ACTION", action: "Automated Execution", sub: "Instant audited resolution" }
            ],
            systems: ["Core ERP / CRM", "Cloud Infrastructure", "Enterprise Messaging", "Reporting API"],
            security: [
                "SOC 2 Type II compliant",
                "End-to-end encrypted telemetry",
                "Role-based access controls"
            ],
            deploymentSpecs: [
                { label: "Deployment", value: "Dedicated Cloud / On-Premise" },
                { label: "Execution SLA", value: "Sub-Second Dispatch" },
                { label: "Integration", value: "Real-Time Bi-Directional Sync" },
                { label: "Compliance", value: "Enterprise-Grade Security" }
            ]
        };
    });
};

const ProductUseCaseSection2 = ({
    items,
    productTitle = "iCognito.ai",
    tagline,
    productId = "icognito-ai"
}) => {
    // Determine scenarios: Use bespoke scenarios for iCognito.ai, or dynamically build for any other product
    const scenarios = (productId === "icognito-ai" && (!items || items.length === 4))
        ? I_COGNITO_SCENARIOS
        : buildProductScenarios(productTitle, items);

    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const activeBtnRef = useRef(null);

    // Auto-advance sectors sequentially (01 -> 02 -> 03...) every 5.5 seconds
    useEffect(() => {
        if (isPaused || scenarios.length <= 1) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % scenarios.length);
        }, 5500);

        return () => clearInterval(interval);
    }, [isPaused, scenarios.length, activeIndex]);

    // Ensure active sidebar item is scrolled into view within the rail ONLY if the rail has overflow
    useEffect(() => {
        if (activeBtnRef.current) {
            const rail = activeBtnRef.current.closest(".sidebar-nav-rail");
            if (rail && rail.scrollHeight > rail.clientHeight) {
                const btnTop = activeBtnRef.current.offsetTop;
                rail.scrollTo({ top: Math.max(0, btnTop - 20), behavior: "smooth" });
            }
        }
    }, [activeIndex]);

    const activeIndustry = scenarios[activeIndex] || scenarios[0];

    // Harmonized section headline
    const isCognito = productId === "icognito-ai";
    const headlineFirst = isCognito ? "AI that operates" : "Use cases across industries";
    const headlineHighlight = isCognito ? "where the work happens." : `built for ${productTitle}.`;
    const subDesc = isCognito
        ? "Enterprise AI cannot live in an isolated chat window. Cognito connects directly to core ledgers, CRMs, and operational systems to execute critical workflows with provable business outcomes and zero compliance compromise."
        : `Discover how ${productTitle} powers domain-specific automation, connects directly to core enterprise systems, and streamlines operations with zero compromise.`;

    return (
        <section
            className="cognito-enterprise-section"
            id="deployment-scenarios"
            aria-label={`Use Cases for ${productTitle}`}
        >
            <div className="container">
                {/* Section Introduction: Harmonized 32px Headline */}
                <header className="section-intro-block">
                    <h3 className="section-headline">
                        {headlineFirst}{" "}
                        <span className="headline-highlight">{headlineHighlight}</span>
                    </h3>
                    <p className="section-subparagraph">{subDesc}</p>
                </header>

                {/* Desktop Master Console Enclosure (Pauses on hover for comfortable reading) */}
                <div
                    className="master-console-enclosure d-none d-md-grid"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {/* Left: Dedicated Sidebar with Nav & Deployment Specs */}
                    <aside className="console-sidebar">
                        <div className="sidebar-sticky-wrapper">
                            <div className="sidebar-nav-header">
                                <span className="sidebar-label">USE CASE SECTORS</span>
                            </div>

                            {/* Sector Navigation Rail */}
                            <nav
                                className="sidebar-nav-rail"
                                role="tablist"
                                aria-orientation="vertical"
                                aria-label="Use Case Sectors"
                            >
                                {scenarios.map((industry, idx) => {
                                    const isActive = idx === activeIndex;
                                    return (
                                        <button
                                            key={industry.id}
                                            ref={isActive ? activeBtnRef : null}
                                            type="button"
                                            role="tab"
                                            id={`tab-${industry.id}`}
                                            aria-selected={isActive}
                                            aria-controls={`panel-${industry.id}`}
                                            tabIndex={isActive ? 0 : -1}
                                            className={`sidebar-nav-item ${isActive ? "is-active" : ""}`}
                                            onClick={() => setActiveIndex(idx)}
                                        >
                                            {isActive && <span className="active-rail-bar" aria-hidden="true" />}
                                            <span className="item-num">{industry.num}</span>
                                            <div className="item-copy">
                                                <h4 className="item-title">{industry.navTitle}</h4>
                                                <p className="item-descriptor">{industry.navCategory}</p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </nav>
                        </div>
                    </aside>

                    {/* Right: Active Enterprise Intelligence Workspace */}
                    <div
                        className="console-main-workspace"
                        role="tabpanel"
                        id={`panel-${activeIndustry.id}`}
                        aria-labelledby={`tab-${activeIndustry.id}`}
                        key={activeIndustry.id}
                    >
                        {/* Active Header */}
                        <header className="workspace-header">
                            <span className="workspace-domain-tag">{activeIndustry.domainTag}</span>
                            <h3 className="workspace-title">{activeIndustry.title}</h3>
                            <p className="workspace-description">{activeIndustry.description}</p>
                        </header>

                        {/* Outcomes & Metrics (Rendered only when authentic data exists) */}
                        {activeIndustry.metrics && activeIndustry.metrics.length > 0 && (
                            <div className="workspace-metrics-band">
                                <div className="metrics-columns">
                                    {activeIndustry.metrics.map((metric, mIdx) => (
                                        <div key={mIdx} className="metric-item">
                                            <div className={`metric-value tone-${metric.tone}`}>
                                                {metric.value}
                                            </div>
                                            <div className="metric-context">
                                                <span className="metric-label">{metric.label}</span>
                                                <span className="metric-detail">{metric.detail}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Enterprise Capabilities */}
                        <div className="workspace-capabilities-section">
                            <h4 className="capabilities-label">ENTERPRISE CAPABILITIES</h4>
                            <div className="capabilities-table">
                                {activeIndustry.capabilities.map((cap) => (
                                    <div key={cap.num} className="capability-row">
                                        <span className="cap-num">{cap.num}</span>
                                        <div className="cap-body">
                                            <h5 className="cap-title">{cap.title}</h5>
                                            <p className="cap-description">{cap.desc}</p>
                                        </div>
                                        <div className="cap-affordance" aria-hidden="true">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path
                                                    d="M3.333 8h9.334M8.667 4l4 4-4 4"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Product Workflow Architecture */}
                        <div className="workspace-workflow-section">
                            <div className="workflow-title-row">
                                <h4 className="workflow-title">PRODUCT WORKFLOW</h4>
                                <span className="workflow-descriptor">
                                    CONVERSATION → REASONING → INTEGRATION → ACTION
                                </span>
                            </div>
                            <div className="workflow-diagram">
                                {activeIndustry.workflow.map((step, sIdx) => {
                                    return (
                                        <React.Fragment key={sIdx}>
                                            <div className={`workflow-node node-step-${sIdx}`}>
                                                <span className="node-role">{step.role}</span>
                                                <span className="node-action">{step.action}</span>
                                                <span className="node-sub">{step.sub}</span>
                                            </div>
                                            {sIdx < activeIndustry.workflow.length - 1 && (
                                                <div className={`workflow-arrow arrow-step-${sIdx}`} aria-hidden="true">
                                                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                                                        <path
                                                            d="M6 3L11 8L6 13"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </div>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Responsive Accordion (≤ 767px) */}
                <div
                    className="mobile-accordion-layout d-md-none"
                    role="tablist"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {scenarios.map((industry, idx) => {
                        const isExpanded = idx === activeIndex;
                        return (
                            <div
                                key={industry.id}
                                className={`mobile-accordion-card ${isExpanded ? "is-expanded" : ""}`}
                            >
                                <button
                                    type="button"
                                    className="mobile-accordion-trigger"
                                    onClick={() => setActiveIndex(isExpanded ? -1 : idx)}
                                    aria-expanded={isExpanded}
                                    aria-controls={`mobile-experience-${industry.id}`}
                                >
                                    <div className="trigger-left">
                                        <span className="trigger-num">{industry.num}</span>
                                        <div className="trigger-titles">
                                            <h4 className="trigger-main-title">{industry.navTitle}</h4>
                                            <p className="trigger-descriptor">{industry.navCategory}</p>
                                        </div>
                                    </div>
                                    <span className="trigger-chevron" aria-hidden="true">
                                        <svg
                                            width="18"
                                            height="18"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            className={isExpanded ? "is-rotated" : ""}
                                        >
                                            <path
                                                d="M4 6L8 10L12 6"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </span>
                                </button>

                                {isExpanded && (
                                    <div
                                        id={`mobile-experience-${industry.id}`}
                                        className="mobile-accordion-body"
                                    >
                                        <span className="workspace-domain-tag">{industry.domainTag}</span>
                                        <p className="mobile-desc">{industry.description}</p>

                                        {/* Mobile Metrics */}
                                        {industry.metrics && industry.metrics.length > 0 && (
                                            <div className="mobile-metrics-grid">
                                                {industry.metrics.map((metric, mIdx) => (
                                                    <div key={mIdx} className="metric-item">
                                                        <div className={`metric-value tone-${metric.tone}`}>
                                                            {metric.value}
                                                        </div>
                                                        <div className="metric-context">
                                                            <span className="metric-label">{metric.label}</span>
                                                            <span className="metric-detail">{metric.detail}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Mobile Capabilities */}
                                        <div className="mobile-capabilities-wrap">
                                            <h4 className="capabilities-label">ENTERPRISE CAPABILITIES</h4>
                                            <div className="capabilities-table">
                                                {industry.capabilities.map((cap) => (
                                                    <div key={cap.num} className="capability-row">
                                                        <span className="cap-num">{cap.num}</span>
                                                        <div className="cap-body">
                                                            <h5 className="cap-title">{cap.title}</h5>
                                                            <p className="cap-description">{cap.desc}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Mobile Workflow (Vertical) */}
                                        <div className="mobile-workflow-wrap">
                                            <h4 className="workflow-title">PRODUCT WORKFLOW</h4>
                                            <div className="mobile-workflow-vertical">
                                                {industry.workflow.map((step, sIdx) => {
                                                    const isFocal = sIdx === 1;
                                                    return (
                                                        <React.Fragment key={sIdx}>
                                                            <div className={`workflow-node ${isFocal ? "is-focal" : ""}`}>
                                                                <span className="node-role">{step.role}</span>
                                                                <span className="node-action">{step.action}</span>
                                                                <span className="node-sub">{step.sub}</span>
                                                            </div>
                                                            {sIdx < industry.workflow.length - 1 && (
                                                                <div className="workflow-down-arrow" aria-hidden="true">
                                                                    ↓
                                                                </div>
                                                            )}
                                                        </React.Fragment>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProductUseCaseSection2;
