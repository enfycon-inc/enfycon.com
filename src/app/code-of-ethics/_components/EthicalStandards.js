"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const EthicalStandards = ({ sections }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".ethics-std-card",
                { opacity: 0, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="ethics-standards-new" ref={sectionRef}>
            <div className="container">
                <div className="row align-items-center mb-80">
                    <div className="col-lg-6">
                        <div className="tj-sec-heading h-style">
                            <h2 className="title section-title text-gradient-eth">Ethical Standards</h2>
                            <p className="desc section-desc">Comprehensive guidelines governing our conduct, assets, and global interactions.</p>
                        </div>
                    </div>
                </div>
                <div className="row g-5">
                    {sections.map((section, idx) => (
                        <div key={idx} className="col-lg-6">
                            <div className="ethics-std-card-horizontal">
                                <div className="card-flex-container">
                                    {section.image && (
                                        <div className="card-sidebar-img">
                                            <img src={section.image} alt={section.title} />
                                        </div>
                                    )}
                                    <div className="card-main-content">
                                        <h4 className="std-title">{section.title}</h4>
                                        <p className="std-desc">{section.desc}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EthicalStandards;
