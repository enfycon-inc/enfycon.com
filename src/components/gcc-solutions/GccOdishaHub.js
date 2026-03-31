"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccOdishaHub = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".hub-step-card", {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".hub-grid",
                start: "top 80%",
            }
        });

        gsap.from(".hub-mantra-line", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".hub-mantra-section",
                start: "top 85%",
            }
        });
    }, { scope: containerRef });

    const HubSteps = [
        {
            title: "Rapid Urbanization",
            logic: "LOGIC 01",
            desc: "Smart city projects and expanding urban infrastructure are strengthening Bhubaneswar’s appeal.",
            icon: "fa-light fa-city"
        },
        {
            title: "Govt. Initiatives",
            logic: "LOGIC 02",
            desc: "Proactive IT policy, dedicated SEZs, and streamlined investment clearances for faster setup.",
            icon: "fa-light fa-landmark-dome"
        },
        {
            title: "Skilled Workforce",
            logic: "LOGIC 03",
            desc: "Premier institutions like IIT and NIT produce thousands of top-tier tech graduates annually.",
            icon: "fa-light fa-users-viewfinder"
        },
        {
            title: "Infrastructure Growth",
            logic: "LOGIC 04",
            desc: "International airport connectivity and high-speed broadband backbones for global operations.",
            icon: "fa-light fa-tower-broadcast"
        }
    ];

    return (
        <section ref={containerRef} className="gcc-odisha-hub-section philosophy-csr-style bg-white py-5">
            {/* Mantra Intro */}
            <div className="hub-mantra-section py-5 border-top border-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 text-center">
                            <div className="mantra-wrap py-4">
                                <p className="hub-mantra-line mb-3 fw-light text-uppercase text-primary" style={{ fontSize: '1rem', letterSpacing: '6px' }}>LOGIC 01-04: THE BHUBANESWAR FRONTIER</p>
                                <div className="mantra-divider my-4 mx-auto" style={{ width: '50px', height: '1.5px', background: '#020828', opacity: 0.2 }}></div>
                                <p className="hub-mantra-line mb-0 fw-bold" style={{ fontSize: '2.5rem', lineHeight: '1.2', color: '#020828', fontFamily: 'var(--tj-ff-heading)' }}>
                                    A Rising Hub for <br/>Global Capability Centers (GCCs).
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Strategic Info Grid */}
            <div className="hub-grid-section section-gap bg-light border-top">
                <div className="container py-5">
                    <div className="hub-grid row g-0 shadow-lg rounded-5 overflow-hidden border">
                        {HubSteps.map((step, idx) => (
                            <div key={idx} className="col-lg-3 col-md-6 border-end border-bottom-md">
                                <div className="hub-step-card h-100 bg-white p-5 transition-all">
                                    <div className="card-top mb-4">
                                        <div className="step-number text-primary fw-bold mb-3" style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}>
                                            {step.logic}
                                        </div>
                                        <div className="step-icon text-muted mb-3" style={{ fontSize: '2.5rem', opacity: 0.3 }}>
                                            <i className={step.icon}></i>
                                        </div>
                                    </div>
                                    <div className="card-content">
                                        <h4 className="step-title fw-bold text-uppercase mb-3" style={{ fontSize: '1rem', letterSpacing: '0.5px', color: '#020828' }}>
                                            {step.title}
                                        </h4>
                                        <p className="step-desc text-muted mb-0 italic" style={{ fontSize: '0.85rem', fontStyle: 'italic', lineHeight: '1.6' }}>
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .hub-step-card:hover {
                    background: #f8fafc !important;
                    transform: translateY(-8px);
                    box-shadow: 0 40px 80px rgba(67, 91, 145, 0.1) !important;
                    z-index: 10;
                }
                .hub-step-card:hover .step-icon {
                    color: #4361ee !important;
                    opacity: 1 !important;
                    transform: scale(1.1);
                }
            `}</style>
        </section>
    );
};

export default GccOdishaHub;
