"use client";

import React from "react";
import Image from "next/image";
import { philosophyData } from "@/data/philosophyData";
import CsrApproach from "@/components/sections/csr/CsrApproach";
import SplitImageQuote from "@/components/shared/sections/SplitImageQuote";

const PhilosophySection = () => {
    return (
        <div className="philosophy-csr-style">
            {/* Our Approach Section */}
            <CsrApproach data={philosophyData.approach} />

            {/* Operating Belief / Split Image Quote */}
            <SplitImageQuote 
                data={{
                    image: "/images/philosophy/belief-bg.jpg", 
                    title: "Architecture without discipline is merely a sketch; Discipline without architecture is chaos.",
                    icon: "fa-light fa-quote-left"
                }} 
            />

            {/* Architectural Mantra Section */}
            <section className="architectural-mantra-section bg-white py-5 border-top border-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <div className="mantra-wrap py-4">
                                <p className="mantra-line mb-2 fw-light" style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>{philosophyData.approach.mantra.line1}</p>
                                <p className="mantra-line mb-2 fw-light" style={{ fontSize: '1.2rem', letterSpacing: '2px' }}>{philosophyData.approach.mantra.line2}</p>
                                <div className="mantra-divider my-4 mx-auto" style={{ width: '40px', height: '1px', background: 'var(--tj-color-theme-primary)', opacity: 0.3 }}></div>
                                <p className="mantra-line mb-2 fw-bold text-primary" style={{ fontSize: '1.1rem', letterSpacing: '3px', textTransform: 'uppercase' }}>{philosophyData.approach.mantra.line3}</p>
                                <p className="mantra-line mb-0 fw-light text-muted" style={{ fontSize: '1.4rem', fontStyle: 'italic', fontFamily: 'var(--tj-ff-heading)' }}>{philosophyData.approach.mantra.line4}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content-Rich Card Grid */}
            <section className="philosophy-cards-section section-gap bg-light">
                <div className="container">
                    <div className="row g-4 justify-content-center">
                        {philosophyData.pillars.items.map((pillar, idx) => (
                            <div key={idx} className="col-lg-4 col-md-6">
                                <div className="philosophy-content-card h-100 p-4 border rounded-3 shadow-sm hover-translate">
                                    <div className="card-top d-flex align-items-center mb-3">
                                        <div className="card-image-mini me-3">
                                            <Image 
                                                src={pillar.image} 
                                                alt={pillar.title} 
                                                width={60} 
                                                height={60} 
                                                className="rounded-circle shadow-sm border"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                        <div className="card-header-text">
                                            <span className="sanskrit-small text-primary fw-bold text-uppercase mb-1 d-block" style={{ fontSize: '0.65rem', letterSpacing: '1.5px' }}>
                                                {pillar.sanskrit}
                                            </span>
                                            <h4 className="card-title mb-0" style={{ fontSize: '1.1rem', fontWeight: '700' }}>{pillar.title}</h4>
                                        </div>
                                    </div>
                                    
                                    <div className="card-body-content p-0">
                                        <p className="card-desc text-muted mb-3 pb-2 border-bottom" style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>{pillar.desc}</p>
                                        <div className="card-thoughts">
                                            {pillar.thoughts.map((thought, tidx) => (
                                                <div key={tidx} className="thought-item mb-2">
                                                    <p className="mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.5' }} 
                                                       dangerouslySetInnerHTML={{ __html: thought.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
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

            {/* Strategic Framework Section - Power Grid */}
            <section className="framework-section section-gap bg-light border-top">
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <div className="sec-heading">
                                <h3 className="sec-title uppercase fw-light" style={{ letterSpacing: '2px' }}>{philosophyData.framework.title}</h3>
                                <p className="desc text-muted">{philosophyData.framework.desc}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="strategic-power-grid">
                        <div className="row g-0">
                            {philosophyData.framework.items.map((item, idx) => (
                                <div key={idx} className="col-lg col-md-4 col-sm-6 border-end border-bottom-md">
                                    <div className="strategic-step-card h-100 transition-all">
                                        <div className="step-image-wrap mb-0 overflow-hidden" style={{ height: '100px' }}>
                                            <Image 
                                                src={item.image} 
                                                alt={item.title} 
                                                width={300} 
                                                height={100} 
                                                className="w-100 h-100 transition-all"
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                        <div className="step-content p-4 pt-3">
                                            <div className="step-number text-primary-light mb-2 opacity-50 fw-bold" style={{ fontSize: '0.65rem', letterSpacing: '2.5px' }}>
                                                {`LOGIC 0${idx + 1}`}
                                            </div>
                                            <div className="step-icon-mini mb-2 text-primary">
                                                <i className={`${item.icon}`} style={{ fontSize: '1.2rem' }}></i>
                                            </div>
                                            <h5 className="step-title mb-1 fw-bold text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>{item.title}</h5>
                                            <p className="step-sub text-muted small mb-2" style={{ fontSize: '0.75rem' }}>{item.sub}</p>
                                            <div className="step-details border-top pt-2 mt-2">
                                                <p className="small mb-0" style={{ lineHeight: '1.5', fontSize: '0.8rem' }}
                                                   dangerouslySetInnerHTML={{ __html: item.details.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PhilosophySection;
