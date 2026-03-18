"use client";

import Image from "next/image";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import IconFeatureGrid from "@/components/shared/sections/IconFeatureGrid";
import IndustrySplitSection from "@/components/shared/sections/IndustrySplitSection";
import GCCContactSection from "@/components/sections/gcc/GCCContactSection";

const overviewParagraphs = [
    "enfycon enables global organizations to establish and scale their Global Capability Centers (GCCs) in Bhubaneswar with speed, control, and cost efficiency.",
    "We act as a strategic facility and operations partner, helping multinational companies build offshore capabilities without the complexity of setting up and managing infrastructure independently.",
    "Our focus is simple: You focus on business outcomes. We handle everything else.",
];

const trustCredibilityPoints = [
    "Serving US & Global Clients",
    "Staffing & Non-IT GCC Specialists",
    "Fast Setup | Scalable Teams | Full Compliance",
];

const featuredOpportunityPoints = [
    "Plug-and-Play: Fully furnished and IT-enabled.",
    "Scalable: Designed to accommodate growing teams.",
    'Immediate Deployment: Reduce your "Time to Market" to zero.',
];

const gccRunSupportBlocks = [
    {
        title: "Fully Managed GCC Infrastructure",
        icon: "fa-regular fa-building",
        points: [
            "Ready-to-use office spaces (including our 60,000 sq. ft. flagship facility)",
            "Enterprise-grade IT infrastructure and secure environments",
            "Scalable seating capacity and business continuity setup",
        ],
    },
    {
        title: "Build-Operate-Support Model",
        icon: "fa-regular fa-user-group",
        points: [
            "Rapid GCC setup within weeks",
            "Operational support and governance",
            "Transition flexibility (operate independently or continue managed)",
        ],
    },
    {
        title: "Talent Enablement Support",
        icon: "fa-regular fa-chart-mixed",
        points: [
            "Assistance with hiring and onboarding",
            "Workforce management support",
            "Seamless integration with your global teams",
        ],
    },
    {
        title: "Compliance & Administration",
        icon: "fa-regular fa-sliders-up",
        points: [
            "Local compliance and regulatory support",
            "Payroll and HR operations (as required)",
            "Comprehensive vendor and facility management",
        ],
    },
];

const setupProcessSteps = [
    {
        title: "Discovery Call",
        icon: "fa-regular fa-comments",
    },
    {
        title: "GCC Setup Plan",
        icon: "fa-regular fa-diagram-project",
    },
    {
        title: "Launch in 2-4 Weeks",
        icon: "fa-regular fa-rocket",
    },
    {
        title: "Scale & Optimize",
        icon: "fa-regular fa-chart-line-up",
    },
];

const indiaAdvantagePoints = [
    "Large talent pool",
    "Cost advantage",
    "English proficiency",
    "Proven global delivery",
];

const staffingCompaniesPoints = [
    "Experience with US staffing workflows",
    "VMS/MSP hiring support",
    "Focus on submissions and closures",
    "Teams aligned to US time zones",
];

const recruitmentPipelineStages = [
    {
        label: "Sourcing",
        icon: "fa-regular fa-users",
    },
    {
        label: "Screening",
        icon: "fa-regular fa-user-check",
    },
    {
        label: "Submissions",
        icon: "fa-regular fa-paper-plane",
    },
    {
        label: "Closures",
        icon: "fa-regular fa-handshake",
    },
];

const whyEnfycon = [
    {
        title: "Speed to Market",
        desc: "Launch your GCC faster without long setup cycles.",
        icon: "fa-regular fa-rocket",
    },
    {
        title: "Cost Efficiency",
        desc: "Avoid large upfront investments in infrastructure and operations.",
        icon: "fa-regular fa-piggy-bank",
    },
    {
        title: "Scalability",
        desc: "Expand or optimize your team size based on business demand.",
        icon: "fa-regular fa-chart-line-up",
    },
    {
        title: "Operational Control",
        desc: "Maintain full control over your teams, processes, and deliverables.",
        icon: "fa-regular fa-sliders-up",
    },
    {
        title: "India Advantage",
        desc: "Leverage India's strong talent pool across IT and non-IT domains.",
        icon: "fa-regular fa-globe-asia",
    },
    {
        title: "Execution Partnership",
        desc: "Work with a hands-on GCC execution partner focused on measurable operating outcomes.",
        icon: "fa-regular fa-handshake",
    },
];

