import React from "react";
import { HOME_V2 } from "@/data/v2/contentV2";

const WhyEnfyconSectionV2 = () => {
    const { whyEnfycon } = HOME_V2;

    return (
        <section className="tj-choose-section section-gap bg-white">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-9">
                        <div className="sec-heading style-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>WHY ENFYCON
                            </span>
                            <h2 className="sec-title">
                                {whyEnfycon.headline}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* 4 Pillars */}
                <div className="row row-gap-4">
                    {whyEnfycon.pillars.map((pillar, idx) => (
                        <div key={idx} className="col-lg-3 col-md-6">
                            <div
                                className="h-100 p-4 rounded-3 border"
                                style={{
                                    backgroundColor: "#f8fafc",
                                    borderColor: "#e2e8f0"
                                }}
                            >
                                <span className="text-primary fw-bold d-block mb-2" style={{ fontSize: "14px" }}>
                                    0{idx + 1}
                                </span>
                                <h4 className="fw-bold mb-3" style={{ fontSize: "19px" }}>
                                    {pillar.title}
                                </h4>
                                <p className="text-muted mb-0" style={{ fontSize: "15px", lineHeight: "1.6" }}>
                                    {pillar.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyEnfyconSectionV2;
