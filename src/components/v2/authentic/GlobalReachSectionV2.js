import React from "react";
import { HOME_V2 } from "@/data/v2/contentV2";

const GlobalReachSectionV2 = () => {
    const { globalReach } = HOME_V2;

    return (
        <section className="section-gap bg-light">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-9">
                        <div className="sec-heading style-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>GLOBAL REACH
                            </span>
                            <h2 className="sec-title">
                                {globalReach.headline}
                            </h2>
                        </div>
                        <p className="desc text-muted mt-3" style={{ fontSize: "17px", lineHeight: "1.7" }}>
                            {globalReach.lead}
                        </p>
                    </div>
                </div>

                {/* 3 Regions */}
                <div className="row row-gap-4 mb-5">
                    {globalReach.regions.map((reg, idx) => (
                        <div key={idx} className="col-md-4">
                            <div
                                className="h-100 p-4 rounded-3 bg-white border text-center shadow-sm"
                                style={{ borderColor: "#e2e8f0" }}
                            >
                                <span className="badge bg-primary mb-3 px-3 py-2 text-uppercase" style={{ fontSize: "12px", letterSpacing: "0.08em" }}>
                                    Region
                                </span>
                                <h3 className="fw-bold mb-3" style={{ fontSize: "24px" }}>
                                    {reg.name}
                                </h3>
                                <p className="text-muted mb-0" style={{ fontSize: "15px", lineHeight: "1.6" }}>
                                    {reg.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Strip */}
                <div className="text-center p-3 rounded" style={{ backgroundColor: "rgba(37, 99, 235, 0.08)", border: "1px solid rgba(37, 99, 235, 0.2)" }}>
                    <span className="fw-bold text-primary" style={{ fontSize: "16px", letterSpacing: "0.05em" }}>
                        {globalReach.strip}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default GlobalReachSectionV2;
