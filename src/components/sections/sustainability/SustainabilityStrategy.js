"use client";
import React from "react";

const SustainabilityStrategy = ({ data }) => {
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
        <section className="sustainability-strategy-section" id="sustainability-strategy">
            <div className="container">
                <div className="strategy-header">
                    <span className="strategy-tag">{data.tag}</span>
                    <h2 className="strategy-title">{data.title}</h2>
                    <p className="strategy-intro">{data.intro}</p>
                </div>

                <div className="row g-4">
                    {data.pillars.map((pillar, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6">
                            <div
                                className="pillar-card"
                                style={{ "--pillar-accent": pillar.accentColor }}
                            >
                                <div className="pillar-card-photo">
                                    <img
                                        src={pillar.image}
                                        alt={pillar.title}
                                        className="pillar-photo-img"
                                        width={480}
                                        height={240}
                                    />
                                </div>
                                <div className="pillar-card-body">
                                    <div>
                                        <h3 className="pillar-title">{pillar.title}</h3>
                                        <h5 className="pillar-subtitle">{pillar.subtitle}</h5>
                                        <p className="pillar-desc">{pillar.desc}</p>
                                        <ul className="pillar-list">
                                            {pillar.priorities.map((item, pIdx) => (
                                                <li key={pIdx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <a
                                        href={pillar.anchor}
                                        className="pillar-cta-link"
                                        onClick={(e) => handleScroll(e, pillar.anchor)}
                                    >
                                        <span>{pillar.ctaText}</span>
                                        <i className="fa-regular fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SustainabilityStrategy;
