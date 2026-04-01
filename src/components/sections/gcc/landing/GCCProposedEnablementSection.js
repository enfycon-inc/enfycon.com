"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/libs/gsap.config";

const proposedTabs = [
    {
        key: "workspace",
        label: "Proposed Workspace Infrastructure",
        icon: "🏢",
        subtitle: "Planned Development Vision",
        img: "/images/gcc/hero/office-spacce.jpg",
        body:
            "Our proposed GCC space vision for Bhubaneswar is designed around enterprise-grade office layouts, collaboration zones, meeting rooms, private cabins, and flexible expansion planning, subject to approvals and development milestones.",
        features: [
            {
                title: "Planned Premium Layouts",
                desc: "Design intent for private offices, shared work areas, and meeting spaces.",
            },
            {
                title: "Scalable Floor Planning",
                desc: "A facility roadmap built to support phased team growth over time.",
            },
            {
                title: "Collaboration-Ready Design",
                desc: "Workspace concepts for client teams, leadership reviews, and hybrid operations.",
            },
            {
                title: "Operational Convenience",
                desc: "Provisioning vision for support areas, pantry zones, and business utilities.",
            },
        ],
    },
    {
        key: "tech",
        label: "Proposed Technology Readiness",
        icon: "🔌",
        subtitle: "Enterprise Infrastructure Roadmap",
        img: "/images/gcc/tech-infrastructure.png",
        body:
            "The proposed environment is being planned with enterprise connectivity, security, and operational resilience in mind so that future occupiers have a space aligned to global working standards from day one of occupancy.",
        features: [
            {
                title: "Network-Ready Planning",
                desc: "Provisioning roadmap for leased-line connectivity, Wi-Fi, and secure access layers.",
            },
            {
                title: "Security-First Infrastructure",
                desc: "Planned controls for access management, surveillance, and operational governance.",
            },
            {
                title: "Business Continuity Design",
                desc: "Infrastructure intent for power backup and uptime-focused operations.",
            },
            {
                title: "Enterprise Workspace Standards",
                desc: "Technology planning aligned to the needs of global GCC occupiers.",
            },
        ],
    },
    {
        key: "ecosystem",
        label: "Bhubaneswar Talent & Ecosystem",
        icon: "👥",
        subtitle: "Location Advantage",
        img: "/images/gcc/talent-team.png",
        body:
            "Alongside the proposed space, Bhubaneswar offers access to a growing professional ecosystem, strong educational institutions, and an expanding business environment that supports long-term GCC growth.",
        features: [
            {
                title: "Skilled Talent Access",
                desc: "Proximity to engineering, technology, and operations talent pipelines.",
            },
            {
                title: "Business-Friendly Environment",
                desc: "A city increasingly positioned for structured enterprise expansion.",
            },
            {
                title: "Room to Scale",
                desc: "A lower-density operating environment suited for long-term workspace growth.",
            },
            {
                title: "Strategic Future Positioning",
                desc: "A planned GCC space vision aligned to Bhubaneswar's emerging market potential.",
            },
        ],
    },
];

