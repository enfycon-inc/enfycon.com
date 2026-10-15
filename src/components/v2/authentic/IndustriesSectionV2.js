import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { HOME_V2 } from "@/data/v2/contentV2";

const IndustriesSectionV2 = () => {
    const { industries } = HOME_V2;

    return (
        <section className="h6-project h6-project--light section-gap bg-white">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-10">
                        <div className="sec-heading style-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>INDUSTRIES
                            </span>
                            <h2 className="sec-title">
                                {industries.headline}
                            </h2>
                        </div>
                        <div className="desc mt-3" style={{ maxWidth: "800px", margin: "0 auto" }}>
                            {industries.leadText.map((p, idx) => (
                                <p key={idx} className="text-muted" style={{ fontSize: "17px", lineHeight: "1.7" }}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 12 Industry Badges / Cards */}
                <div className="row row-gap-3 justify-content-center mb-5">
                    {industries.items.map((item, idx) => (
                        <div key={idx} className="col-lg-3 col-md-4 col-6 d-flex">
                            <Link href="/industries" className="text-decoration-none w-100 d-flex">
                                <div
                                    className="p-3 text-center rounded border w-100 d-flex align-items-center justify-content-center"
                                    style={{
                                        minHeight: "68px",
                                        backgroundColor: "#f8fafc",
                                        borderColor: "#e2e8f0",
                                        transition: "all 0.2s ease"
                                    }}
                                >
                                    <span className="fw-bold text-dark" style={{ fontSize: "15px" }}>
                                        {item}
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <ButtonPrimary text={industries.cta.text} url={"/industries"} />
                </div>
            </div>
        </section>
    );
};

export default IndustriesSectionV2;
