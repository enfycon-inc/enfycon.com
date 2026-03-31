"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccStrategyRoadmap = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".roadmap-card", {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".roadmap-grid",
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    const revenueModel = [
        {
            title: "Membership Revenue",
            logic: "LOGIC 15.1",
            desc: "The core recurring base for GCC deployment.",
            details: "Daily passes, monthly passes, private cabins, and long-term office plans designed for dynamic teams and resident companies.",
            icon: "fa-light fa-id-card-clip"
        },
        {
            title: "IT & Managed Services",
            logic: "LOGIC 15.2",
            desc: "Premium margin through specialized support.",
            details: "Managed infrastructure, security consulting, and fully integrated enterprise tech woven into the workspace experience.",
            icon: "fa-light fa-desktop-arrow-down"
        },
        {
            title: "Virtual Office & Events",
            logic: "LOGIC 15.3",
            desc: "Diversifying revenue through community.",
            details: "Mail handling, registration, community leadership events, and innovation workshops to drive business presence and growth.",
            icon: "fa-light fa-calendar-star"
        }
    ];

    return (
        <section ref={containerRef} className="gcc-strategy-roadmap philosophy-csr-style bg-light py-5">
            <div className="container py-5">
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-10 text-center px-4">
                        <span className="strategic-tag text-primary fw-bold text-uppercase mb-3 d-block" style={{ fontSize: '0.85rem', letterSpacing: '6px' }}>LOGIC 15: THE GROWTH MODEL</span>
                        <h3 className="sec-title uppercase fw-light" style={{ fontSize: '2.5rem', letterSpacing: '2px', color: '#020828', fontFamily: 'var(--tj-ff-heading)' }}>
                            Strategic <span>Revenue Architecture</span>.
                        </h3>
                        <p className="desc text-muted mt-3 mb-4 mx-auto" style={{ fontSize: '1.1rem', maxWidth: '700px' }}>
                           Our financial model is built around multiple complementary revenue streams 
                           that balance stability, scalability, and long-term corporate growth.
                        </p>
                        <div className="mantra-divider my-4 mx-auto" style={{ width: '50px', height: '1.5px', background: '#020828', opacity: 0.2 }}></div>
                    </div>
                </div>

                <div className="roadmap-grid row g-4 justify-content-center">
                    {revenueModel.map((item, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6">
                            <div className="roadmap-card h-100 p-5 bg-white border rounded-4 shadow-sm hover-glance">
                                <div className="card-top mb-4 d-flex justify-content-between align-items-start">
                                    <div className="logic-num text-primary fw-bold" style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}>
                                        {item.logic}
                                    </div>
                                    <div className="roadmap-icon text-muted opacity-30">
                                        <i className={item.icon} style={{ fontSize: '1.8rem' }}></i>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <h4 className="roadmap-title fw-bold text-uppercase mb-3" style={{ fontSize: '1.1rem', letterSpacing: '0.5px', color: '#020828' }}>
                                        {item.title}
                                    </h4>
                                    <p className="roadmap-desc text-muted mb-4 pb-3 border-bottom font-italic" style={{ fontSize: '0.85rem', fontStyle: 'italic', fontWeight: '600' }}>
                                        {item.desc}
                                    </p>
                                    <p className="roadmap-details text-muted mb-0" style={{ fontSize: '0.85rem', lineHeight: '1.6' }}>
                                        {item.details}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                .roadmap-card {
                    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .roadmap-card:hover {
                    box-shadow: 0 40px 80px rgba(67, 91, 145, 0.1) !important;
                    transform: translateY(-10px);
                    border-color: #4361ee !important;
                }
                .roadmap-card:hover .roadmap-icon {
                    color: #4361ee !important;
                    opacity: 1 !important;
                }
            `}</style>
        </section>
    );
};

export default GccStrategyRoadmap;
