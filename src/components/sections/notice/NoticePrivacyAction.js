import React, { useState } from "react";
import Image from "next/image";

const NoticePrivacyAction = () => {
    const [activeCard, setActiveCard] = useState(0);

    const handleCardClick = (index) => {
        setActiveCard(index === activeCard ? -1 : index);
    };
    return (
        <>
            {/* Section 4: Privacy & Protection */}
            <section className="notice-section privacy-section py-120 bg-dark-notice text-white relative overflow-hidden">
                <div className="background-glow"></div>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="privacy-premium-content relative z-2">
                                <h2 className="text-white mb-40 fs-48">Protection of Your <br/><span className="text-grad-notice">Personal Information</span></h2>
                                <p className="large-text text-white mb-50">
                                    Your privacy is our priority. enfycon will never request confidential information such as bank details, 
                                    identity documents, or passwords during the recruitment stages.
                                </p>
                                <div className="onboarding-guide p-60 border-radius-32 backdrop-blur shadow-2xl white-10">
                                    <div className="d-flex align-items-center mb-20">
                                        <div className="icon-box-3d m-0 me-3 bg-white-10 text-white" style={{ width: "60px", height: "60px", fontSize: "1.5rem" }}>
                                            <i className="fa-solid fa-lock"></i>
                                        </div>
                                        <h5 className="text-white m-0 fs-19">Official Data Handling</h5>
                                    </div>
                                    <div className="ps-lg-5 ps-3 ms-2">
                                        <p className="mb-0 fs-17 opacity-9">Sensitive data is only requested during the formal onboarding process via verified, secure portals.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="privacy-visual ps-lg-5">
                                <div className="image-wrapper shadow-2xl border-radius-32 overflow-hidden border-white-10">
                                    <Image 
                                        src="/images/notice/trust-professional.png" 
                                        alt="Professional Trust" 
                                        width={800} 
                                        height={600}
                                        style={{ width: "100%", height: "auto", display: "block" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Step-By-Step Guidance */}
            <section id="action-plan" className="notice-section action-section py-120">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="section-title text-center mb-80">
                                <span className="sub-title-notice mb-20 d-inline-block">Candidate Safety Guide</span>
                                <h2 className="mb-25">What You Should Do</h2>
                                <p className="fs-20">If you suspect you have been approached by a non-authorized representative, follow this protocol.</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6">
                            <div className="action-plan-visual pe-lg-5">
                                <div className="image-wrapper shadow-2xl border-radius-32 overflow-hidden">
                                    <Image 
                                        src="/images/notice/action-plan-human.png" 
                                        alt="Action Plan Guidance" 
                                        width={800} 
                                        height={600}
                                        style={{ width: "100%", height: "auto", display: "block" }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="step-track-wrapper">
                                <div className="step-track-line"></div>
                                
                                <div 
                                    className={`step-item-premium ${activeCard === 0 ? "active-notice-card" : ""}`}
                                    onClick={() => handleCardClick(0)}
                                >
                                    <div className="step-badge">01</div>
                                    <div className="step-content-premium">
                                        <h4>Verify Official Domain</h4>
                                        <p>Always check that recruitment emails are sent **solely from the @enfycon.com domain**. Avoid sharing data via any other address.</p>
                                    </div>
                                </div>

                                <div 
                                    className={`step-item-premium ${activeCard === 1 ? "active-notice-card" : ""}`}
                                    onClick={() => handleCardClick(1)}
                                >
                                    <div className="step-badge">02</div>
                                    <div className="step-content-premium">
                                        <h4>Cross-Reference Careers</h4>
                                        <p>All legitimate opportunities at enfycon are listed on our official careers pages or corporate LinkedIn profiles.</p>
                                    </div>
                                </div>

                                <div 
                                    className={`step-item-premium ${activeCard === 2 ? "active-notice-card" : ""}`}
                                    onClick={() => handleCardClick(2)}
                                >
                                    <div className="step-badge">03</div>
                                    <div className="step-content-premium">
                                        <h4>Report & Secure</h4>
                                        <p>
                                            Report suspicious activities directly to **info@enfycon.com**. 
                                            Approach law enforcement if you suspect recruitment fraud.
                                        </p>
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

export default NoticePrivacyAction;
