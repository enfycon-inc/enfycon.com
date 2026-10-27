"use client";
import React from "react";
import Link from "next/link";

const SustainabilityHero = ({ data }) => {
    const handleScroll = (e, targetId) => {
        if (targetId && targetId.startsWith("#")) {
            e.preventDefault();
            const el = document.querySelector(targetId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <section className="sustainability-hero-section">
            {/* Full-bleed background hero picture */}
            <div className="hero-full-bg">
                <img
                    src={data.image || "/images/sustainability/hero-sustainability.jpg"}
                    alt="Enfycon Sustainable Architecture"
                    className="hero-full-bg-img"
                />
                <div className="hero-full-scrim"></div>
            </div>

            <div className="hero-ambient-glow"></div>

            <div className="container position-relative z-1">
                <div className="row">
                    <div className="col-lg-9 col-xl-8">
                        <div className="hero-badge-pill">
                            <i className="fa-regular fa-leaf"></i>
                            <span>{data.badge}</span>
                        </div>
                        <h1 className="hero-title">
                            Building a <span>Sustainable Future</span>
                        </h1>
                        <p className="hero-desc">{data.desc}</p>
                        <div className="hero-cta-group">
                            <Link href={data.ctaLink} className="btn-hero-primary">
                                <span>{data.ctaText}</span>
                                <i className="fa-regular fa-arrow-right"></i>
                            </Link>
                            <a
                                href={data.secondaryCtaLink}
                                className="btn-hero-outline"
                                onClick={(e) => handleScroll(e, data.secondaryCtaLink)}
                            >
                                <span>{data.secondaryCtaText}</span>
                                <i className="fa-regular fa-arrow-down"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating bottom badge */}
            <div className="hero-floating-pill-wrap">
                <div className="hero-floating-pill">
                    <div className="pill-dot"></div>
                    <span>Responsible Impact & Sustainable Engineering</span>
                </div>
            </div>
        </section>
    );
};

export default SustainabilityHero;
