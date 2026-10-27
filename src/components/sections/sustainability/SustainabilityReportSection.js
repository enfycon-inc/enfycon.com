import React from "react";
import Link from "next/link";

const SustainabilityReportSection = ({ data }) => {
    return (
        <section className="sustainability-report-section" id="sustainability-report">
            <div className="container">
                <div className="report-container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-5">
                            <div className="report-cover-wrapper">
                                <div className="report-cover-frame">
                                    <img
                                        src={data.image || "/images/sustainability/report-cover.jpg"}
                                        alt="enfycon Annual Sustainability Report"
                                        className="report-cover-img"
                                        width={500}
                                        height={620}
                                    />
                                    <div className="report-cover-badge">
                                        <i className="fa-regular fa-sparkles"></i>
                                        <span>Annual ESG Publication</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="report-content">
                                <span className="report-tag">{data.tag}</span>
                                <h2 className="report-title">{data.title}</h2>
                                <p className="report-desc">{data.desc}</p>

                                <div className="report-note-box">
                                    <i className="fa-regular fa-file-chart-column"></i>
                                    <span>{data.note}</span>
                                </div>

                                <div>
                                    <Link href={data.ctaLink} className="btn-report-cta">
                                        <span>{data.ctaText}</span>
                                        <i className="fa-regular fa-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SustainabilityReportSection;
