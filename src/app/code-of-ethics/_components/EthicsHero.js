"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import PrintButton from "../PrintButton";

const EthicsHero = ({ title, subtitle, desc, image }) => {
    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1.2, ease: "power4.out", delay: 0.2 }
            );
            gsap.fromTo(
                imageRef.current,
                { opacity: 0, scale: 0.9, x: 50 },
                { opacity: 1, scale: 1, x: 0, duration: 1.5, ease: "power3.out", delay: 0.5 }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="ethics-hero-new" ref={heroRef}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6" ref={contentRef}>
                        <div className="hero-content">
                            <span className="badge-ethics">{subtitle}</span>
                            <h1 className="hero-title">{title}</h1>
                            <p className="hero-desc">{desc}</p>
                            <div className="hero-actions">
                                <PrintButton pdfUrl="/data/code-of-ethics.pdf" />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6" ref={imageRef}>
                        <div className="hero-image-wrapper">
                            <img src={image} alt="Ethics Hero" className="img-fluid" />
                            <div className="image-glow"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EthicsHero;
