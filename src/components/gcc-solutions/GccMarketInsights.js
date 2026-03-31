"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccMarketInsights = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".market-card", {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".market-grid",
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    const MarketSteps = [
        {
            title: "The GCC Surge",
            logic: "LOGIC 05",
            val: "2,400+ Centers",
            desc: "Projected GCCs in India by 2030 as multinational companies shift toward resilient Tier-2 hubs.",
            thoughts: [
                "Rising costs and talent saturation are pushing companies toward high-potential Tier-2 cities.",
                "Bhubaneswar is uniquely positioned to capture a significant share of this GCC migration."
            ]
        },
        {
            title: "Tier-2 Advantage",
            logic: "LOGIC 06",
            val: "30-40% Cost Save",
            desc: "Significant operational cost advantage over Tier-1 metros like Bengaluru, Hyderabad, and Pune.",
            thoughts: [
                "Focus on speed-to-market and agility for phased setup and team ramp-up.",
                "Reduction in overhead without compromising on quality or operational control."
            ]
        },
        {
            title: "Market CAGR",
            logic: "LOGIC 07",
            val: "18-22% Growth",
            desc: "Sustainable demand driven by institutional maturity and regional IT infrastructure spillovers.",
            thoughts: [
                "Bhubaneswar flexible workspace market estimated at 800,000 sq. ft. of total inventory.",
                "Migration driven by smarter infrastructure and proactive government support."
            ]
        },
        {
            title: "Strategic Gap",
            logic: "LOGIC 08",
            val: "Critical Whitespace",
            desc: "Absence of enterprise-grade GCC infrastructure with dedicated SOC and IT staffing support.",
            thoughts: [
                "Existing players primarily serve small startups; enterprise GCC needs are underserved.",
                "enfycon fills this gap with 40,000 sq. ft. of Grade-A, security-focused capability."
            ]
        }
    ];

    return (
        <section ref={containerRef} className="gcc-market-insights philosophy-csr-style bg-light py-5">
            <div className="container py-5">
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-8 text-center px-4 mb-4">
                        <span className="strategic-tag text-primary fw-bold text-uppercase mb-3 d-block" style={{ fontSize: '0.85rem', letterSpacing: '6px' }}>LOGIC 05-08: THE STRATEGIC OPPORTUNITY</span>
                        <h3 className="sec-title uppercase fw-light" style={{ fontSize: '2.5rem', letterSpacing: '2px', color: '#020828', fontFamily: 'var(--tj-ff-heading)' }}>Demystifying the <span>GCC Landscape</span>.</h3>
                        <p className="desc text-muted mt-3" style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                           A deep-dive into the market forces driving GCC spillovers intoTier-2 India.
                        </p>
                    </div>
                    <div className="market-divider my-4 mx-auto" style={{ width: '50px', height: '1.5px', background: '#020828', opacity: 0.1 }}></div>
                </div>

                <div className="market-grid row g-4 justify-content-center">
                    {MarketSteps.map((step, idx) => (
                        <div key={idx} className="col-lg-6">
                            <div className="market-card philosophy-content-card h-100 p-5 bg-white border rounded-3 shadow-sm hover-elevate">
                                <div className="card-top d-flex align-items-center mb-4 pb-3 border-bottom">
                                    <div className="card-logic me-4">
                                        <div className="logic-pill px-3 py-1 bg-primary text-white mb-2" style={{ fontSize: '0.65rem', fontWeight: '900', borderRadius: '50px' }}>{step.logic}</div>
                                        <h4 className="card-title fw-bold text-uppercase mb-0" style={{ fontSize: '1.1rem', letterSpacing: '1px', color: '#020828' }}>{step.title}</h4>
                                    </div>
                                    <div className="card-value ms-auto" style={{ fontSize: '2.5rem', fontWeight: '950', color: '#4361ee', fontFamily: 'var(--tj-ff-heading)' }}>
                                        {step.val}
                                    </div>
                                </div>

                                <div className="card-content">
                                    <p className="card-desc text-muted mb-4 pb-3 border-bottom" style={{ fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.6' }}>
                                        {step.desc}
                                    </p>
                                    <ul className="list-unstyled">
                                        {step.thoughts.map((thought, i) => (
                                            <li key={i} className="mb-3 d-flex align-items-baseline">
                                                <div className="dot me-3 bg-primary rounded-circle" style={{ width: '6px', height: '6px', flexShrink: 0 }}></div>
                                                <p className="small mb-0 text-muted" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>
                                                   {thought}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                .market-card:hover {
                    box-shadow: 0 50px 100px rgba(67, 91, 145, 0.08) !important;
                    transform: translateY(-10px);
                    border-color: rgba(67, 97, 238, 0.1) !important;
                }
                .hover-elevate {
                    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }
            `}</style>
        </section>
    );
};

export default GccMarketInsights;