export default function GCCProposedEnablementSection() {
    const containerRef = useRef(null);
    const [activeTab, setActiveTab] = useState(0);

    useGSAP(() => {
        gsap.from(".gcc-proposed-header", {
            y: 40,
            opacity: 0,
            duration: 1,
            scrollTrigger: { trigger: ".gcc-proposed-header", start: "top 85%" },
        });

        gsap.from(".gcc-proposed-feature", {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            scrollTrigger: { trigger: ".gcc-proposed-features", start: "top 85%" },
        });
    }, { scope: containerRef });

    const active = proposedTabs[activeTab];

    return (
        <section ref={containerRef} className="gcc-proposed-section">
            <div className="gcc-proposed-header">
                <div className="gcc-proposed-kicker">Proposed GCC Development Vision</div>
                <h2 className="gcc-proposed-title">
                    Planned Enablement Layers for
                    <br />
                    <span>Future GCC Space in Bhubaneswar</span>
                </h2>
                <p className="gcc-proposed-subtitle">
                    This section outlines enfycon&apos;s proposed approach to future GCC space development in Bhubaneswar.
                    It reflects the intended workspace, technology, and ecosystem vision and should be read as a forward-looking plan, subject to approvals and implementation milestones.
                </p>
            </div>

            <div className="gcc-proposed-tabs">
                {proposedTabs.map((tab, index) => (
                    <button
                        key={tab.key}
                        type="button"
                        className={`gcc-proposed-tab ${activeTab === index ? "active" : ""}`}
                        onClick={() => setActiveTab(index)}
                    >
                        <span className="tab-icon">{tab.icon}</span>
                        <span className="tab-label">{tab.label}</span>
                        <span className="tab-subtitle">{tab.subtitle}</span>
                    </button>
                ))}
            </div>

            <div className="gcc-proposed-split">
                <div className="gcc-proposed-image-panel">
                    <img src={active.img} alt={active.label} className="gcc-proposed-image" />
                    <div className="gcc-proposed-image-overlay" />
                    <div className="gcc-proposed-badge">
                        <span>{active.icon}</span>
                        <span>{active.label}</span>
                    </div>
                </div>

                <div className="gcc-proposed-content-panel">
                    <div className="gcc-proposed-content-kicker">{active.subtitle}</div>
                    <h3 className="gcc-proposed-content-title">{active.label}</h3>
                    <p className="gcc-proposed-content-body">{active.body}</p>

                    <div className="gcc-proposed-note">
                        Forward-looking statement:
                        This reflects planned infrastructure intent and positioning, not currently operational GCC inventory.
                    </div>

                    <div className="gcc-proposed-features">
                        {active.features.map((feature) => (
                            <div key={feature.title} className="gcc-proposed-feature">
                                <div className="feature-icon">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <circle cx="8" cy="8" r="7" stroke="#4361ee" strokeWidth="1.5" />
                                        <path d="M5 8l2 2 4-4" stroke="#4361ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="feature-title">{feature.title}</div>
                                    <div className="feature-desc">{feature.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .gcc-proposed-section {
                    background: #f8fafc;
                    overflow: hidden;
                }

                .gcc-proposed-header {
                    text-align: center;
                    padding: 6rem 2rem 4rem;
                    max-width: 920px;
                    margin: 0 auto;
                }

                .gcc-proposed-kicker {
                    font-size: 0.8rem;
                    font-weight: 800;
                    color: #4361ee;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    margin-bottom: 1.2rem;
                }

                .gcc-proposed-title {
                    font-size: clamp(2.2rem, 4.5vw, 3.5rem);
                    font-weight: 900;
                    color: #020828;
                    line-height: 1.08;
                    margin-bottom: 1.5rem;
                    font-family: var(--tj-ff-heading, "Outfit", sans-serif);
                    letter-spacing: -0.02em;
                }

                .gcc-proposed-title span {
                    background: linear-gradient(90deg, #4361ee, #4cc9f0);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .gcc-proposed-subtitle {
                    font-size: 1.02rem;
                    color: #64748b;
                    line-height: 1.8;
                    max-width: 760px;
                    margin: 0 auto;
                }

                .gcc-proposed-tabs {
                    display: flex;
                    max-width: 1300px;
                    margin: 0 auto;
                    padding: 0 2rem;
                    gap: 1rem;
                    border-bottom: 1px solid #e2e8f0;
                    background: #fff;
                }

                .gcc-proposed-tab {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 0.3rem;
                    padding: 1.5rem 2rem;
                    border: none;
                    background: transparent;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border-bottom: 3px solid transparent;
                    margin-bottom: -1px;
                    text-align: left;
                }

                .gcc-proposed-tab:hover {
                    background: #f8faff;
                }

                .gcc-proposed-tab.active {
                    border-bottom-color: #4361ee;
                    background: #f0f4ff;
                }

                .tab-icon {
                    font-size: 1.5rem;
                    margin-bottom: 0.2rem;
                }

                .tab-label {
                    font-size: 1rem;
                    font-weight: 800;
                    color: #020828;
                }

                .tab-subtitle {
                    font-size: 0.72rem;
                    color: #94a3b8;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                }

                .gcc-proposed-tab.active .tab-label {
                    color: #4361ee;
                }

                .gcc-proposed-split {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    min-height: 600px;
                }

                .gcc-proposed-image-panel {
                    position: relative;
                    overflow: hidden;
                }

                .gcc-proposed-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                    min-height: 520px;
                    transition: transform 1.5s ease;
                }

                .gcc-proposed-image-panel:hover .gcc-proposed-image {
                    transform: scale(1.03);
                }

                .gcc-proposed-image-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(135deg, rgba(2, 8, 40, 0.5) 0%, rgba(2, 8, 40, 0.15) 60%, transparent 100%);
                }

                .gcc-proposed-badge {
                    position: absolute;
                    top: 2rem;
                    left: 2rem;
                    background: rgba(255, 255, 255, 0.16);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.28);
                    padding: 0.8rem 1.4rem;
                    border-radius: 999px;
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                    color: #fff;
                    font-size: 0.85rem;
                    font-weight: 700;
                }

                .gcc-proposed-content-panel {
                    background: #020828;
                    padding: 4rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 1.4rem;
                }

                .gcc-proposed-content-kicker {
                    font-size: 0.78rem;
                    font-weight: 800;
                    color: #4cc9f0;
                    text-transform: uppercase;
                    letter-spacing: 0.15em;
                }

                .gcc-proposed-content-title {
                    font-size: clamp(1.9rem, 3vw, 2.6rem);
                    font-weight: 900;
                    color: #fff;
                    line-height: 1.12;
                    font-family: var(--tj-ff-heading, "Outfit", sans-serif);
                    margin: 0;
                }

                .gcc-proposed-content-body {
                    font-size: 1rem;
                    color: rgba(255, 255, 255, 0.76);
                    line-height: 1.78;
                    margin: 0;
                }

                .gcc-proposed-note {
                    border-left: 3px solid #4cc9f0;
                    background: rgba(255, 255, 255, 0.05);
                    color: rgba(255, 255, 255, 0.82);
                    font-size: 0.9rem;
                    line-height: 1.65;
                    padding: 1rem 1rem 1rem 1.1rem;
                }

                .gcc-proposed-features {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    border-top: 1px solid rgba(255, 255, 255, 0.08);
                    padding-top: 1.5rem;
                }

                .gcc-proposed-feature {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    padding: 1rem;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 1rem;
                }

                .feature-icon {
                    flex-shrink: 0;
                    margin-top: 0.2rem;
                }

                .feature-title {
                    color: #fff;
                    font-size: 0.98rem;
                    font-weight: 700;
                    margin-bottom: 0.3rem;
                }

                .feature-desc {
                    color: rgba(255, 255, 255, 0.66);
                    font-size: 0.9rem;
                    line-height: 1.6;
                }

                @media (max-width: 991px) {
                    .gcc-proposed-tabs {
                        flex-direction: column;
                        gap: 0;
                        padding: 0 1rem;
                    }

                    .gcc-proposed-split {
                        grid-template-columns: 1fr;
                    }

                    .gcc-proposed-content-panel {
                        padding: 2.5rem 1.5rem;
                    }
                }

                @media (max-width: 575px) {
                    .gcc-proposed-header {
                        padding: 4.5rem 1rem 3rem;
                    }

                    .gcc-proposed-tab {
                        padding: 1.2rem 1rem;
                    }

                    .gcc-proposed-badge {
                        top: 1rem;
                        left: 1rem;
                    }
                }
            `}</style>
        </section>
    );
}
