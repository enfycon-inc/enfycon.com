"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const tabs = [
    { id: "board", label: "Board of Directors" },
    { id: "senior", label: "Senior Leadership" },
    { id: "business", label: "Business Leaders" },
    { id: "technology", label: "Technology Leaders" }
];

const teamData = {
    board: [
        {
            id: 1,
            name: "Priyadarshi Pany",
            role: "Managing Director & CEO",
            bio: "Dreamt of technology changing governance landscape with his trailblazing ideas 24 years ago.",
            image: "/images/team/team-1.webp",
            linkedin: "https://linkedin.com"
        },
        {
            id: 2,
            name: "Lagna Panda",
            role: "Whole-Time Director & CHRO",
            bio: "Believes in a people-first approach of mitigating bottlenecks and delivering success across enterprise ecosystems.",
            image: "/images/team/team-2.webp",
            linkedin: "https://linkedin.com"
        }
    ],
    senior: [
        {
            id: 3,
            name: "Ashutosh Dash",
            role: "Founder & President",
            bio: "Pioneering global digital engineering, GCC enablement, and AI transformation across worldwide markets.",
            image: "/images/team/team-3.webp",
            linkedin: "https://linkedin.com"
        },
        {
            id: 4,
            name: "Savannah Nguyen",
            role: "Vice President - Global Operations",
            bio: "Driving operational excellence and strategic growth for enterprise clients globally.",
            image: "/images/team/team-4.webp",
            linkedin: "https://linkedin.com"
        }
    ],
    business: [
        {
            id: 5,
            name: "James Anderson",
            role: "Head of Business Development",
            bio: "Fostering long-term strategic partnerships and expanding regional enterprise accounts.",
            image: "/images/team/team-5.webp",
            linkedin: "https://linkedin.com"
        },
        {
            id: 6,
            name: "Emma Richardson",
            role: "Director of Client Engagement",
            bio: "Ensuring high client satisfaction and delivery alignment across complex engagements.",
            image: "/images/team/team-6.webp",
            linkedin: "https://linkedin.com"
        }
    ],
    technology: [
        {
            id: 7,
            name: "Benjamin Reed",
            role: "Chief Technology Officer",
            bio: "Architecting cloud-native platforms, AI agentic systems, and high-scalability infrastructure.",
            image: "/images/team/team-7.webp",
            linkedin: "https://linkedin.com"
        },
        {
            id: 8,
            name: "Nathaniel Ellington",
            role: "VP of Digital Engineering",
            bio: "Leading enterprise modernization, DevOps automation, and platform engineering teams.",
            image: "/images/team/team-8.webp",
            linkedin: "https://linkedin.com"
        }
    ]
};

const TabbedLeadershipTeam = () => {
    const [activeTab, setActiveTab] = useState("board");

    return (
        <section className="tj-team-section style-2 section-gap bg-light-gray">
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-center">
                    <div className="col-lg-12 text-center">
                        <div className="sec-heading mb-4">
                            <span className="sub-title">
                                <i className="tji-box"></i>Our Leadership & Organization
                            </span>
                            <h2 className="sec-title" style={{ fontSize: "38px", lineHeight: "1.35", marginBottom: "20px" }}>
                                Driving Digital Transformation & <br className="d-none d-md-block" />
                                <span>Excellence</span> Across Our Organization
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Category Navigation Tabs */}
                <div className="row justify-content-center mb-5">
                    <div className="col-12">
                        <div className="team-tab-nav d-flex justify-content-center flex-wrap gap-2 gap-md-4 border-bottom pb-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`team-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                        padding: "12px 24px",
                                        fontSize: "16px",
                                        fontWeight: activeTab === tab.id ? "700" : "500",
                                        color: activeTab === tab.id ? "#e65100" : "#555555",
                                        borderBottom: activeTab === tab.id ? "3px solid #e65100" : "3px solid transparent",
                                        transition: "all 0.3s ease",
                                        cursor: "pointer"
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Team Grid Cards */}
                <div className="row row-gap-4 justify-content-center">
                    {teamData[activeTab]?.map((member) => (
                        <div key={member.id} className="col-lg-4 col-md-6">
                            <div
                                className="leadership-card bg-white p-4 rounded-4 shadow-sm text-center position-relative h-100 d-flex flex-column align-items-center"
                                style={{
                                    borderRadius: "16px",
                                    border: "1px solid rgba(0,0,0,0.06)",
                                    transition: "all 0.3s ease"
                                }}
                            >
                                {/* Circular Image Wrapper with LinkedIn Badge */}
                                <div className="avatar-wrapper position-relative mb-4" style={{ width: "170px", height: "170px" }}>
                                    <div
                                        className="rounded-circle overflow-hidden shadow-sm"
                                        style={{ width: "170px", height: "170px", border: "4px solid #f8f9fa" }}
                                    >
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            width={170}
                                            height={170}
                                            style={{ objectFit: "cover" }}
                                        />
                                    </div>
                                    {member.linkedin && (
                                        <Link
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="linkedin-badge position-absolute d-flex align-items-center justify-content-center rounded-circle text-white shadow-sm"
                                            style={{
                                                bottom: "8px",
                                                right: "8px",
                                                width: "32px",
                                                height: "32px",
                                                backgroundColor: "#0077b5",
                                                fontSize: "14px",
                                                textDecoration: "none"
                                            }}
                                            title={`Connect with ${member.name} on LinkedIn`}
                                        >
                                            <i className="fa-brands fa-linkedin-in"></i>
                                        </Link>
                                    )}
                                </div>

                                {/* Member Information */}
                                <h3 className="member-name h5 fw-bold mb-1" style={{ color: "#1a1a1a" }}>
                                    {member.name}
                                </h3>
                                <span className="member-role d-block text-muted small fw-semibold mb-3" style={{ color: "#666" }}>
                                    {member.role}
                                </span>

                                {/* Bio Quote */}
                                {member.bio && (
                                    <p
                                        className="member-bio mt-auto pt-3 text-secondary small italic border-top w-100"
                                        style={{
                                            fontSize: "13.5px",
                                            lineHeight: "1.6",
                                            color: "#666",
                                            fontStyle: "italic"
                                        }}
                                    >
                                        "{member.bio}"
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TabbedLeadershipTeam;
