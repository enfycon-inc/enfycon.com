"use client";

import React from "react";

const DEFAULT_ICONS = [
    "fa-solid fa-users-gear",
    "fa-solid fa-gauge-high",
    "fa-solid fa-handshake-angle",
    "fa-solid fa-shield-halved",
    "fa-solid fa-sliders",
    "fa-solid fa-shield-cat"
];

// Primary Brand Color: #2563eb (Royal Enterprise Blue)
const BRAND_PRIMARY = "#2563eb";

// Sophisticated Cool Blue-Gray Neutral Tint (Single Consistent Value for All 6 Cards)
const CARD_BG_TINT = "#f0f4f8";
const CARD_BORDER_COLOR = "#dbe2e8"; // Crisp enterprise neutral border

// Neutral Dark Gray Description Text Color (Non-Accent, Neutral Finish)
const DESC_TEXT_COLOR = "#54576b";

const getIconClass = (rawIcon, idx) => {
    if (!rawIcon || typeof rawIcon !== "string") return DEFAULT_ICONS[idx % DEFAULT_ICONS.length];
    let icon = rawIcon
        .replace("fa-regular", "fa-solid")
        .replace("fa-gauge-max", "fa-gauge-high")
        .replace("fa-shield-check", "fa-shield-halved")
        .replace("fa-shield-exclamation", "fa-shield-cat");
    return icon;
};

const KeyBenefitsExperimental = ({
    title = "Key Benefits",
    subtitle = "Strategic value and engineering impact delivered across every phase of execution.",
    items
}) => {
    // Render ALL Key Benefits points from the service data
    const displayItems = items || [];

    return (
        <section
            className="key-benefits-experimental-section py-5 position-relative"
            style={{
                backgroundColor: "#ffffff", // Clean white section backdrop
                borderTop: "1px solid #e2e8f0",
                borderBottom: "1px solid #e2e8f0"
            }}
        >
            {/* Global Container Alignment Matching Major Website Sections */}
            <div className="container py-4">
                {/* Left-Aligned Section Header & Subheading Matching Card Grid Container */}
                <div className="sec-heading text-start mb-4" style={{ marginBottom: "36px" }}>
                    <h2
                        className="sec-title"
                        style={{
                            fontSize: "44px",
                            fontWeight: "400",
                            lineHeight: "1.2",
                            color: "#1e293b",
                            letterSpacing: "-0.02em",
                            marginBottom: "12px",
                            textAlign: "left"
                        }}
                    >
                        {title}
                    </h2>
                    {/* Left-Aligned Subheading Line */}
                    <p
                        className="text-muted mb-0"
                        style={{
                            fontSize: "17.5px",
                            lineHeight: "1.6",
                            fontWeight: "400",
                            color: "#64748b",
                            maxWidth: "650px",
                            textAlign: "left",
                            margin: "0"
                        }}
                    >
                        {subtitle}
                    </p>
                </div>

                {/* 2-Column Grid Rendering #f0f4f8 Cards on White Section Backdrop */}
                <div className="row g-4">
                    {displayItems.map((benefit, idx) => {
                        const iconClass = getIconClass(benefit.icon, idx);

                        return (
                            <div key={idx} className="col-lg-6 col-md-12">
                                <div
                                    className="h-100 p-4 rounded-3 feature-benefit-box position-relative overflow-hidden"
                                    style={{
                                        backgroundColor: CARD_BG_TINT,                 // Sophisticated cool blue-gray neutral tint (#f0f4f8)
                                        borderRadius: "14px",                        // 14px border radius across all boxes
                                        border: `1px solid ${CARD_BORDER_COLOR}`,    // Crisp enterprise neutral border (#dbe2e8)
                                        boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)",  // Soft subtle box-shadow
                                        transition: "transform 250ms ease, box-shadow 250ms ease, border-color 250ms ease"
                                    }}
                                >
                                    {/* Ultra-Subtle Watermark Background Icon (0.04 Opacity, Unclipped with Padding) */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            right: "15px",
                                            bottom: "15px",
                                            fontSize: "85px",
                                            color: BRAND_PRIMARY,
                                            opacity: 0.04,                           // ~4% opacity watermark
                                            pointerEvents: "none",
                                            zIndex: 0,
                                            lineHeight: 1
                                        }}
                                        aria-hidden="true"
                                    >
                                        <i className={iconClass}></i>
                                    </div>

                                    {/* Horizontal Row Layout: Left Plain White Circle Badge + Right Stacked Text */}
                                    <div
                                        className="d-flex align-items-start gap-4 position-relative"
                                        style={{ zIndex: 1, paddingRight: "50px" }}
                                    >
                                        {/* Left: Plain White Circular Badge with Subtle Border & Shadow */}
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{
                                                width: "44px",
                                                height: "44px",
                                                backgroundColor: "#ffffff",                     // Pure plain white circle badge
                                                color: BRAND_PRIMARY,                           // Single brand color (#2563eb)
                                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",    // Soft shadow lifting circle off card
                                                border: "1px solid #cbd5e1",                    // Crisp subtle border
                                                fontSize: "19px"
                                            }}
                                        >
                                            <i className={iconClass} aria-hidden="true"></i>
                                        </div>

                                        {/* Right: Stacked Title + Constrained Description Text Width */}
                                        <div className="d-flex flex-column flex-grow-1">
                                            <h3
                                                className="h5 fw-bold mb-0 text-dark"
                                                style={{ fontSize: "21.5px", lineHeight: "1.35", letterSpacing: "-0.01em" }}
                                            >
                                                {benefit.title}
                                            </h3>

                                            {/* Description Text (Constrained Max-Width ~600px for Comfortable Reading Length) */}
                                            <div className="pt-2" style={{ marginTop: "8px", maxWidth: "600px" }}>
                                                {benefit.items?.map((item, itemIdx) => (
                                                    <p
                                                        key={itemIdx}
                                                        className="mb-0"
                                                        style={{ color: DESC_TEXT_COLOR, fontSize: "17px", lineHeight: "1.7", fontWeight: "450" }}
                                                    >
                                                        {item}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Enterprise Micro-Interaction Hover Effect */}
            <style jsx>{`
                .feature-benefit-box:hover {
                    transform: translateY(-2px) !important;
                    border-color: #cbd5e1 !important;
                    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08) !important;
                }
            `}</style>
        </section>
    );
};

export default KeyBenefitsExperimental;
