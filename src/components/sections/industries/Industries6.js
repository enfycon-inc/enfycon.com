"use client";

import Link from "next/link";
import { industriesData } from "@/data/industriesData";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";

const industryConfig = {
    banking: {
        color: "#0EA5E9",
        gradient: "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
        icon: "fa-solid fa-building-columns",
        accent: "#BAE6FD",
    },
    finance: {
        color: "#10B981",
        gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
        icon: "fa-solid fa-chart-line",
        accent: "#A7F3D0",
    },
    healthcare: {
        color: "#8B5CF6",
        gradient: "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
        icon: "fa-solid fa-heart-pulse",
        accent: "#DDD6FE",
    },
    government: {
        color: "#64748B",
        gradient: "linear-gradient(135deg, #64748B 0%, #475569 100%)",
        icon: "fa-solid fa-landmark",
        accent: "#CBD5E1",
    },
    "human-resource": {
        color: "#EC4899",
        gradient: "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
        icon: "fa-solid fa-users",
        accent: "#FBCFE8",
    },
    legal: {
        color: "#1E40AF",
        gradient: "linear-gradient(135deg, #1E40AF 0%, #1E3A8A 100%)",
        icon: "fa-solid fa-scale-balanced",
        accent: "#BFDBFE",
    },
    "supply-chain-logistics": {
        color: "#F59E0B",
        gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
        icon: "fa-solid fa-truck-fast",
        accent: "#FDE68A",
    },
    manufacturing: {
        color: "#F97316",
        gradient: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
        icon: "fa-solid fa-industry",
        accent: "#FED7AA",
    },
    tourism: {
        color: "#6366F1",
        gradient: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
        icon: "fa-solid fa-plane-departure",
        accent: "#C7D2FE",
    },
};

const Industries6 = () => {
    // Get first 9 industries
    const allIndustries = industriesData.slice(0, 9).map((industry) => ({
        ...industry,
        config: industryConfig[industry.id] || {
            color: "#64748B",
            gradient: "linear-gradient(135deg, #64748B 0%, #475569 100%)",
            icon: "fa-solid fa-briefcase",
            accent: "#CBD5E1",
        },
    }));

    // Split into 3 rows of 3
    const rows = [
        allIndustries.slice(0, 3),
        allIndustries.slice(3, 6),
        allIndustries.slice(6, 9),
    ];

    return (
        <section className="ind-grid-section section-gap">
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-between align-items-end mb-5">
                    <div className="col-lg-7">
                        <div className="sec-heading style-2">
                            <span className="sub-title">
                                <i className="tji-box"></i>Industries
                            </span>
                            <h2 className="sec-title">Industries We Serve</h2>
                        </div>
                        <p className="ind-grid-section__desc">
                            Business isn't one size fits all. Every industry requires a custom
                            solution built around its unique challenges and opportunities.
                        </p>
                    </div>
                    <div className="col-lg-auto">
                        <ButtonPrimary text={"All Industries"} url={"/industries"} />
                    </div>
                </div>

                {/* 3×3 Grid */}
                <div className="ind-grid">
                    {rows.map((row, rowIdx) => (
                        <div key={rowIdx} className="ind-grid__row">
                            {row.map((industry, idx) => (
                                <Link
                                    key={industry.id}
                                    href={`/industries/${industry.id}`}
                                    className="ind-grid__card"
                                    style={{
                                        "--card-gradient": industry.config.gradient,
                                        "--card-color": industry.config.color,
                                        "--card-accent": industry.config.accent,
                                    }}
                                >
                                    {/* Icon bubble */}
                                    <div className="ind-grid__card-icon">
                                        <i className={industry.config.icon}></i>
                                    </div>

                                    {/* Content */}
                                    <div className="ind-grid__card-body">
                                        <h3 className="ind-grid__card-title">{industry.title}</h3>
                                        <p className="ind-grid__card-desc">{industry.desc}</p>
                                    </div>

                                    {/* Arrow */}
                                    <div className="ind-grid__card-arrow">
                                        <i className="fa-regular fa-arrow-right"></i>
                                    </div>

                                    {/* Decorative blob */}
                                    <span className="ind-grid__card-blob" aria-hidden="true"></span>
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries6;
