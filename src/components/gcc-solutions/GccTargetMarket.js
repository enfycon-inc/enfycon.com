"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccTargetMarket = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".segment-card", {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            scrollTrigger: {
                trigger: ".segment-grid",
                start: "top 80%",
            }
        });
    }, { scope: containerRef });

    const segments = [
        {
            title: "Enterprise IT GCCs",
            logic: "LOGIC 09",
            details: "Software development, QA testing, and digital transformation teams for **Fortune 500 companies** seeking Bhubaneswar’s engineering talent.",
            icon: "fa-light fa-computer-classic"
        },
        {
            title: "R&D & Innovation",
            logic: "LOGIC 10",
            details: "Product development and research teams in **Tech, Pharma,** and manufacturing that value close access to universities and research ecosystems.",
            icon: "fa-light fa-microscope"
        },
        {
            title: "GCC-Ready Strategy",
            logic: "LOGIC 11",
            details: "Managed for organizations typically requiring **20-200 seats** in their initial phase, seeking a managed environment that can scale as operations mature.",
            icon: "fa-light fa-rocket-launch"
        }
    ];

    return (
        <section ref={containerRef} className="gcc-target-market philosophy-csr-style bg-white py-5">
            <div className="container py-5">
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-10 text-center">
                        <span className="strategic-tag text-primary fw-bold text-uppercase mb-3 d-block" style={{ fontSize: '0.85rem', letterSpacing: '6px' }}>LOGIC 09-11: THE PRIMARY TARGET</span>
                        <h3 className="sec-title uppercase fw-light" style={{ fontSize: '2.5rem', letterSpacing: '2px', color: '#020828', fontFamily: 'var(--tj-ff-heading)' }}>
                            Building the <span>Future Ecosystem</span>.
                        </h3>
                        <div className="mantra-divider my-4 mx-auto" style={{ width: '50px', height: '1.5px', background: '#020828', opacity: 0.2 }}></div>
                    </div>
                </div>

                <div className="segment-grid row g-4 justify-content-center">
                    {segments.map((item, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6">
                            <div className="segment-card h-100 bg-light p-5 transition-all text-center border-0 hover-lift" style={{ borderRadius: '35px' }}>
                                <div className="card-top mb-4">
                                    <div className="segment-number text-primary fw-bold mb-3" style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}>
                                        {item.logic}
                                    </div>
                                    <div className="segment-icon text-muted mb-3" style={{ fontSize: '3rem', opacity: 0.2 }}>
                                        <i className={item.icon}></i>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <h4 className="segment-title fw-bold text-uppercase mb-4" style={{ fontSize: '1rem', letterSpacing: '1px', color: '#020828' }}>
                                        {item.title}
                                    </h4>
                                    <p className="segment-details text-muted mb-0 mx-auto" style={{ fontSize: '0.85rem', lineHeight: '1.8', fontStyle: 'italic', maxWidth: '300px' }}
                                       dangerouslySetInnerHTML={{ __html: item.details.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                .hover-lift {
                    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .hover-lift:hover {
                    background: #020828 !important;
                    transform: translateY(-15px);
                    box-shadow: 0 40px 80px rgba(2, 8, 40, 0.2) !important;
                }
                .hover-lift:hover .segment-icon, 
                .hover-lift:hover .segment-number,
                .hover-lift:hover .segment-title,
                .hover-lift:hover .segment-details {
                    color: white !important;
                    opacity: 1 !important;
                }
            `}</style>
        </section>
    );
};

export default GccTargetMarket;