const capabilities = [
    {
        title: "IT & Engineering Support Centers",
        desc: "Delivery-aligned engineering teams integrated with your global roadmap and execution model.",
        icon: "fa-regular fa-code",
    },
    {
        title: "Non-IT Back Office Operations",
        desc: "Streamlined process operations for finance, admin, documentation, and shared services teams.",
        icon: "fa-regular fa-briefcase",
    },
    {
        title: "Recruitment & Staffing Delivery Centers",
        desc: "High-velocity staffing operations aligned to submissions, closures, and client-side SLAs.",
        icon: "fa-regular fa-user-group",
    },
    {
        title: "Finance, HR, and Shared Services",
        desc: "Operational support for payroll, HR administration, reporting, and process governance.",
        icon: "fa-regular fa-file-invoice-dollar",
    },
    {
        title: "Customer Support & Operations",
        desc: "Scalable customer support teams with process controls and performance visibility.",
        icon: "fa-regular fa-headset",
    },
    {
        title: "Program Governance & Reporting",
        desc: "Structured reporting cadence with delivery governance for clarity, control, and accountability.",
        icon: "fa-regular fa-chart-mixed",
    },
];

const whoWeWorkWithCards = [
    {
        title: "Staffing & Recruiting Firms",
        icon: "fa-regular fa-user-check",
        points: [
            "Offshore recruiters",
            "VMS/MSP support",
            "Resume sourcing & submissions",
        ],
    },
    {
        title: "Non-IT Operations",
        icon: "fa-regular fa-briefcase",
        points: [
            "Back office",
            "Finance & payroll",
            "Customer support",
        ],
    },
    {
        title: "Enterprises / GCC Leaders",
        icon: "fa-regular fa-building",
        points: [
            "Dedicated GCC setup",
            "Offshore expansion",
            "Cost optimization",
        ],
    },
    {
        title: "Banking & Financial Services",
        icon: "fa-regular fa-building-columns",
        points: [
            "Operations and shared services support",
            "Process governance and compliance alignment",
            "Scalable delivery teams for core functions",
        ],
    },
    {
        title: "Government & Public Sector",
        icon: "fa-regular fa-landmark",
        points: [
            "Structured execution support teams",
            "Program operations and reporting support",
            "Delivery models aligned to public-sector workflows",
        ],
    },
    {
        title: "Healthcare & Life Sciences",
        icon: "fa-regular fa-user-doctor",
        points: [
            "Back-office and support operations",
            "Process-driven team buildout",
            "Scalable non-IT delivery capabilities",
        ],
    },
];

const locationAdvantage = [
    "Access to skilled talent",
    "Strong connectivity",
    "Business-friendly ecosystem",
];

const approachSteps = [
    "1. Understand Your Business Needs",
    "2. Design the GCC Structure",
    "3. Set Up Infrastructure & Operations",
    "4. Enable Hiring & Team Buildout",
    "5. Ongoing Support & Scale",
];

