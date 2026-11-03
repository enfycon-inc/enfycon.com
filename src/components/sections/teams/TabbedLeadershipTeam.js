"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";

const tabs = [
    { id: "all", label: "All Leadership" },
    { id: "board", label: "Board of Directors" },
    { id: "executive", label: "Executive Leadership" }
];

const teamMembers = [
    {
        id: 1,
        category: "board",
        categoryName: "Board of Directors",
        name: "Bijayalaxmi Dash",
        role: "Managing Director",
        bio: "Bijayalaxmi Dash serves as Managing Director of enfycon, providing senior executive leadership across the organization's business operations and strategic initiatives.",
        fullBio: "Bijayalaxmi Dash serves as Managing Director of enfycon, providing senior executive leadership across the organization's corporate governance and strategic business operations. She plays an instrumental role in guiding the company's long-term growth roadmap and fostering enduring relationships with global enterprise partners.\n\nWith extensive expertise in institutional leadership and operational stewardship, Bijayalaxmi oversees corporate compliance, resource optimization, and organizational resilience. Her strategic oversight ensures that enfycon maintains the highest standards of integrity, transparency, and operational excellence as it scales internationally.",
        image: "/images/team/bijayalaxmi-dash.jpg"
    },
    {
        id: 2,
        category: "board",
        categoryName: "Board of Directors",
        name: "Rashmita Das",
        role: "Director",
        bio: "Rashmita Das serves as Director of enfycon, guiding strategic operations, institutional governance, and cross-border business execution.",
        fullBio: "Rashmita Das serves as Director of enfycon, guiding strategic operations, institutional governance, and cross-border business execution. She provides vital leadership in aligning corporate priorities with operational capabilities, playing a key role in the company's sustainable global expansion.\n\nHer focus centers on building strong stakeholder networks, strengthening internal corporate structures, and nurturing a collaborative company culture. Through hands-on guidance, Rashmita ensures operational consistency and long-term value creation across all global offices and business units.",
        image: "/images/team/rashmita-das.jpg"
    },
    {
        id: 3,
        category: "board",
        categoryName: "Board of Directors",
        name: "Ashutosh Dash",
        role: "Group CEO",
        bio: "Ashutosh Dash joined as CEO of enfycon in 2022 with the conviction that technology creates lasting value only when built on integrity, trust, and a genuine understanding of people.",
        fullBio: "Ashutosh Dash joined as CEO of enfycon in 2022 with the conviction that technology creates lasting value only when built on integrity, trust, and a genuine understanding of people. He has spearheaded the company's global expansion across the USA, India, and the UAE, while steering enfycon's strategic focus toward enterprise AI platforms, cloud modernization, and next-generation digital engineering.\n\nUnder his stewardship, enfycon has forged landmark public-private technology partnerships, expanded international delivery centers, and built proprietary AI products. Ashutosh continues to guide the company's long-term vision, anchoring organizational culture around client empathy, technological innovation, and sustainable enterprise scale.",
        image: "/images/team/ashutosh-dash.jpg"
    },
    {
        id: 5,
        category: "executive",
        categoryName: "Executive Leadership",
        name: "Rohit Benedict",
        role: "Senior Vice President",
        bio: "Rohit Benedict serves as Senior Vice President at enfycon, leading global operational strategy and overseeing delivery operations across international branches.",
        fullBio: "Rohit Benedict serves as Senior Vice President at enfycon, leading global operational strategy and overseeing delivery operations across the organization's international branches, with key executive focus spanning India, the USA, and the UAE. He is responsible for driving cross-border operational excellence, strengthening regional leadership, and ensuring seamless strategic alignment across enfycon's global offices and client delivery centers.\n\nThrough visionary leadership and multi-region collaboration, Rohit directs international workforce development, streamlines global delivery workflows, and elevates organizational capabilities worldwide. He works closely with enterprise stakeholders and international partners to scale operations, foster high-performing talent ecosystems, and champion sustainable, accountable growth across global markets.",
        image: "/images/team/rohit-benedict.jpg"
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
            { id: "executive", name: "Executive Leadership" }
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
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Synechron-Style Executive Leadership Modal rendered via React Portal */}
            {isMounted && selectedMember && createPortal(
                <div
                    className="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 p-md-4"
                    style={{
                        backgroundColor: isFullscreen ? "rgba(0, 0, 0, 0.94)" : "rgba(15, 23, 42, 0.65)",
                        backdropFilter: "blur(8px)",
                        zIndex: 99999999,
                        overflowY: "auto"
                    }}
                    onClick={handleCloseModal}
                >
                    {/* Main Curved White Modal Card Container */}
                    <div
                        className="modal-card-custom bg-white position-relative shadow-lg w-100"
                        style={{
                            maxWidth: isFullscreen ? "1020px" : "880px",
                            borderRadius: "28px",
                            backgroundColor: "#ffffff",
                            border: "1px solid rgba(0, 0, 0, 0.06)",
                            padding: "44px 40px",
                            margin: "auto",
                            maxHeight: "90vh",
                            overflowY: "auto",
                            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.25)"
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Synechron-Style Floating Yellow Circular Close Button */}
                        <button
                            onClick={handleCloseModal}
                            className="position-absolute d-flex align-items-center justify-content-center border-0 shadow-sm"
                            style={{
                                top: "18px",
                                right: "18px",
                                width: "36px",
                                height: "36px",
                                borderRadius: "50%",
                                backgroundColor: "#facc15",
                                color: "#0f172a",
                                fontSize: "15px",
                                fontWeight: "700",
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                zIndex: 10
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "scale(1.1)";
                                e.currentTarget.style.backgroundColor = "#eab308";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "scale(1)";
                                e.currentTarget.style.backgroundColor = "#facc15";
                            }}
                            title="Close"
                            aria-label="Close leader modal"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        {/* Modal Content Body Grid */}
                        <div className="row g-4 align-items-start text-start">
                            {/* Left Column: Photo, Name, Role, & LinkedIn */}
                            <div className="col-md-4 d-flex flex-column align-items-center text-center">
                                <div
                                    className="overflow-hidden mb-3 shadow-sm w-100"
                                    style={{
                                        maxWidth: "230px",
                                        aspectRatio: "1 / 1",
                                        borderRadius: "16px",
                                        backgroundColor: "#f8fafc",
                                        position: "relative",
                                        border: "1px solid #e2e8f0"
                                    }}
                                >
                                    <Image
                                        src={selectedMember.image}
                                        alt={selectedMember.name}
                                        fill
                                        quality={95}
                                        sizes="(max-width: 768px) 100vw, 260px"
                                        style={{ objectFit: "cover", objectPosition: "center 18%" }}
                                    />
                                </div>

                                <h3 className="fw-bold mb-1" style={{ color: "#0f172a", fontSize: "19px", letterSpacing: "-0.2px" }}>
                                    {selectedMember.name}
                                </h3>

                                <p className="mb-0" style={{ color: "#475569", fontSize: "14.5px", fontWeight: "500" }}>
                                    {selectedMember.role}
                                </p>
                            </div>

                            {/* Right Column: Full Editorial Executive Narrative */}
                            <div className="col-md-8 text-start ps-md-4 pt-1">
                                {(selectedMember.fullBio || selectedMember.bio || "")
                                    .split("\n\n")
                                    .filter(Boolean)
                                    .map((paragraph, pIdx) => {
                                        const isFirst = pIdx === 0;
                                        const trimmed = paragraph.trim();

                                        return (
                                            <p
                                                key={pIdx}
                                                className="mb-4"
                                                style={{
                                                    fontSize: "15.5px",
                                                    lineHeight: "1.8",
                                                    color: "#334155"
                                                }}
                                            >
                                                {isFirst && trimmed.startsWith(selectedMember.name) ? (
                                                    <>
                                                        <strong style={{ color: "#0f172a" }}>
                                                            {selectedMember.name}
                                                        </strong>
                                                        {trimmed.substring(selectedMember.name.length)}
                                                    </>
                                                ) : isFirst ? (
                                                    <>
                                                        <strong style={{ color: "#0f172a" }}>
                                                            {selectedMember.name}
                                                        </strong>{" "}
                                                        {trimmed}
                                                    </>
                                                ) : (
                                                    trimmed
                                                )}
                                            </p>
                                        );
                                    })}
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
