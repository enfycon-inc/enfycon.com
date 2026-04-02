"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const EthosPillars = ({ values }) => {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".ethos-card-reveal",
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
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

    const handleMouseMove = (e, index) => {
        const card = cardsRef.current[index];
        if (!card) return;
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;

        gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            duration: 0.4,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = (index) => {
        gsap.to(cardsRef.current[index], {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    };

    const row1 = values.slice(0, 3);
    const row2 = values.slice(3, 5);

    return (
        <section className="ethos-pillars-white-system" ref={sectionRef}>
            <div className="container">
                <div className="row justify-content-center mb-80">
                    <div className="col-lg-8 text-center">
                        <span className="badge-ethics-light">Corporate Ethos</span>
                        <h2 className="section-title-dark">The <span className="text-gradient">E.T.H.O.S.</span> Framework</h2>
                        <p className="section-subtitle-dark">Five core values defining the heart of enfycon's culture and professional excellence.</p>
                    </div>
                </div>

                {/* Top Row: 3 Pillars */}
                <div className="row g-4 justify-content-center mb-4">
                    {row1.map((val, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6 ethos-card-reveal">
                            <div 
                                className="ethos-card glass-white" 
                                ref={el => cardsRef.current[idx] = el}
                                onMouseMove={(e) => handleMouseMove(e, idx)}
                                onMouseLeave={() => handleMouseLeave(idx)}
                            >
                                <div className="card-icon-box">
                                    <i className={val.icon}></i>
                                </div>
                                <div className="card-letter-bg">{val.letter}</div>
                                <h4 className="card-title">{val.title}</h4>
                                <p className="card-desc">{val.desc}</p>
                                <div className="card-glow-soft"></div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Row: 2 Pillars (Centered) */}
                <div className="row g-4 justify-content-center">
                    {row2.map((val, idx) => (
                        <div key={idx + 3} className="col-lg-4 col-md-6 ethos-card-reveal">
                            <div 
                                className="ethos-card glass-white" 
                                ref={el => cardsRef.current[idx + 3] = el}
                                onMouseMove={(e) => handleMouseMove(e, idx + 3)}
                                onMouseLeave={() => handleMouseLeave(idx + 3)}
                            >
                                <div className="card-icon-box">
                                    <i className={val.icon}></i>
                                </div>
                                <div className="card-letter-bg">{val.letter}</div>
                                <h4 className="card-title">{val.title}</h4>
                                <p className="card-desc">{val.desc}</p>
                                <div className="card-glow-soft"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EthosPillars;
