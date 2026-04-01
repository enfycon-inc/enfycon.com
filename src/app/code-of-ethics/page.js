import React from "react";
import "./ethics.css";

import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";

import BackToTop from "@/components/shared/others/BackToTop";
import PrintButton from "./PrintButton";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { ETHICS_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
    title: "Code of Business Conduct and Ethics | enfycon",
    description: "Our Code of Ethics serves as a guiding star to ethical business conduct. Discover our commitment to excellence, integrity, and accountability.",
});

const CodeOfEthicsPage = () => {
    const catchValues = [
        {
            title: "Commitment to Excellence",
            desc: "Striving for the highest quality and setting industry benchmarks in every project.",
            icon: "tji-target",
        },
        {
            title: "Accountability",
            desc: "Taking full ownership of decisions and outcomes, ensuring reliability for all stakeholders.",
            icon: "tji-shield-check",
        },
        {
            title: "Teamwork & Collaboration",
            desc: "Achieving results through collective effort across borders and diverse perspectives.",
            icon: "tji-users",
        },
        {
            title: "Customer-First Focus",
            desc: "Prioritizing customer success as the ultimate measure of our own performance.",
            icon: "tji-heart",
        },
        {
            title: "Honesty & Integrity",
            desc: "Acting with unwavering ethics and transparency in every situation.",
            icon: "tji-eye",
        },
    ];

    const ethicsSections = [
        {
            id: "integrity",
            title: "1. Integrity & Ethical Foundation",
            desc: "Our 'Moral Compass' is non-negotiable. We maintain zero tolerance for ethical deviations and provide absolute protection for those who speak up in good faith. Integrity is the foundation of every relationship we build.",
            image: "/images/ethics/ethics-human.png"
        },
        {
            id: "workplace",
            title: "2. Workplace Conduct & Culture",
            desc: "We cultivate a safe, inclusive, and professional environment free from discrimination and harassment. We champion equal opportunity and ensure that merit is the only driver for growth at enfycon.",
            image: "/images/ethics/culture-human.png"
        },
        {
            id: "assets",
            title: "3. Protection of Assets & Data",
            desc: "Every employee is a custodian of enfycon's physical and digital assets. We prioritize cybersecurity and data privacy, maintaining the absolute confidentiality of client and company information.",
            image: "/images/ethics/security-human.png"
        },
        {
            id: "ip",
            title: "4. Intellectual Property & Technology Use",
            desc: "Innovation is our currency. We respect intellectual property rights and ensure that all work products, software, and tools are used ethically and in compliance with global standards.",
            image: "/images/ethics/ip-human.png"
        },
        {
            id: "business",
            title: "5. External & Business Ethics",
            desc: "We interact with governments, partners, and vendors with radical transparency. We choose our associates based on merit and ethical alignment, ensuring fair competition at all times.",
            image: "/images/ethics/external-human.png"
        },
        {
            id: "legal",
            title: "6. Legal & Regulatory Compliance",
            desc: "We adhere strictly to anti-bribery and anti-corruption laws. Our financial integrity is maintained through accurate reporting and a strict policy against unethical gifts or influence.",
            image: "/images/ethics/legal-human.png"
        },
        {
            id: "conflict",
            title: "7. Conflict of Interest",
            desc: "Transparency is key. Employees must disclose any personal interests that could potentially conflict with their professional duties, ensuring every decision is made in enfycon’s best interest.",
            image: "/images/ethics/conflict-human.png"
        },
        {
            id: "reporting",
            title: "8. Reporting & Enforcement",
            desc: "We encourage a 'Speak Up' culture. All reports are handled with absolute confidentiality. Violations are investigated thoroughly, and non-retaliation is a fundamental guarantee.",
            image: "/images/ethics/reporting-human.png"
        },
        {
            id: "leadership",
            title: "9. Leadership Responsibility",
            desc: "Our leaders are the primary guardians of this Code. They lead by ethical example, fostering a culture of accountability and providing guidance on complex ethical dilemmas.",
            image: "/images/ethics/leadership-human.png"
        },
        {
            id: "social",
            title: "10. Social & Environmental Responsibility",
            desc: "We view technology as a force for good. We are committed to sustainable practices that minimize our footprint and contributing positively to the communities where we operate.",
            image: "/images/ethics/social-human.png"
        }
    ];

    return (
        <div className="ethics-page-wrapper">
            <SchemaMarkup schema={getUnifiedSchema(ETHICS_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />

                        {/* 1. Immersive Human-Centric Hero */}
                        <section className="ethics-hero-section p-relative overflow-hidden" style={{
                            height: "90vh",
                            minHeight: "750px",
                            display: "flex",
                            alignItems: "center",
                            background: "#020828"
                        }}>
                            <div className="hero-bg-image" style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                backgroundImage: "url('/images/ethics/hero-human.png')",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                opacity: 0.6,
                                filter: "brightness(0.8)"
                            }}></div>

                            <div className="container p-relative" style={{ zIndex: 10 }}>
                                <div className="row">
                                    <div className="col-lg-10">
                                        <div className="ethics-hero-content">
                                            <h6 className="subtitle mb-20" style={{
                                                color: "#fff",
                                                background: "rgba(67, 97, 238, 0.4)",
                                                padding: "8px 20px",
                                                borderRadius: "30px",
                                                display: "inline-block",
                                                textTransform: "uppercase",
                                                fontSize: "14px",
                                                fontWeight: "700",
                                                backdropFilter: "blur(10px)",
                                                border: "1px solid rgba(255,255,255,0.2)"
                                            }}>People-First Integrity</h6>
                                            <h1 className="title mb-30" style={{
                                                fontSize: "clamp(54px, 8vw, 90px)",
                                                fontWeight: "900",
                                                lineHeight: "1",
                                                color: "#ffffff",
                                                letterSpacing: "-2px"
                                            }}>Code of Business <br /> Conduct & <span style={{ color: "#4361ee" }}>Ethics</span></h1>
                                            <p className="desc mb-45" style={{
                                                fontSize: "20px",
                                                maxWidth: "700px",
                                                color: "rgba(255,255,255,0.9)",
                                                lineHeight: "1.6",
                                                fontWeight: "400"
                                            }}>
                                                At enfycon, our Code of Ethics isn't just a document; it's a promise to our people,
                                                our partners, and the world to uphold the highest standards of professional and moral excellence.
                                            </p>
                                            <PrintButton pdfUrl="/data/code-of-ethics.pdf" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 2. Official C.A.T.C.H Values */}
                        <section className="catch-values-section section-gap" style={{ padding: "120px 0", background: "#fbfbfb" }}>
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-lg-8 text-center mb-70">
                                        <div className="tj-sec-heading h-style">
                                            <h2 className="title" style={{ color: "#0c1e21", fontWeight: "900", fontSize: "48px" }}>The C.A.T.C.H. Pillars</h2>
                                            <p className="desc" style={{ fontSize: "18px", color: "#666" }}>These five core values define the heartbeat of enfycon's culture and our commitment to the global community.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-4 justify-content-center">
                                    {catchValues.map((value, idx) => (
                                        <div key={idx} className="col-lg-4 col-md-6">
                                            <div className="catch-card-new p-5" style={{
                                                background: "#fff",
                                                borderRadius: "30px",
                                                height: "100%",
                                                border: "1px solid rgba(0,0,0,0.04)",
                                                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                                                boxShadow: "0 20px 40px rgba(0,0,0,0.03)",
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "center",
                                                textAlign: "center"
                                            }}>
                                                <div className="icon mb-30" style={{
                                                    width: "80px",
                                                    height: "80px",
                                                    background: "linear-gradient(135deg, #4361ee 0%, #3f37c9 100%)",
                                                    borderRadius: "20px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    fontSize: "32px",
                                                    color: "#fff",
                                                    boxShadow: "0 10px 20px rgba(67, 97, 238, 0.2)"
                                                }}>
                                                    <i className={value.icon}></i>
                                                </div>
                                                <h4 className="title mb-20" style={{ color: "#0c1e21", fontWeight: "800", fontSize: "24px" }}>{value.title}</h4>
                                                <p className="desc mb-0" style={{ color: "#555", lineHeight: "1.7", fontSize: "16px" }}>{value.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* 3. The 10 Sections of Ethics (Human-Centric Cards) */}
                        <section className="ethics-standards-section section-gap" style={{ padding: "120px 0" }}>
                            <div className="container">
                                <div className="row align-items-end mb-80">
                                    <div className="col-lg-6">
                                        <div className="tj-sec-heading h-style">
                                            <h2 className="title" style={{ color: "#0c1e21", fontWeight: "900", fontSize: "48px" }}>Ethical Standards</h2>
                                            <p className="desc" style={{ fontSize: "18px" }}>Comprehensive guidelines governing our conduct, assets, and global interactions.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 text-lg-end">
                                        <span style={{ fontSize: "14px", fontWeight: "800", color: "#4361ee", textTransform: "uppercase", letterSpacing: "2px", borderBottom: "2px solid #4361ee", paddingBottom: "5px" }}>Official Directive v2026.1</span>
                                    </div>
                                </div>

                                <div className="row g-5">
                                    {ethicsSections.map((section, idx) => (
                                        <div key={idx} className="col-lg-6">
                                            <div className="ethics-standard-item p-4 p-md-5" style={{
                                                background: "#fff",
                                                borderRadius: "40px",
                                                border: "1px solid #f0f0f0",
                                                height: "100%",
                                                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                                                overflow: "hidden",
                                                position: "relative"
                                            }}>
                                                <div className="row align-items-center">
                                                    {section.image && (
                                                        <div className="col-md-5 mb-4 mb-md-0">
                                                            <div className="img-box" style={{
                                                                borderRadius: "20px",
                                                                overflow: "hidden",
                                                                height: "220px",
                                                                boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                                                            }}>
                                                                <img src={section.image} alt={section.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className={section.image ? "col-md-7" : "col-12"}>
                                                        <div className="content-box">
                                                            {!section.image && section.icon && (
                                                                <div className="icon mb-15" style={{ fontSize: "24px", color: "#4361ee" }}>
                                                                    <i className={section.icon}></i>
                                                                </div>
                                                            )}
                                                            <h4 className="title mb-20" style={{ color: "#0c1e21", fontWeight: "800", fontSize: "22px" }}>{section.title}</h4>
                                                            <p className="desc mb-0" style={{ color: "#444", fontSize: "16px", lineHeight: "1.8" }}>{section.desc}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* 4. Commitment Footer */}
                        <section className="ethics-commit-section" style={{
                            padding: "100px 0",
                            background: "linear-gradient(rgba(12, 30, 33, 0.95), rgba(12, 30, 33, 0.95)), url('/images/ethics/hero-human.png')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            color: "#fff",
                            textAlign: "center"
                        }}>
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-lg-8">
                                        <h2 className="title mb-30" style={{ fontWeight: "900", fontSize: "40px" }}>A Pledge to Integrity</h2>
                                        <p className="desc mb-45" style={{ fontSize: "20px", opacity: 0.8, lineHeight: "1.7" }}>
                                            Every member of the enfycon family is unified by these principles.
                                            We lead with honesty, act with transparency, and prioritize ethics over profit—every single day.
                                        </p>
                                        <div className="d-flex flex-wrap justify-content-center gap-4">
                                            <div className="contact-info d-flex align-items-center gap-3">
                                                <i className="fa-solid fa-envelope" style={{ color: "#4361ee" }}></i>
                                                <span>office@enfycon.com</span>
                                            </div>
                                            <div className="contact-info d-flex align-items-center gap-3">
                                                <i className="fa-solid fa-phone" style={{ color: "#4361ee" }}></i>
                                                <span>+1 (201) 201-7078</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
};

export default CodeOfEthicsPage;
