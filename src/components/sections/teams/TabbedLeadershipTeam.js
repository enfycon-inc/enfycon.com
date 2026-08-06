"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const tabs = [
    { id: "founder", label: "Founder" },
    { id: "senior", label: "Senior Leadership" },
    { id: "business", label: "Business Leaders" },
    { id: "mid", label: "Mid Management" }
];

const teamData = {
    founder: [
        {
            id: 1,
            name: "Asutosh Dash",
            role: "Founder & Chairman",
            bio: "Pioneering global digital engineering, enterprise AI transformation, and Global Capability Center (GCC) enablement for Fortune 500 enterprises worldwide.",
            fullBio: "Asutosh Dash is the visionary Founder & Chairman of enfycon. With over two decades of experience in technology leadership, strategic consulting, and global delivery, he has spearheaded enfycon's expansion across North America, Asia-Pacific, and EMEA. Under his leadership, enfycon has transformed into a high-growth technology enterprise delivering AI-first engineering, cybersecurity, and scalable GCC platforms.",
            image: "/images/team/team-3.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Global Strategy", "Enterprise AI", "GCC Enablement", "Digital Engineering"]
        }
    ],
    senior: [
        {
            id: 2,
            name: "Lipsa Swain",
            role: "Vice President - Delivery & Quality Excellence",
            bio: "Driving enterprise delivery governance, operational efficiency, and multi-regional client engagement standards.",
            fullBio: "Lipsa Swain leads global delivery governance and operational excellence at enfycon. She brings extensive experience in managing large-scale enterprise transformation projects, agile delivery frameworks, and multi-regional client partnerships, ensuring high delivery precision and operational quality.",
            image: "/images/team/team-2.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Global Delivery", "Quality Governance", "Agile Execution", "Operational Scaling"]
        },
        {
            id: 3,
            name: "Kishore Akula",
            role: "Vice President - Enterprise Engineering",
            bio: "Spearheading cloud-native platform architectures, microservices modernization, and core engineering solutions.",
            fullBio: "Kishore Akula oversees core engineering and enterprise platform modernization initiatives at enfycon. He specializes in cloud infrastructure, microservices architecture, API governance, and DevOps automation, helping clients build resilient and scalable digital backbones.",
            image: "/images/team/team-7.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Cloud Architecture", "Microservices", "DevOps & CI/CD", "Platform Modernization"]
        },
        {
            id: 4,
            name: "Rohit Benedict",
            role: "Vice President - Global Strategy & Operations",
            bio: "Leading international business expansion, strategic alliances, and global organizational growth initiatives.",
            fullBio: "Rohit Benedict shapes enfycon's global growth trajectory, strategic alliances, and corporate operations across global delivery centers. His expertise spans enterprise sales strategy, market expansion, and establishing high-performing international technology teams.",
            image: "/images/team/team-4.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Global Strategy", "Corporate Operations", "Strategic Alliances", "Enterprise Growth"]
        },
        {
            id: 5,
            name: "Sudhakar Meriga",
            role: "Vice President - Technology & AI Solutions",
            bio: "Architecting agentic AI systems, enterprise machine learning models, and advanced data analytics platforms.",
            fullBio: "Sudhakar Meriga drives AI research, machine learning innovation, and advanced data analytics solutions at enfycon. He works closely with enterprise clients to integrate Generative AI, predictive analytics, and automated decision engines into core business workflows.",
            image: "/images/team/team-8.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Agentic AI", "Machine Learning", "Data Engineering", "Enterprise AI Platforms"]
        }
    ],
    business: [
        {
            id: 6,
            name: "Priyadarshi Sadangi",
            role: "Director - Business Development & Accounts",
            bio: "Fostering strategic enterprise partnerships, client account management, and business revenue scaling.",
            fullBio: "Priyadarshi Sadangi leads business development and strategic account management at enfycon. He works with global enterprise leaders to craft high-impact engagement models, drive revenue growth, and ensure seamless delivery alignment.",
            image: "/images/team/team-1.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Business Development", "Account Management", "Strategic Partnerships", "Enterprise Sales"]
        },
        {
            id: 7,
            name: "Santosh Paikray",
            role: "Director - Growth & Partnerships",
            bio: "Expanding global technology alliances, strategic ecosystem partner management, and enterprise market footprint.",
            fullBio: "Santosh Paikray drives enterprise growth initiatives and cloud partner ecosystems at enfycon. He specializes in strategic alliance management, co-innovation programs, and scaling market presence across emerging technology sectors.",
            image: "/images/team/team-5.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Ecosystem Growth", "Technology Alliances", "Market Expansion", "Co-Innovation"]
        },
        {
            id: 8,
            name: "Abhinav Mohanty",
            role: "Director - Client Relations & Enterprise Sales",
            bio: "Driving customer success, enterprise solution sales, and long-term client relationship management.",
            fullBio: "Abhinav Mohanty oversees executive client relationships and enterprise solutions sales. He is dedicated to building enduring client trust, delivering tailored technology roadmaps, and ensuring continuous value creation.",
            image: "/images/team/team-6.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Client Relations", "Enterprise Solution Sales", "Customer Success", "Strategic Advisory"]
        }
    ],
    mid: [
        {
            id: 9,
            name: "Ananya Roy",
            role: "Senior Engineering Manager",
            bio: "Leading cross-functional digital engineering teams and scalable cloud platform developments.",
            fullBio: "Ananya Roy manages full-cycle software delivery teams focused on web, mobile, and cloud-native solutions, ensuring agile execution and high code quality across client projects.",
            image: "/images/team/team-2.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Agile Management", "Cloud Applications", "Team Leadership"]
        },
        {
            id: 10,
            name: "Rajesh Kumar",
            role: "Lead Cloud Platform Architect",
            bio: "Designing high-availability AWS/Azure architectures, Kubernetes orchestration, and DevSecOps pipelines.",
            fullBio: "Rajesh Kumar specializes in cloud platform engineering, infrastructure-as-code (IaC), container security, and automated CI/CD deployments for enterprise software.",
            image: "/images/team/team-7.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Kubernetes", "DevSecOps", "Cloud Security"]
        },
        {
            id: 11,
            name: "Priya Sharma",
            role: "Talent Acquisition & HR Lead",
            bio: "Managing global talent sourcing, executive recruiting, and employee engagement programs.",
            fullBio: "Priya Sharma oversees enfycon's global talent pipeline, technical recruitment strategy, and employee wellness initiatives to cultivate an inclusive, high-performance culture.",
            image: "/images/team/team-4.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Talent Sourcing", "Employee Engagement", "People Operations"]
        },
        {
            id: 12,
            name: "David Miller",
            role: "Principal Agile Delivery Manager",
            bio: "Orchestrating complex multi-sprint delivery programs and continuous integration workflows.",
            fullBio: "David Miller guides agile delivery squads across complex enterprise transformations, ensuring transparent sprint metrics, risk mitigation, and on-time project delivery.",
            image: "/images/team/team-8.webp",
            linkedin: "https://www.linkedin.com",
            expertise: ["Scrum Master", "Program Management", "Release Engineering"]
        }
    ]
};

