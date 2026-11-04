"use client";
import React, { useEffect } from "react";
import Image from "next/image";

const OfficeOpening = () => {
    useEffect(() => {
        // Initialize WOW.js animations dynamically
        if (typeof window !== "undefined") {
            import("wow.js").then(({ default: WOW }) => {
                new WOW().init();
            }).catch(() => {});

            // Refresh ScrollSmoother / ScrollTrigger height
            setTimeout(() => {
                import("gsap/dist/ScrollTrigger").then(({ ScrollTrigger }) => {
                    ScrollTrigger?.refresh?.();
                }).catch(() => {});
            }, 300);
        }
    }, []);

    const galleryItems = [
        {
            src: "/images/culture/office-opening/office-floor-wide.jpg",
            title: "A Modern Workspace Built for Innovation",
            subtitle: "State-of-the-art workstations and dynamic collaborative zones",
            badge: "New Facility",
            colSpan: "col-lg-8 col-md-12",
            height: "460px",
            objectPosition: "center center"
        },
        {
            src: "/images/culture/office-opening/new-office-team.jpg",
            title: "The Enfycon Team",
            subtitle: "United by passion, dedication, and technical excellence",
            badge: "Our People",
            colSpan: "col-lg-4 col-md-12",
            height: "460px",
            objectPosition: "center 25%"
        },
        {
            src: "/images/culture/office-opening/team-collaboration-1.jpg",
            title: "Everyday Synergy",
            subtitle: "Open collaboration and vibrant team discussions",
            badge: "Teamwork",
            colSpan: "col-lg-4 col-md-6",
            height: "360px",
            objectPosition: "center 25%"
        },
        {
            src: "/images/culture/office-opening/team-collaboration-2.jpg",
            title: "Where Ideas Spark",
            subtitle: "Empowered minds architecting forward-thinking solutions",
            badge: "Culture",
            colSpan: "col-lg-4 col-md-6",
            height: "360px",
            objectPosition: "center 25%"
        },
        {
            src: "/images/culture/office-opening/office-celebration-dinner.jpg",
            title: "Celebrating Milestones",
            subtitle: "Commemorating new beginnings and shared achievements",
            badge: "Celebration",
            colSpan: "col-lg-4 col-md-12",
            height: "360px",
            objectPosition: "center 30%"
        }
    ];

    return (
        <section className="office-opening-section py-5 position-relative" style={{ backgroundColor: "#f8fafd" }}>
            <div className="container py-4">
                {/* Section Heading */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-xl-8 col-lg-10">
                        <span 
                            className="badge px-3 py-2 rounded-pill text-uppercase mb-3 wow fadeInUp" 
                            data-wow-delay="0.1s"
                            style={{ 
                                background: "rgba(0, 51, 102, 0.08)", 
                                color: "#003366", 
                                fontWeight: 700,
                                letterSpacing: "1.2px",
                                fontSize: "0.8rem"
                            }}
                        >
                            <i className="fa-solid fa-sparkles me-2"></i>Milestone & Expansion
                        </span>
                        <h2 className="display-6 fw-bold mb-3 text-dark wow fadeInUp" data-wow-delay="0.2s">
                            Expanding Horizons: Our New Workspace
                        </h2>
                        <p className="lead text-secondary mx-auto wow fadeInUp" data-wow-delay="0.3s" style={{ maxWidth: "720px", fontSize: "1.08rem", lineHeight: "1.7" }}>
                            As our family continues to grow, so does our creative home. Our new office is purposefully designed to foster seamless collaboration, creativity, and wellbeing for every team member.
                        </p>
                    </div>
                </div>

                {/* Photo Showcase Grid */}
                <div className="row g-4">
                    {galleryItems.map((item, index) => (
                        <div key={index} className={item.colSpan}>
                            <div 
                                className="office-opening-card wow fadeInUp position-relative overflow-hidden rounded-4 shadow-sm h-100"
                                data-wow-delay={`${0.15 + index * 0.08}s`}
                                style={{ 
                                    minHeight: item.height, 
                                    height: "100%", 
                                    cursor: "pointer",
                                    border: "1px solid rgba(0, 51, 102, 0.08)"
                                }}
                            >
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="office-opening-img transition-all"
                                    style={{ objectFit: "cover", objectPosition: item.objectPosition || "center center" }}
                                />
                                
                                {/* Badge */}
                                <div className="position-absolute top-0 start-0 p-3 z-2">
                                    <span 
                                        className="badge bg-white text-dark rounded-pill px-3 py-2 shadow-sm"
                                        style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.5px" }}
                                    >
                                        {item.badge}
                                    </span>
                                </div>

                                {/* Gradient Overlay & Description */}
                                <div 
                                    className="office-opening-overlay position-absolute bottom-0 start-0 end-0 p-4 text-white z-2 d-flex flex-column justify-content-end"
                                    style={{
                                        background: "linear-gradient(to top, rgba(0, 18, 41, 0.88) 0%, rgba(0, 25, 55, 0.45) 55%, transparent 100%)",
                                        minHeight: "50%"
                                    }}
                                >
                                    <h4 className="fw-bold mb-1 text-white" style={{ fontSize: "1.25rem", textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>
                                        {item.title}
                                    </h4>
                                    <p className="small mb-0 text-white-50" style={{ fontSize: "0.9rem" }}>
                                        {item.subtitle}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OfficeOpening;
