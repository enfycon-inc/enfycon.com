"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const CatchPillars = ({ values, image }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".catch-pillar-card",
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out",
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
        <section className="catch-pillars-new dark-theme" ref={sectionRef} style={{ backgroundImage: `url(${image})` }}>
            <div className="overlay-dark"></div>
            <div className="container p-relative">
                <div className="row justify-content-center mb-60">
                    <div className="col-lg-8 text-center">
                        <h2 className="section-title text-white">The <span className="text-primary-blue">C.A.T.C.H.</span> Pillars</h2>
                        <p className="section-desc text-white-50">These five core values define the heartbeat of enfycon's culture and our commitment to the global community.</p>
                    </div>
                </div>
                <div className="row g-4 justify-content-center">
                    {values.map((value, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6">
                            <div className="catch-pillar-card glass-dark">
                                <div className="icon-box-glow">
                                    <i className={value.icon}></i>
                                </div>
                                <h4 className="card-title text-white">{value.title}</h4>
                                <p className="card-desc text-white-50">{value.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CatchPillars;
