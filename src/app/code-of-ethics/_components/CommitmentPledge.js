"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CommitmentPledge = ({ title, desc, image }) => {
    const pledgeRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                pledgeRef.current,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: pledgeRef.current,
                        start: "top 80%",
                    },
                }
            );
        }, pledgeRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="ethics-pledge-new" ref={pledgeRef} style={{ backgroundImage: `url(${image})` }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-10 text-center">
                        <div className="pledge-card glass-white px-5 py-80">
                            <h2 className="pledge-title mb-30">{title}</h2>
                            <p className="pledge-desc mb-45">{desc}</p>
                            <div className="d-flex flex-wrap justify-content-center gap-4">
                                <div className="contact-item">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-envelope"></i>
                                    </div>
                                    <div className="contact-text">
                                        <span className="label">Official Email</span>
                                        <a href="mailto:office@enfycon.com" className="value">office@enfycon.com</a>
                                    </div>
                                </div>
                                <div className="contact-item">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-phone"></i>
                                    </div>
                                    <div className="contact-text">
                                        <span className="label">Office Number</span>
                                        <a href="tel:+12012017078" className="value">+1 (201) 201-7078</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommitmentPledge;