const GCCLandingContent = () => {
    return (
        <main>
            <FullScreenHero
                title="Build Your Global Capability Center in India - Fast and Scalable"
                text="Launch offshore teams in 2-4 weeks with fully managed infrastructure, hiring, and operations support."
                breadcrums={[{ name: "GCC Solutions", path: "/global-capability-center" }]}
                image="/images/culture/enfycon.jpg"
                ctaText="Book a Free Consultation"
                ctaLink="#gcc-contact"
                trustPoints={trustCredibilityPoints}
            />

            <section className="tj-service-area gcc-page" id="gcc-details">
                <div className="container section-gap-top mb-0">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="post-details-wrapper py-5">
                                <h3 className="section-title text-primary mb-4">About Us</h3>
                                <div className="blog-text">
                                    <div className="service-section wow fadeInUp" data-wow-delay=".3s">
                                        {overviewParagraphs.map((text, idx) => (
                                            <p key={idx} className="mb-4">{text}</p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <IndustrySplitSection
                    sectionClass="pb-5 gcc-featured-split"
                    item={{
                        kicker: "Featured Opportunity",
                        title: "Ready-to-Move GCC Space",
                        desc: "We currently offer a 60,000 sq. ft. premium office environment designed specifically for GCC standards.",
                        points: featuredOpportunityPoints,
                        image: "/images/gcc/gcc.jpg",
                    }}
                />

                <div className="gcc-needs-section py-5 wow fadeInUp" data-wow-delay=".3s">
                    <div className="container">
                        <div className="gcc-needs-head mb-4">
                            <span className="needs-kicker">
                                <i className="tji-box"></i> What We Do
                            </span>
                           
                            <p className="gcc-needs-copy mb-0">
                                We provide end-to-end support for organizations looking to build or expand their GCC operations in India through four core pillars:
                            </p>
                        </div>
                        <div className="row g-4">
                            {gccRunSupportBlocks.map((item, idx) => (
                                <div className="col-lg-6" key={item.title}>
                                    <div className={`gcc-needs-card gcc-needs-card-${idx + 1} h-100`}>
                                        <div className="card-top">
                                            <span className="card-count">{String(idx + 1).padStart(2, "0")}</span>
                                        </div>
                                        <h5 className="title">{item.title}</h5>
                                        <ul className="gcc-needs-list mt-3">
                                            {item.points.map((point) => (
                                                <li key={point}>{point}</li>
                                            ))}
                                        </ul>
                                        <span className="card-watermark" aria-hidden="true">
                                            <i className={item.icon}></i>
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

                <div className="gcc-how-section py-5 wow fadeInUp" data-wow-delay=".3s">
                    <div className="container">
                        <div className="gcc-how-head text-center mb-4">
                            <span className="sub-title">
                                <i className="tji-box"></i> How It Works
                            </span>
                            <h3 className="sec-title mt-3 mb-2">Built for Speed, Designed for Scale</h3>
                            <p className="how-intro mb-0">
                                A transparent 4-step rollout model that gets your GCC operational quickly with clear milestones.
                            </p>
                        </div>

                        <div className="gcc-process-flow">
                            <div className="sec-heading text-center mb-4">
                                <h4 className="gcc-process-heading mt-3">Simple 4-Step Setup Process</h4>
                                <p className="gcc-process-copy mb-0">
                                    Each phase is structured to reduce setup friction and accelerate business-ready execution.
                                </p>
                            </div>

                            <div className="gcc-process-track">
                                {setupProcessSteps.map((step, idx) => (
                                    <div className="gcc-process-step" key={step.title}>
                                        <span className="step-index">{String(idx + 1).padStart(2, "0")}</span>
                                        <div className="step-icon">
                                            <i className={step.icon}></i>
                                        </div>
                                        <h5 className="step-title">{step.title}</h5>
                                        {idx < setupProcessSteps.length - 1 ? (
                                            <span className="step-connector" aria-hidden="true">
                                                <i className="tji-arrow-right-long"></i>
                                            </span>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="gcc-india-advantage mt-5">
                            <div className="advantage-unified-card">
                                <div className="row g-4 align-items-stretch">
                                    <div className="col-lg-6">
                                        <div className="advantage-content h-100">
                                            <h4 className="advantage-title">Why Build Your GCC in India</h4>
                                            <ul className="advantage-list">
                                                {indiaAdvantagePoints.map((point) => (
                                                    <li key={point}>
                                                        <i className="tji-check"></i>
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="advantage-visual h-100">
                                            <Image
                                                src="/images/locations/hyderabad.jpg"
                                                alt="India GCC advantage"
                                                fill
                                                style={{ objectFit: "cover" }}
                                            />
                                            <div className="visual-badge">
                                                <i className="fa-regular fa-globe-asia"></i>
                                                <span>India Advantage</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="gcc-staffing-focus mt-5">
                            <div className="row g-4 align-items-stretch">
                                <div className="col-lg-6">
                                    <div className="staffing-content h-100">
                                        <h4 className="staffing-title">Built for Staffing Companies</h4>
                                        <ul className="staffing-list">
                                            {staffingCompaniesPoints.map((point) => (
                                                <li key={point}>
                                                    <i className="tji-check"></i>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="staffing-visual h-100" aria-label="Recruitment lifecycle pipeline graphic">
                                        <div className="pipeline-head">
                                            <span className="pipeline-chip">Recruitment Lifecycle</span>
                                        </div>
                                        <div className="staffing-visual-track">
                                            {recruitmentPipelineStages.map((stage, idx) => (
                                                <div className="pipeline-stage-wrap" key={stage.label}>
                                                    <div className="pipeline-stage">
                                                        <span className="stage-icon">
                                                            <i className={stage.icon}></i>
                                                        </span>
                                                        <span className="stage-label">{stage.label}</span>
                                                    </div>
                                                    {idx < recruitmentPipelineStages.length - 1 ? (
                                                        <span className="pipeline-connector" aria-hidden="true">
                                                            <i className="tji-arrow-right-long"></i>
                                                        </span>
                                                    ) : null}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <IconFeatureGrid
                    title="Why enfycon"
                    items={whyEnfycon}
                    sectionClass="gcc-why-section py-5"
                    cardClass="gradient-border-card"
                />

                <section className="who-innovation-section py-5 wow fadeInUp" data-wow-delay=".3s">
                    <div className="container">
                        <div className="who-innovation-head text-center mb-5">
                            <span className="sub-title">
                                <i className="tji-box"></i> Who We Work With
                            </span>
                           
                        </div>
                        <div className="row g-4">
                            {whoWeWorkWithCards.map((card, idx) => (
                                <div className="col-lg-4 col-md-6" key={card.title}>
                                    <article className={`who-pillar-card who-pillar-${idx + 1} h-100`}>
                                        <div className="pillar-top">
                                            <span className="pillar-index">{String(idx + 1).padStart(2, "0")}</span>
                                            <span className="pillar-label">Priority Segment</span>
                                        </div>
                                        <div className="content">
                                            <h5 className="title">{card.title}</h5>
                                            <ul className="pillar-points mt-3">
                                                {card.points.map((point) => (
                                                    <li key={point}>
                                                        <i className="fa-solid fa-arrow-right-long"></i>
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </article>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <IconFeatureGrid
                    title="Our Capabilities"
                    items={capabilities}
                    sectionClass="gcc-capabilities-section py-5"
                />

                <div className="bg-gray-1 py-5 wow fadeInUp" data-wow-delay=".3s">
                    <div className="container">
                        <div className="sec-heading text-center mb-5">
                            <span className="sub-title">
                                <i className="tji-box"></i> GCC Readiness Framework
                            </span>
                            <h2 className="sec-title">Location Advantage & Our Approach</h2>
                        </div>
                        <div className="row g-4">
                            <div className="col-lg-6">
                                <div className="industry-cta-box h-100 text-start">
                                    <h3 className="title text-primary mb-3">Location Advantage</h3>
                                    <ul className="industry-edge-list">
                                        {locationAdvantage.map((item) => (
                                            <li key={item}>
                                                <i className="tji-check"></i>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="industry-cta-box h-100 text-start">
                                    <h3 className="title text-primary mb-3">Our Approach</h3>
                                    <ul className="industry-edge-list">
                                        {approachSteps.map((step) => (
                                            <li key={step}>
                                                <i className="tji-check"></i>
                                                <span>{step}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <GCCContactSection />
            </section>
        </main>
    );
};

export default GCCLandingContent;
