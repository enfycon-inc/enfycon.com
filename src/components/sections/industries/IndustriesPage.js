"use client";
import React, { useState } from "react";
import Image from "next/image";
import { INDUSTRIES_V2 } from "@/data/v2/contentV2";

const CATEGORIES = [
    { id: "all", label: "All Industries" },
    { id: "enterprise", label: "Finance & Enterprise", matches: ["BFSI", "HCM", "Legal", "Government"] },
    { id: "industrial", label: "Manufacturing & Tech", matches: ["Manufacturing", "Automotive", "Electronics", "Textile & Apparel"] },
    { id: "infrastructure", label: "Supply Chain & Utilities", matches: ["Logistics & Supply Chain", "Healthcare", "FMCG", "Energy & Utilities"] }
];

const IndustriesPage = () => {
    const { header, industries } = INDUSTRIES_V2;
    const [selectedCategory, setSelectedCategory] = useState("all");

    const handleScrollToContact = (e) => {
        e.preventDefault();
        const contactEl = document.getElementById("contact-section");
        if (contactEl) {
            contactEl.scrollIntoView({ behavior: "smooth" });
        } else {
            window.location.href = "/contact-us";
        }
    };

    const filteredIndustries = industries.filter((ind) => {
        if (selectedCategory === "all") return true;
        const currentCat = CATEGORIES.find((c) => c.id === selectedCategory);
        return currentCat ? currentCat.matches.includes(ind.title) : true;
    });

    return (
        <div className="tj-industries-section" style={{ padding: "60px 0 70px", backgroundColor: "#f8fafc" }}>
            <div className="container">
                {/* Header */}
                <div className="row mb-4">
                    <div className="col-12 text-center">
                        <div className="sec-heading">
                            <span
                                className="sub-title"
                                style={{
                                    color: "#2563eb",
                                    fontSize: "14px",
                                    fontWeight: 800,
                                    textTransform: "uppercase",
                                    letterSpacing: "1.2px",
                                    display: "inline-block",
                                    marginBottom: "8px"
                                }}
                            >
                                <i className="tji-box me-1"></i>INDUSTRIES WE SERVE
                            </span>
                            <h2
                                className="sec-title wow fadeInUp"
                                data-wow-delay=".2s"
                                style={{ color: "#0f172a", fontSize: "34px", fontWeight: "700", marginBottom: "12px" }}
                            >
                                {header.headline}
                            </h2>
                            <div className="sec-desc" style={{ maxWidth: "760px", margin: "0 auto" }}>
                                {header.lead.map((p, idx) => (
                                    <p key={idx} style={{ fontSize: "15px", lineHeight: "1.6", color: "#64748b", marginBottom: "4px" }}>
                                        {p}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Interactive Filter Pills */}
                        <div className="d-flex flex-wrap justify-content-center gap-2 mt-4 mb-2">
                            {CATEGORIES.map((cat) => {
                                const isActive = selectedCategory === cat.id;
                                const count = cat.id === "all" ? industries.length : cat.matches.length;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat.id)}
                                        className="btn btn-sm"
                                        style={{
                                            borderRadius: "24px",
                                            padding: "6px 18px",
                                            fontSize: "13px",
                                            fontWeight: "600",
                                            transition: "all 0.2s ease",
                                            backgroundColor: isActive ? "#2563eb" : "#ffffff",
                                            color: isActive ? "#ffffff" : "#475569",
                                            border: isActive ? "1px solid #2563eb" : "1px solid #e2e8f0",
                                            boxShadow: isActive ? "0 4px 12px rgba(37,99,235,0.2)" : "0 1px 3px rgba(0,0,0,0.04)"
                                        }}
                                    >
                                        {cat.label} <span style={{ opacity: 0.7, fontSize: "12px" }}>({count})</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Compact 4-Column Responsive Grid */}
                <div className="row g-3 justify-content-center">
                    {filteredIndustries.map((ind, idx) => (
                        <div key={idx} className="col-xl-3 col-lg-4 col-md-6 d-flex align-items-stretch">
                            <div
                                className="industry-card w-100 d-flex flex-column"
                                style={{
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    backgroundColor: "#ffffff",
                                    border: "1px solid #e2e8f0",
                                    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.04)",
                                    transition: "transform 0.25s ease, box-shadow 0.25s ease"
                                }}
                            >
                                {/* Compact 170px Image */}
                                <div
                                    className="industry-image-wrapper"
                                    style={{
                                        height: "170px",
                                        width: "100%",
                                        overflow: "hidden",
                                        position: "relative"
                                    }}
                                >
                                    <a
                                        href="#contact-section"
                                        onClick={handleScrollToContact}
                                        aria-label={ind.title}
                                        style={{ display: "block", width: "100%", height: "100%" }}
                                    >
                                        <Image
                                            src={ind.image || "/images/industries/default.png"}
                                            alt={ind.title}
                                            width={360}
                                            height={170}
                                            quality={80}
                                            className="industry-image"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                display: "block"
                                            }}
                                            priority={idx < 4}
                                        />
                                    </a>
                                </div>

                                {/* Compact Content Area */}
                                <div
                                    className="industry-content d-flex flex-column flex-grow-1"
                                    style={{ padding: "18px" }}
                                >
                                    {/* Calibrated Title */}
                                    <h3
                                        className="industry-title"
                                        style={{
                                            minHeight: "46px",
                                            display: "flex",
                                            alignItems: "flex-start",
                                            fontSize: "18px",
                                            fontWeight: "700",
                                            lineHeight: "1.3",
                                            marginBottom: "8px"
                                        }}
                                    >
                                        <a
                                            href="#contact-section"
                                            onClick={handleScrollToContact}
                                            style={{ color: "#0f172a", textDecoration: "none" }}
                                        >
                                            {ind.title}
                                        </a>
                                    </h3>

                                    {/* Calibrated Description */}
                                    <p
                                        className="industry-desc flex-grow-1"
                                        style={{
                                            minHeight: "42px",
                                            color: "#64748b",
                                            fontSize: "13.5px",
                                            lineHeight: "1.5",
                                            marginBottom: "14px"
                                        }}
                                    >
                                        {ind.desc}
                                    </p>

                                    {/* Locked Bottom Link */}
                                    <a
                                        href="#contact-section"
                                        onClick={handleScrollToContact}
                                        className="industry-link mt-auto pt-2"
                                        style={{
                                            color: "#2563eb",
                                            fontWeight: "600",
                                            fontSize: "13.5px",
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "6px",
                                            textDecoration: "none"
                                        }}
                                    >
                                        Explore Solutions
                                        <i className="tji-arrow-right" style={{ fontSize: "12px" }}></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IndustriesPage;
