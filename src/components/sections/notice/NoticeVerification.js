import React from "react";

const NoticeVerification = ({ handleScrollToAction }) => {
    return (
        <section className="notice-section channels-section py-120">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="section-title text-center mb-100">
                            <span className="sub-title-notice mb-20 d-inline-block">Verification Protocols</span>
                            <h2 className="mb-25 fs-48">Authorized Communication Channels</h2>
                            <p className="fs-20">We utilize strictly authorized platforms to ensure a secure professional journey.</p>
                        </div>
                    </div>
                </div>
                <div className="row g-5">
                    <div className="col-md-6">
                        <div 
                            onClick={handleScrollToAction} 
                            className="glass-card-notice"
                            style={{ cursor: "pointer" }}
                        >
                            <div className="icon-box-3d">
                                <i className="fa-solid fa-at"></i>
                            </div>
                            <h4>Authorized Emails Only</h4>
                            <p className="fs-18">All recruitment communications originate **strictly from the @enfycon.com domain**. If you receive an email from a different domain, it is likely not authentic.</p>
                            <div className="mt-40 color-primary fw-bold">
                                Verify Official Senders <i className="fa-solid fa-arrow-right-long ms-2"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div 
                            onClick={handleScrollToAction} 
                            className="glass-card-notice"
                            style={{ cursor: "pointer" }}
                        >
                            <div className="icon-box-3d">
                                <i className="fa-solid fa-message-slash"></i>
                            </div>
                            <h4>No Informal Messaging</h4>
                            <p className="fs-18">enfycon does not use Telegram, WhatsApp, or Signal for official hiring decisions or offer confirmations. All valid offers follow formal procedures.</p>
                            <div className="mt-40 color-primary fw-bold">
                                Official Sourcing Only <i className="fa-solid fa-arrow-right-long ms-2"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NoticeVerification;
