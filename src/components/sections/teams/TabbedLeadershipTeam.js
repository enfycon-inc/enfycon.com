"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";

const tabs = [
    { id: "all", label: "All Leadership" },
    { id: "board", label: "Board of Directors" },
    { id: "executive", label: "Executive Leadership" },
    { id: "business", label: "Business Leadership" }
];

const teamMembers = [
    {
        id: 1,
        category: "board",
        categoryName: "Board of Directors",
        name: "Bijayalaxmi Dash",
        role: "Managing Director",
        bio: "Bijayalaxmi Dash serves as Managing Director of enfycon, providing senior leadership across the organization's business operations and playing a key role in the company's growth and stakeholder engagement.",
        fullBio: "Bijayalaxmi Dash serves as Managing Director of enfycon, providing senior leadership across the organization's business operations and playing a key role in the company's growth and stakeholder engagement.",
        image: "/images/team/bijayalaxmi-dash.jpg",
        expertise: ["Executive leadership", "Business operations oversight", "Organizational growth", "Stakeholder relations"]
    },
    {
        id: 2,
        category: "board",
        categoryName: "Board of Directors",
        name: "Rashmita Das",
        role: "Director",
        bio: "Rashmita Das serves as Director of enfycon, providing senior leadership across the organization's business operations and playing a key role in the company's growth and stakeholder engagement.",
        fullBio: "Rashmita Das serves as Director of enfycon, providing senior leadership across the organization's business operations and playing a key role in the company's growth and stakeholder engagement.",
        image: "/images/team/rashmita-das.jpg",
        expertise: ["Leadership", "Business operations oversight", "Organizational growth", "Stakeholder relations"]
    },
    {
        id: 3,
        category: "executive",
        categoryName: "Executive Leadership",
        name: "Ashutosh Dash",
        role: "Group Chief Executive Officer",
        bio: "Ashutosh Dash joined as CEO of enfycon in 2022 with the conviction that technology creates lasting value only when built on integrity, trust, and a genuine understanding of people.",
        fullBio: "Ashutosh Dash joined as CEO of enfycon in 2022 with the conviction that technology creates lasting value only when built on integrity, trust, and a genuine understanding of people. He has led the company's expansion across the USA, India, and the UAE, and continues to anchor enfycon's evolution into AI-led products and enterprise technology solutions.",
        image: "/images/team/ashutosh-dash.jpg",
        expertise: ["Corporate strategy", "Business growth", "Global operations", "Innovation leadership", "Strategic partnerships"]
    },
    {
        id: 5,
        category: "business",
        categoryName: "Business Leadership",
        name: "Rohit Benedict",
        role: "Senior Vice President",
        subtitle: "Business Leadership | India Operations",
        bio: "Rohit Benedict serves as Senior Vice President at enfycon, overseeing operations across all branches in India. He is responsible for driving operational excellence, strengthening regional leadership, and ensuring alignment across the organization's Indian offices. Through strategic leadership and cross-functional collaboration, he supports business growth, team development, and consistent execution of organizational objectives across the country.",
        fullBio: "Rohit Benedict serves as Senior Vice President at enfycon, overseeing operations across all branches in India. He is responsible for driving operational excellence, strengthening regional leadership, and ensuring alignment across the organization's Indian offices. Through strategic leadership and cross-functional collaboration, he supports business growth, team development, and consistent execution of organizational objectives across the country.",
        image: "/images/team/rohit-benedict.jpg",
        expertise: [
            "National Operations Leadership: Overseeing enfycon's branches and operations across India.",
            "Strategic Business Management: Aligning regional operations with organizational goals and growth priorities.",
            "Regional Leadership: Coordinating branch leaders and ensuring operational consistency across locations.",
            "Team Development: Strengthening leadership capabilities, employee engagement, and team performance.",
            "Cross-Functional Collaboration: Facilitating coordination across departments and regional teams.",
            "Business Growth & Operational Excellence: Driving efficiency, accountability, and sustainable growth across Indian operations."
        ]
    }
];

