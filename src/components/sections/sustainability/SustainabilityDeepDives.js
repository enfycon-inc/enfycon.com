import React from "react";

const SustainabilityDeepDives = ({ data }) => {
    const { people, planet, integrity } = data;

    return (
        <section className="sustainability-deepdives-section">
            <div className="container">
                {/* Section 6: Our People and Communities (Editorial Split: Photo Left, Content Right) */}
                <div className="deepdive-block" id={people.id}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-5 order-lg-1 order-2">
                            <div className="deepdive-photo-card">
                                <img
                                    src={people.image || "/images/sustainability/pillar-people.jpg"}
                                    alt={people.title}
                                    className="deepdive-photo-img"
                                    width={560}
                                    height={420}
                                />
                                <div className="deepdive-photo-badge">
                                    <i className="fa-regular fa-users"></i>
                                    <span>Empowering Talent & Inclusion</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 order-lg-2 order-1">
                            <span className="deepdive-tag">{people.tag}</span>
                            <h2 className="deepdive-title">{people.title}</h2>
                            <p className="deepdive-intro">{people.intro}</p>

                            <div className="deepdive-feature-grid">
                                {people.points.map((pt, idx) => (
                                    <div key={idx} className="deepdive-item-card">
                                        <div className="deepdive-item-icon">
                                            <i className={pt.icon}></i>
                                        </div>
                                        <h4 className="deepdive-item-title">{pt.title}</h4>
                                        <p className="deepdive-item-desc">{pt.desc}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="deepdive-outro">{people.outro}</p>
                        </div>
                    </div>
                </div>

                {/* Section 7: Our Planet (Editorial Split: Content Left, Photo Right) */}
                <div className="deepdive-block" id={planet.id}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
                            <span className="deepdive-tag">{planet.tag}</span>
                            <h2 className="deepdive-title">{planet.title}</h2>
                            <p className="deepdive-intro">{planet.intro}</p>
                            <p className="deepdive-intro mb-4">{planet.text}</p>

                            <div className="deepdive-planet-stack">
                                {planet.highlights.map((hl, idx) => (
                                    <div key={idx} className="deepdive-item-card planet-highlight-card">
                                        <div className="deepdive-item-icon">
                                            <i className={hl.icon}></i>
                                        </div>
                                        <div className="planet-card-content">
                                            <h4 className="deepdive-item-title">{hl.title}</h4>
                                            <p className="deepdive-item-desc">{hl.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="deepdive-photo-card">
                                <img
                                    src={planet.image || "/images/sustainability/pillar-planet.jpg"}
                                    alt={planet.title}
                                    className="deepdive-photo-img"
                                    width={560}
                                    height={420}
                                />
                                <div className="deepdive-photo-badge">
                                    <i className="fa-regular fa-leaf"></i>
                                    <span>Eco-Conscious Operations</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 8: Integrity and Accountability (Editorial Split: Photo Left, Content Right) */}
                <div className="deepdive-block" id={integrity.id}>
                    <div className="row align-items-center g-5">
                        <div className="col-lg-5 order-lg-1 order-2">
                            <div className="deepdive-photo-card">
                                <img
                                    src={integrity.image || "/images/sustainability/pillar-integrity.jpg"}
                                    alt={integrity.title}
                                    className="deepdive-photo-img"
                                    width={560}
                                    height={420}
                                />
                                <div className="deepdive-photo-badge">
                                    <i className="fa-regular fa-shield-check"></i>
                                    <span>Ethical Governance & Trust</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 order-lg-2 order-1">
                            <span className="deepdive-tag">{integrity.tag}</span>
                            <h2 className="deepdive-title">{integrity.title}</h2>
                            <p className="deepdive-intro">{integrity.intro}</p>

                            <div className="row g-3 mb-4">
                                {integrity.principles.map((pr, idx) => (
                                    <div key={idx} className="col-md-6">
                                        <div className="governance-chip">
                                            <span className="gov-icon">
                                                <i className="fa-solid fa-circle-check"></i>
                                            </span>
                                            <span className="gov-text">
                                                {pr}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="deepdive-outro">{integrity.outro}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SustainabilityDeepDives;
