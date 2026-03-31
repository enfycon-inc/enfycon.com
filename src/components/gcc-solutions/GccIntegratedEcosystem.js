"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccIntegratedEcosystem = () => {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".ecosystem-pillar", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".pillar-grid",
                start: "top 75%",
            }
        });

        gsap.from(".eco-mantra-line", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
                trigger: ".eco-mantra-section",
                start: "top 85%",
            }
        });
    }, { scope: containerRef });

    const pillars = [
        {
            title: "Workspace Infrastructure",
            logic: "LOGIC 12",
            desc: "Premium office suites, collaboration zones, and flexible layouts.",
            features: [
                "**Bespoke Design**: Tailored to global corporate standards.",
                "**Plug-and-Play**: Fully furnished and ready-to-move GCC space.",
                "**Scalability**: Dynamically expands as your team grows."
            ],
            image: "/images/gcc/odisha-hub.png",
            icon: "fa-light fa-building-circle-check"
        },
        {
            title: "Technology Layer",
            logic: "LOGIC 13",
            desc: "AI-driven productivity tools with 99.9% uptime SLA and SOC tiering.",
            features: [
                "**Cybersecurity**: Managed SOC, VLAN isolation, and Wi-Fi 6.",
                "**Connectivity**: Dedicated leased lines with redundant fiber backbones.",
                "**Smart Infras**: AI and IoT based face recognition and BMS dashboard."
            ],
            image: "/images/gcc/tech-layer.png",
            icon: "fa-light fa-shield-halved"
        },
        {
            title: "Talent Layer",
            logic: "LOGIC 14",
            desc: "Integrated staffing engine providing direct access to top engineering talent.",
            features: [
                "**Hiring-as-a-Service**: Rapid team buildout and onboarding.",
                "**Governance**: Local compliance and regulatory oversight.",
                "**Staffing Delivery**: Specialist talent engine focused on your GCC goals."
            ],
            image: "/images/gcc/odisha-hub.png",
            icon: "fa-light fa-users-gear"
        }
    ];

    return (
        <section ref={containerRef} className="gcc-integrated-ecosystem philosophy-csr-style">
            
            {/* Zen Mantra Section */}
            <div className="eco-mantra-section bg-white py-5 border-top border-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10 text-center">
                            <div className="mantra-wrap py-5">
                                <p className="eco-mantra-line mb-3 fw-light text-uppercase text-primary" style={{ fontSize: '1rem', letterSpacing: '6px' }}>LOGIC 12-14: THE ARCHITECTURE OF READINESS</p>
                                <div className="mantra-divider my-4 mx-auto" style={{ width: '60px', height: '1.5px', background: '#020828', opacity: 0.2 }}></div>
                                <p className="eco-mantra-line mb-0 fw-bold" style={{ fontSize: '2.5rem', lineHeight: '1.2', color: '#020828', fontFamily: 'var(--tj-ff-heading)' }}>
                                    Innovation Powered by Technology. <br/>Infrastructure Built for Scale.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pillars Section */}
            <section className="pillar-cards-section section-gap bg-light border-top">
                <div className="container py-5">
                    <div className="pillar-grid row g-5 justify-content-center">
                        {pillars.map((item, idx) => (
                            <div key={idx} className="col-lg-4 col-md-6">
                                <div className="ecosystem-pillar h-100 p-4 bg-white border-0 shadow-lg hover-elevate" style={{ borderRadius: '40px' }}>
                                    <div className="pillar-header d-flex align-items-center mb-4">
                                        <div className="pillar-logic me-3 text-primary fw-bold" style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}>
                                            {item.logic}
                                        </div>
                                        <div className="pillar-icon text-muted opacity-30 ms-auto">
                                            <i className={item.icon} style={{ fontSize: '1.5rem' }}></i>
                                        </div>
                                    </div>

                                    <div className="card-image-full mb-4 overflow-hidden" style={{ borderRadius: '30px', height: '220px' }}>
                                        <img 
                                            src={item.image} 
                                            alt={item.title} 
                                            className="w-100 h-100 transition-all shadow-sm"
                                            style={{ objectFit: 'cover' }}
                                        />
                                    </div>

                                    <div className="pillar-content">
                                        <h4 className="pillar-title fw-bold text-uppercase mb-2" style={{ fontSize: '1.1rem', letterSpacing: '1px', color: '#020828' }}>
                                            {item.title}
                                        </h4>
                                        <p className="pillar-desc text-muted mb-4 italic" style={{ fontSize: '0.9rem', fontStyle: 'italic', lineHeight: '1.6' }}>
                                            {item.desc}
                                        </p>
                                        
                                        <div className="pillar-features border-top pt-4">
                                            {item.features.map((feature, fidx) => (
                                                <div key={fidx} className="feature-line mb-3 d-flex align-items-baseline">
                                                    <div className="dot me-2 border-primary border border-2 rounded-circle" style={{ width: '8px', height: '8px', flexShrink: 0 }}></div>
                                                    <p className="mb-0 text-muted" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}
                                                       dangerouslySetInnerHTML={{ __html: feature.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style jsx global>{`
                .ecosystem-pillar {
                   transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .ecosystem-pillar:hover {
                   transform: translateY(-15px);
                   box-shadow: 0 50px 100px rgba(67, 91, 145, 0.12) !important;
                }
                .ecosystem-pillar:hover img {
                    transform: scale(1.05);
                }
            `}</style>
        </section>
    );
};

export default GccIntegratedEcosystem;
