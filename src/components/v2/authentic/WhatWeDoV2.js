import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { HOME_V2 } from "@/data/v2/contentV2";

const WhatWeDoV2 = () => {
    const { whatWeDo } = HOME_V2;

    return (
        <section className="tj-about-section-2 section-gap bg-white">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-10">
                        <div className="sec-heading style-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>WHAT WE DO
                            </span>
                            <h2 className="sec-title">
                                {whatWeDo.headline}
                            </h2>
                        </div>
                        <div className="desc mt-3" style={{ maxWidth: "800px", margin: "0 auto" }}>
                            {whatWeDo.leadText.map((p, idx) => (
                                <p key={idx} className="text-muted" style={{ fontSize: "17px", lineHeight: "1.7" }}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 6 Capabilities Cards */}
                <div className="row row-gap-4 mb-5">
                    {whatWeDo.capabilities.map((cap, idx) => (
                        <div key={idx} className="col-lg-4 col-md-6">
                            <div
                                className="h-100 p-4 rounded-3 border"
                                style={{
                                    backgroundColor: "#f8fafc",
                                    borderColor: "#e2e8f0",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                <div
                                    className="d-inline-flex align-items-center justify-content-center rounded-2 mb-3"
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        backgroundColor: "rgba(37, 99, 235, 0.1)",
                                        color: "#2563eb",
                                        fontSize: "20px"
                                    }}
                                >
                                    <i className={cap.icon}></i>
                                </div>
                                <h4 className="fw-bold mb-2" style={{ fontSize: "19px" }}>
                                    {cap.title}
                                </h4>
                                <p className="text-muted mb-0" style={{ fontSize: "15px", lineHeight: "1.6" }}>
                                    {cap.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <ButtonPrimary text={whatWeDo.cta.text} url={"/services"} />
                </div>
            </div>
        </section>
    );
};

export default WhatWeDoV2;
