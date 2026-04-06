import React from "react";
import Image from "next/image";

const NoticeSafety = () => {
    return (
        <>
            {/* Section 1: Our Commitment */}
            <section className="notice-section commitment-section py-120">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="section-style-2 text-center">
                                <div className="badge-pill mb-30">
                                    <i className="fa-solid fa-medal"></i> Our Values
                                </div>
                                <h2 className="mb-40 fs-52">Our Promise: Building Futures on a <br/><span className="text-grad-notice">Foundation of Integrity</span></h2>
                                <p className="large-text">
                                    We uphold a hiring philosophy rooted in transparency, fairness, and equal opportunity, where every candidate is evaluated objectively based on their abilities, experience, and dedication.<br/><br/>
                                    At enfycon, we foster a respectful and inclusive environment where every individual is given a genuine chance to contribute, grow, and build a meaningful career.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Recognizing Scams */}
            <section className="notice-section scam-alert-section py-120 bg-soft-theme relative">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6">
                            <div className="scam-visual-premium text-center">
                                <div className="glow-mesh"></div>
                                <div className="image-wrapper shadow-2xl border-radius-32 overflow-hidden border-white-10">
                                    <Image 
                                        src="/images/notice/security-human.png" 
                                        alt="Security Verification" 
                                        width={800} 
                                        height={600}
                                        style={{ width: "100%", height: "auto", display: "block" }}
                                    />
                                </div>
                                <div className="floating-badge top-right animate-float">
                                    <i className="fa-solid fa-shield-halved me-2"></i> Integrity First
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="scam-content-premium ps-lg-5">
                                <h2 className="mb-30 fs-48">Recognizing <br/>Recruitment Scams</h2>
                                <p className="mb-40 fs-20">
                                    Job seekers should remain vigilant against fraudulent activities that misuse company names. 
                                    Stay alert to these common signs that a message is not from enfycon:
                                </p>
                                <div className="warning-pill-grid">
                                    <div className="warning-pill">
                                        <i className="fa-solid fa-wallet"></i>
                                        <span>Payment or Processing Fees</span>
                                    </div>
                                    <div className="warning-pill">
                                        <i className="fa-solid fa-user-ninja"></i>
                                        <span>Offers Without Formal Interviews</span>
                                    </div>
                                    <div className="warning-pill">
                                        <i className="fa-solid fa-bolt"></i>
                                        <span>High Pressure Hiring Tactics</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default NoticeSafety;
