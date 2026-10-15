import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { HOME_V2 } from "@/data/v2/contentV2";

const ResourceAugmentationSectionV2 = () => {
    const { resourceAugmentation } = HOME_V2;

    return (
        <section className="tj-service-section service-4 section-gap bg-light">
            <div className="container">
                {/* Header */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-10">
                        <div className="sec-heading style-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>RESOURCE AUGMENTATION
                            </span>
                            <h2 className="sec-title">
                                {resourceAugmentation.headline}
                            </h2>
                        </div>
                        <div className="desc mt-3" style={{ maxWidth: "800px", margin: "0 auto" }}>
                            {resourceAugmentation.leadText.map((p, idx) => (
                                <p key={idx} className="text-muted" style={{ fontSize: "17px", lineHeight: "1.7" }}>
                                    {p}
                                </p>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 8 Sector Cards */}
                <div className="row row-gap-4 mb-5">
                    {resourceAugmentation.sectors.map((sector, idx) => (
                        <div key={idx} className="col-lg-3 col-md-6">
                            <Link href={`/resource-augmentation-2/${sector.slug}`} className="text-decoration-none">
                                <div
                                    className="h-100 p-4 rounded-3 bg-white border"
                                    style={{
                                        borderColor: "#e2e8f0",
                                        transition: "all 0.3s ease",
                                    }}
                                >
                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-2 mb-3"
                                        style={{
                                            width: "44px",
                                            height: "44px",
                                            backgroundColor: "rgba(37, 99, 235, 0.1)",
                                            color: "#2563eb",
                                            fontSize: "18px"
                                        }}
                                    >
                                        <i className={sector.icon}></i>
                                    </div>
                                    <h4 className="fw-bold mb-2 text-dark" style={{ fontSize: "17px" }}>
                                        {sector.title}
                                    </h4>
                                    <p className="text-muted mb-0" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                                        {sector.desc}
                                    </p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <ButtonPrimary text={resourceAugmentation.cta.text} url={"/resource-augmentation-2"} />
                </div>
            </div>
        </section>
    );
};

export default ResourceAugmentationSectionV2;