const TabbedLeadershipTeam = () => {
    const [activeTab, setActiveTab] = useState("founder");
    const [selectedMember, setSelectedMember] = useState(null);

    return (
        <section className="tj-team-section style-2 section-gap bg-light-gray" style={{ backgroundColor: "#f8fafc" }}>
            <div className="container">
                {/* Section Header */}
                <div className="row justify-content-center">
                    <div className="col-lg-12 text-center">
                        <div className="sec-heading mb-4">
                            <span className="sub-title" style={{ color: "#0d1322", backgroundColor: "#e2e8f0", padding: "6px 16px", borderRadius: "20px", fontWeight: "600" }}>
                                <i className="tji-box me-2"></i>Our Leadership & Organization
                            </span>
                            <h2 className="sec-title mt-3" style={{ fontSize: "32px", lineHeight: "1.3", color: "#0d1322", fontWeight: "700", width: "100%", margin: "16px auto 0 auto" }}>
                                Driving Digital Transformation & <span style={{ color: "#2563eb" }}>Excellence</span> Across Our Organization
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Navbar-Matched Category Tabs */}
                <div className="row justify-content-center mb-5">
                    <div className="col-12">
                        <div className="team-tab-nav d-flex justify-content-center flex-wrap gap-2 gap-md-3 border-bottom pb-3" style={{ borderColor: "#cbd5e1" }}>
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

                {/* Team Grid Cards */}
                <div className="row row-gap-4 justify-content-center">
                    {teamData[activeTab]?.map((member) => (
                        <div key={member.id} className="col-lg-4 col-md-6">
                            <div
                                onClick={() => setSelectedMember(member)}
                                className="leadership-card bg-white p-4 rounded-4 shadow-sm text-center position-relative h-100 d-flex flex-column align-items-center cursor-pointer"
                                style={{
                                    borderRadius: "16px",
                                    border: "1px solid #e2e8f0",
                                    backgroundColor: "#ffffff",
                                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                                    cursor: "pointer"
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-6px)";
                                    e.currentTarget.style.boxShadow = "0 12px 24px -8px rgba(13, 19, 34, 0.12)";
                                    e.currentTarget.style.borderColor = "#cbd5e1";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.05)";
                                    e.currentTarget.style.borderColor = "#e2e8f0";
                                }}
                            >
                                {/* Circular Image Wrapper with LinkedIn Badge */}
                                <div className="avatar-wrapper position-relative mb-4" style={{ width: "160px", height: "160px" }}>
                                    <div
                                        className="rounded-circle overflow-hidden shadow-sm"
                                        style={{ width: "160px", height: "160px", border: "4px solid #f1f5f9" }}
                                    >
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            width={160}
                                            height={160}
                                            style={{ objectFit: "cover" }}
                                        />
                                    </div>
                                    {member.linkedin && (
                                        <Link
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="linkedin-badge position-absolute d-flex align-items-center justify-content-center rounded-circle text-white shadow-sm"
                                            style={{
                                                bottom: "6px",
                                                right: "6px",
                                                width: "32px",
                                                height: "32px",
                                                backgroundColor: "#0a66c2",
                                                fontSize: "14px",
                                                textDecoration: "none",
                                                zIndex: 3
                                            }}
                                            title={`Connect with ${member.name} on LinkedIn`}
                                        >
                                            <i className="fa-brands fa-linkedin-in"></i>
                                        </Link>
                                    )}
                                </div>

                                {/* Member Information */}
                                <h3 className="member-name h5 fw-bold mb-1" style={{ color: "#0d1322" }}>
                                    {member.name}
                                </h3>
                                <span className="member-role d-block text-muted small fw-semibold mb-3" style={{ color: "#475569" }}>
                                    {member.role}
                                </span>

                                {/* Bio Snippet Quote */}
                                {member.bio && (
                                    <p
                                        className="member-bio mt-auto pt-3 small italic border-top w-100 mb-3"
                                        style={{
                                            fontSize: "13.5px",
                                            lineHeight: "1.55",
                                            color: "#64748b",
                                            borderColor: "#f1f5f9"
                                        }}
                                    >
                                        "{member.bio}"
                                    </p>
                                )}

                                {/* Interactive View Profile Pill Button */}
                                <button
                                    className="btn btn-sm rounded-pill mt-2 px-3 py-1"
                                    style={{
                                        backgroundColor: "#f1f5f9",
                                        color: "#0d1322",
                                        fontWeight: "600",
                                        fontSize: "12.5px",
                                        border: "1px solid #cbd5e1"
                                    }}
                                >
                                    View Full Profile <i className="fa-regular fa-arrow-right ms-1"></i>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Interactive Bio Detail Modal */}
            {selectedMember && (
                <div
                    className="modal-backdrop-custom position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
                    style={{
                        backgroundColor: "rgba(13, 19, 34, 0.65)",
                        backdropFilter: "blur(6px)",
                        zIndex: 99999
                    }}
                    onClick={() => setSelectedMember(null)}
                >
                    <div
                        className="modal-card-custom bg-white rounded-4 p-4 p-md-5 position-relative shadow-lg max-w-lg w-100"
                        style={{
                            maxWidth: "620px",
                            borderRadius: "20px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #e2e8f0"
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedMember(null)}
                            className="btn-close-custom position-absolute top-0 end-0 m-3 btn rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                width: "36px",
                                height: "36px",
                                backgroundColor: "#f1f5f9",
                                border: "none",
                                color: "#0d1322",
                                cursor: "pointer"
                            }}
                            title="Close"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>

                        <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start gap-4 mb-4">
                            <div className="rounded-circle overflow-hidden shadow-sm flex-shrink-0" style={{ width: "120px", height: "120px", border: "3px solid #e2e8f0" }}>
                                <Image
                                    src={selectedMember.image}
                                    alt={selectedMember.name}
                                    width={120}
                                    height={120}
                                    style={{ objectFit: "cover" }}
                                />
                            </div>
                            <div>
                                <h3 className="h4 fw-bold mb-1" style={{ color: "#0d1322" }}>
                                    {selectedMember.name}
                                </h3>
                                <p className="fw-semibold text-primary mb-2" style={{ color: "#2563eb" }}>
                                    {selectedMember.role}
                                </p>
                                {selectedMember.linkedin && (
                                    <Link
                                        href={selectedMember.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-sm rounded-pill text-white px-3 py-1 d-inline-flex align-items-center gap-2"
                                        style={{ backgroundColor: "#0a66c2", fontSize: "13px" }}
                                    >
                                        <i className="fa-brands fa-linkedin-in"></i> Connect on LinkedIn
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Bio Text */}
                        <div className="border-top pt-3 mb-4" style={{ borderColor: "#f1f5f9" }}>
                            <h5 className="h6 fw-bold mb-2" style={{ color: "#0d1322" }}>About</h5>
                            <p style={{ fontSize: "14.5px", lineHeight: "1.65", color: "#334155" }}>
                                {selectedMember.fullBio || selectedMember.bio}
                            </p>
                        </div>

                        {/* Expertise Tags */}
                        {selectedMember.expertise && (
                            <div>
                                <h5 className="h6 fw-bold mb-2" style={{ color: "#0d1322" }}>Key Focus & Leadership</h5>
                                <div className="d-flex flex-wrap gap-2">
                                    {selectedMember.expertise.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 rounded-pill small fw-semibold"
                                            style={{ backgroundColor: "#f1f5f9", color: "#0d1322", fontSize: "12px" }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
};

export default TabbedLeadershipTeam;