const TabbedLeadershipTeam = () => {
    const [activeTab, setActiveTab] = useState("all");
    const [selectedMember, setSelectedMember] = useState(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    // Prevent background page scrolling when modal is open
    React.useEffect(() => {
        if (selectedMember) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedMember]);

    React.useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape" && selectedMember) {
                if (isFullscreen) {
                    setIsFullscreen(false);
                } else {
                    setSelectedMember(null);
                }
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedMember, isFullscreen]);

    const handleCloseModal = () => {
        setSelectedMember(null);
        setIsFullscreen(false);
    };

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
    };

    const categoriesToRender = activeTab === "all" 
        ? [
            { id: "board", name: "Board of Directors" },
            { id: "executive", name: "Executive Leadership" },
            { id: "business", name: "Business Leadership" }
          ]
        : [
            { 
                id: activeTab, 
                name: tabs.find(t => t.id === activeTab)?.label || "" 
            }
          ];

    return (
        <section className="tj-team-section style-2 section-gap bg-light-gray" style={{ backgroundColor: "#f8fafc" }}>
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-center">
                    <div className="col-lg-12 text-center">
                        <div className="sec-heading mb-4">
                            <span className="sub-title" style={{ color: "#0d1322", backgroundColor: "#e2e8f0", padding: "6px 16px", borderRadius: "20px", fontWeight: "600" }}>
                                <i className="tji-box me-2"></i>Board & Leadership Team
                            </span>
                            <h2 className="sec-title mt-3" style={{ fontSize: "32px", lineHeight: "1.3", color: "#0d1322", fontWeight: "700", width: "100%", margin: "16px auto 0 auto" }}>
                                Driving Innovation & Strategic Growth Across <span style={{ color: "#2563eb" }}>enfycon</span>
                            </h2>
                        </div>
                    </div>
                </div>


                {/* Category Navigation Tabs */}
                <div className="row justify-content-center mb-5">
                    <div className="col-12">
                        <div className="team-tab-nav d-flex justify-content-center flex-wrap gap-2 gap-md-3 pb-3">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`team-tab-btn px-4 py-2 rounded-pill transition-all ${isActive ? "active-tab-nav" : ""}`}
                                        style={{
                                            backgroundColor: isActive ? "#0d1322" : "#f1f5f9",
                                            color: isActive ? "#ffffff" : "#475569",
                                            border: isActive ? "2px solid #0d1322" : "1px solid #e2e8f0",
                                            fontSize: "15px",
                                            fontWeight: isActive ? "700" : "600",
                                            boxShadow: isActive ? "0 4px 12px rgba(13, 19, 34, 0.15)" : "none",
                                            transition: "all 0.25s ease",
                                            cursor: "pointer"
                                        }}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Leadership Categories and Cards Grid */}
                {categoriesToRender.map((cat) => {
                    const members = teamMembers.filter(m => m.category === cat.id);
                    if (members.length === 0) return null;

                    return (
                        <div key={cat.id} className="mb-5">
                            {activeTab === "all" && (
                                <div className="row mb-4 justify-content-center">
                                    <div className="col-12">
                                        <div className="d-flex align-items-center">
                                            <h3 className="h4 fw-bold mb-0" style={{ color: "#0d1322", fontSize: "24px" }}>
                                                {cat.name}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="row row-gap-4 justify-content-center">
                                {members.map((member) => (
                                    <div key={member.id} className="col-lg-4 col-md-6">
                                        <div
                                            role="button"
                                            tabIndex={0}
                                            aria-haspopup="dialog"
                                            aria-label={`View bio and leadership details for ${member.name}`}
                                            onClick={() => setSelectedMember(member)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    setSelectedMember(member);
                                                }
                                            }}
                                            className="leadership-card bg-white rounded-3 shadow-sm overflow-hidden h-100 d-flex flex-column cursor-pointer"
                                            style={{
                                                borderRadius: "12px",
                                                border: "1px solid #e2e8f0",
                                                backgroundColor: "#ffffff",
                                                transition: "all 0.3s ease",
                                                cursor: "pointer"
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.transform = "translateY(-6px)";
                                                e.currentTarget.style.boxShadow = "0 14px 28px -8px rgba(13, 19, 34, 0.16)";
                                                e.currentTarget.style.borderColor = "#cbd5e1";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = "translateY(0)";
                                                e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";
                                                e.currentTarget.style.borderColor = "#e2e8f0";
                                            }}
                                        >
                                            {/* Natural Aspect-Ratio Image Container */}
                                            <div className="position-relative w-100" style={{ aspectRatio: "1 / 1", backgroundColor: "#f1f5f9", overflow: "hidden" }}>
                                                <Image
                                                    src={member.image}
                                                    alt={member.name}
                                                    fill
                                                    quality={90}
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                                    style={{ objectFit: "cover", objectPosition: "center 18%" }}
                                                />
                                            </div>

                                            {/* Member Card Footer Information */}
                                            <div className="p-4 text-start d-flex flex-column flex-grow-1">
                                                <h3 className="member-name h5 fw-bold mb-1" style={{ color: "#0d1322", fontSize: "18px" }}>
                                                    {member.name}
                                                </h3>

                                                {/* Navbar Brand Accent Blue Line */}
                                                <div className="w-100 my-2" style={{ height: "2.5px", backgroundColor: "#2563eb" }}></div>

                                                <span className="member-role d-block text-secondary small fw-medium mt-1" style={{ color: "#475569", fontSize: "14px" }}>
                                                    {member.role}
                                                </span>
                                                {member.subtitle && (
                                                    <span className="d-block text-muted small mt-1" style={{ fontSize: "12.5px" }}>
                                                        {member.subtitle}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* DHI-Style Executive Bio Detail Modal rendered via React Portal */}
            {isMounted && selectedMember && createPortal(
                <div
                    className="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 p-md-4"
                    style={{
                        backgroundColor: isFullscreen ? "rgba(0, 0, 0, 0.96)" : "rgba(0, 0, 0, 0.70)",
                        backdropFilter: "blur(6px)",
                        zIndex: 99999999,
                        overflowY: "auto"
                    }}
                    onClick={handleCloseModal}
                >
                    {/* Viewport Top-Right Toolbar [ ❐ | ✕ ] */}
                    <div
                        className="position-fixed top-0 end-0 d-flex align-items-center"
                        style={{
                            zIndex: 100000000,
                            backgroundColor: "rgba(25, 25, 25, 0.95)",
                            padding: "4px 8px",
                            borderBottomLeftRadius: "4px"
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Fullscreen Square Toggle Button */}
                        <button
                            onClick={toggleFullscreen}
                            className="btn btn-link text-white p-2 border-0 shadow-none d-flex align-items-center justify-content-center"
                            style={{
                                cursor: "pointer",
                                fontSize: "15px",
                                opacity: 0.9,
                                transition: "opacity 0.2s ease"
                            }}
                            title={isFullscreen ? "Exit Fullscreen" : "Full Screen Option"}
                        >
                            <i className={`fa-regular ${isFullscreen ? "fa-square-minus" : "fa-square"}`}></i>
                        </button>

                        <div style={{ width: "1px", height: "16px", backgroundColor: "rgba(255, 255, 255, 0.25)", margin: "0 4px" }}></div>

                        {/* Close X Button */}
                        <button
                            onClick={handleCloseModal}
                            className="btn btn-link text-white p-2 border-0 shadow-none d-flex align-items-center justify-content-center"
                            style={{
                                cursor: "pointer",
                                fontSize: "16px",
                                opacity: 0.9,
                                transition: "opacity 0.2s ease"
                            }}
                            title="Close"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    {/* Main White Modal Card Container */}
                    <div
                        className="modal-card-custom bg-white position-relative shadow-lg w-100"
                        style={{
                            maxWidth: isFullscreen ? "960px" : "840px",
                            borderRadius: "12px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #e2e8f0",
                            padding: "36px",
                            margin: "auto",
                            maxHeight: "90vh",
                            overflowY: "auto",
                            boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)"
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Inner Close Button X */}
                        <button
                            onClick={handleCloseModal}
                            className="position-absolute top-0 end-0 m-3 btn p-0 border-0"
                            style={{
                                fontSize: "32px",
                                fontWeight: "300",
                                color: "#2563eb",
                                backgroundColor: "transparent",
                                cursor: "pointer",
                                lineHeight: "1"
                            }}
                            title="Close"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        {/* Modal Header Title */}
                        <div className="text-start mb-4">
                            <h2 className="h3 fw-bold mb-2" style={{ color: "#0f172a", fontSize: "26px" }}>
                                {selectedMember.name}
                            </h2>
                            {/* Navbar Brand Accent Blue Line */}
                            <div className="w-100 mt-2" style={{ height: "3px", backgroundColor: "#2563eb" }}></div>
                        </div>

                        {/* Modal Content Body Grid */}
                        <div className="row g-4 align-items-start text-start">
                            {/* Left Column: Photo & Role */}
                            <div className="col-md-4">
                                <div
                                    className="rounded-3 overflow-hidden mb-3 shadow-sm"
                                    style={{
                                        width: "100%",
                                        aspectRatio: "1 / 1",
                                        backgroundColor: "#f1f5f9",
                                        position: "relative",
                                        border: "1px solid #e2e8f0"
                                    }}
                                >
                                    <Image
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        fill
                                        quality={95}
                                        sizes="(max-width: 768px) 100vw, 400px"
                                        style={{ objectFit: "cover", objectPosition: "center 18%" }}
                                    />
                                </div>
                                <h4 className="fw-bold mb-1" style={{ color: "#0f172a", fontSize: "16px" }}>
                                    {selectedMember.role}
                                </h4>
                                {selectedMember.subtitle && (
                                    <p className="text-muted small mb-1" style={{ fontSize: "13px" }}>
                                        {selectedMember.subtitle}
                                    </p>
                                )}
                                <span className="badge rounded-pill mt-2 px-3 py-1" style={{ backgroundColor: "#f8fafc", color: "#475569", fontSize: "12px", border: "1px solid #cbd5e1" }}>
                                    {selectedMember.categoryName}
                                </span>
                            </div>

                            {/* Right Column: Full Biography & Focus Areas */}
                            <div className="col-md-8">
                                <p className="mb-4" style={{ fontSize: "15px", lineHeight: "1.75", color: "#475569", whitespace: "pre-line" }}>
                                    {selectedMember.fullBio || selectedMember.bio}
                                </p>

                                {selectedMember.expertise && (
                                    <div className="mt-4 pt-3 border-top" style={{ borderColor: "#f1f5f9" }}>
                                        <h5 className="h6 fw-bold mb-3" style={{ color: "#0f172a", fontSize: "15px", letterSpacing: "-0.2px" }}>
                                            Key Responsibilities & Focus Areas
                                        </h5>
                                        {selectedMember.expertise.some(t => t.includes(":")) ? (
                                            <div className="d-flex flex-column gap-3">
                                                {selectedMember.expertise.map((tag, idx) => {
                                                    const colonIdx = tag.indexOf(":");
                                                    const title = colonIdx > -1 ? tag.substring(0, colonIdx) : "";
                                                    const desc = colonIdx > -1 ? tag.substring(colonIdx + 1).trim() : tag;

                                                    return (
                                                        <div
                                                            key={idx}
                                                            className="d-flex align-items-start"
                                                        >
                                                            <span
                                                                className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 mt-0.5"
                                                                style={{
                                                                    width: "22px",
                                                                    height: "22px",
                                                                    backgroundColor: "#eff6ff",
                                                                    color: "#2563eb",
                                                                    border: "1px solid #bfdbfe",
                                                                    fontSize: "11px",
                                                                    marginRight: "14px"
                                                                }}
                                                            >
                                                                <i className="fa-solid fa-check"></i>
                                                            </span>
                                                            <div className="flex-grow-1" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                                                                {title && (
                                                                    <span style={{ color: "#0f172a", fontWeight: "700" }}>
                                                                        {title}:{" "}
                                                                    </span>
                                                                )}
                                                                <span style={{ color: "#475569" }}>{desc}</span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <div className="d-flex flex-wrap gap-2">
                                                {selectedMember.expertise.map((tag, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 rounded-pill small fw-medium"
                                                        style={{ backgroundColor: "#f8fafc", color: "#111827", fontSize: "12.5px", border: "1px solid #e5e7eb" }}
                                                    >
                                                        <i className="fa-solid fa-check me-1.5 text-success" style={{ fontSize: "11px" }}></i> {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
};

export default TabbedLeadershipTeam;
