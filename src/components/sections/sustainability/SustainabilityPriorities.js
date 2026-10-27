import React from "react";

const BRAND_PRIMARY = "#2563eb";
const CARD_BG_TINT = "#ffffff";
const CARD_BORDER_COLOR = "#e2e8f0";
const DESC_TEXT_COLOR = "#54576b";

const getIconClass = (rawIcon) => {
    if (!rawIcon) return "fa-solid fa-circle-check";
    return rawIcon
        .replace("fa-regular", "fa-solid")
        .replace("fa-chart-line-up", "fa-chart-line")
        .replace("fa-arrows-spin", "fa-arrows-rotate");
};

const SustainabilityPriorities = ({ data }) => {
    return (
        <section
            className="sustainability-priorities-section py-5 position-relative"
            id="sustainability-priorities"
            style={{
                backgroundColor: "#f8fafc",
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0"
            }}
        >
            <div className="container py-4">
                {/* Left-Aligned Section Header & Subheading Matching Reference Design */}
                <div className="sec-heading text-start mb-4" style={{ marginBottom: "36px" }}>
                    {data.tag && (
                        <span
                            className="d-inline-block text-uppercase fw-bold mb-2"
                            style={{
                                fontSize: "12.5px",
                                letterSpacing: "1.2px",
                                color: BRAND_PRIMARY
                            }}
                        >
                            {data.tag}
                        </span>
                    )}
                    <h2
                        className="sec-title"
                        style={{
                            fontSize: "clamp(28px, 3.2vw, 42px)",
                            fontWeight: "700",
                            lineHeight: "1.2",
                            color: "#1e293b",
                            letterSpacing: "-0.02em",
                            marginBottom: "12px",
                            textAlign: "left"
                        }}
                    >
                        {data.title}
                    </h2>
                    <p
                        className="text-muted mb-0"
                        style={{
                            fontSize: "17px",
                            lineHeight: "1.6",
                            fontWeight: "400",
                            color: "#64748b",
                            maxWidth: "750px",
                            textAlign: "left",
                            margin: "0"
                        }}
                    >
                        {data.intro}
                    </p>
                </div>

                {/* 2-Column Grid Matching Screenshot 2 (KeyBenefitsExperimental) */}
                <div className="row g-4">
                    {data.items.map((item, idx) => {
                        const iconClass = getIconClass(item.icon);

                        return (
                            <div key={idx} className="col-lg-6 col-md-12">
                                <div
                                    className="h-100 p-4 rounded-3 feature-benefit-box position-relative overflow-hidden"
                                    style={{
                                        backgroundColor: CARD_BG_TINT,
                                        borderRadius: "14px",
                                        border: `1px solid ${CARD_BORDER_COLOR}`,
                                        boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                                        transition: "transform 250ms ease, box-shadow 250ms ease, border-color 250ms ease"
                                    }}
                                >
                                    {/* Ultra-Subtle Watermark Background Icon */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            right: "15px",
                                            bottom: "15px",
                                            fontSize: "85px",
                                            color: BRAND_PRIMARY,
                                            opacity: 0.04,
                                            pointerEvents: "none",
                                            zIndex: 0,
                                            lineHeight: 1
                                        }}
                                        aria-hidden="true"
                                    >
                                        <i className={iconClass}></i>
                                    </div>

                                    {/* Horizontal Row Layout: Left Circular Badge + Right Stacked Text */}
                                    <div
                                        className="d-flex align-items-start gap-4 position-relative"
                                        style={{ zIndex: 1, paddingRight: "40px" }}
                                    >
                                        {/* Left: Soft Tinted Circular Badge with Subtle Border & Shadow */}
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{
                                                width: "44px",
                                                height: "44px",
                                                backgroundColor: "#eff6ff",
                                                color: BRAND_PRIMARY,
                                                boxShadow: "0 2px 8px rgba(37, 99, 235, 0.08)",
                                                border: "1px solid #dbeafe",
                                                fontSize: "19px"
                                            }}
                                        >
                                            <i className={iconClass} aria-hidden="true"></i>
                                        </div>

                                        {/* Right: Stacked Title + SDG Pill + Description Text */}
                                        <div className="d-flex flex-column flex-grow-1">
                                            <div className="d-flex align-items-center justify-content-between gap-2 mb-1 flex-wrap">
                                                <h3
                                                    className="h5 fw-bold mb-0 text-dark"
                                                    style={{ fontSize: "18.5px", lineHeight: "1.3", letterSpacing: "-0.01em" }}
                                                >
                                                    {item.title}
                                                </h3>
                                                {item.sdgNumber && (
                                                    <span
                                                        className="badge rounded-pill flex-shrink-0"
                                                        style={{
                                                            backgroundColor: "#ffffff",
                                                            color: BRAND_PRIMARY,
                                                            border: "1px solid #cbd5e1",
                                                            fontSize: "11px",
                                                            fontWeight: "700",
                                                            padding: "3px 9px",
                                                            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)"
                                                        }}
                                                    >
                                                        SDG {item.sdgNumber}
                                                    </span>
                                                )}
                                            </div>

                                            <div style={{ marginTop: "4px" }}>
                                                <p
                                                    className="mb-0"
                                                    style={{
                                                        color: DESC_TEXT_COLOR,
                                                        fontSize: "15px",
                                                        lineHeight: "1.55",
                                                        fontWeight: "450"
                                                    }}
                                                >
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default SustainabilityPriorities;
