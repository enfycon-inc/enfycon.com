"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

const GccCallToAction = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".risk-card", {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.15,
      scrollTrigger: { trigger: ".risk-grid", start: "top 85%" }
    });

    gsap.from(".cta-hero-block", {
      y: 60, opacity: 0, duration: 1.2,
      scrollTrigger: { trigger: ".cta-hero-block", start: "top 85%" }
    });

    gsap.from(".office-location", {
      y: 30, opacity: 0, duration: 0.7, stagger: 0.1,
      scrollTrigger: { trigger: ".offices-row", start: "top 85%" }
    });
  }, { scope: containerRef });

  const risks = [
    {
      icon: "📈",
      color: "#4361ee",
      title: "Market Risk",
      subtitle: "Mitigated",
      desc: "Mitigated through phased leasing, diversified client profiles (GCCs, SMEs, startups), and strong alignment with Tier-2 GCC demand trends.",
    },
    {
      icon: "⚡",
      color: "#059669",
      title: "Operational Risk",
      subtitle: "Mitigated",
      desc: "Mitigated through redundant connectivity, UPS and generator backup, SLA-driven service delivery, and strong facility management protocols.",
    },
    {
      icon: "💰",
      color: "#f59e0b",
      title: "Financial / Regulatory Risk",
      subtitle: "Managed",
      desc: "Managed through conservative occupancy assumptions, staged CAPEX deployment over 12 months, and continuous compliance oversight.",
    },
    {
      icon: "🌟",
      color: "#7c3aed",
      title: "Strategic Impact",
      subtitle: "Positive",
      desc: "Creates jobs, attracts foreign investment, strengthens the tech ecosystem, and positions Bhubaneswar as Eastern India's IT powerhouse.",
    },
  ];

  const offices = [
    { country: "USA", city: "Texas", detail: "Flower Mound, TX — Headquarters", flag: "🇺🇸" },
    { country: "USA", city: "Ohio", detail: "USA Operations Center", flag: "🇺🇸" },
    { country: "USA", city: "Delaware", detail: "USA Legal & Corporate", flag: "🇺🇸" },
    { country: "INDIA", city: "Bhubaneswar", detail: "Infocity / OCAC Tower — ODC", flag: "🇮🇳" },
    { country: "INDIA", city: "Hyderabad", detail: "Telangana Regional Hub", flag: "🇮🇳" },
  ];

  return (
    <section ref={containerRef} className="gcc-cta-section">

      {/* Risk Mitigation Section */}
      <div className="risk-section">
        <div className="risk-header">
          <div className="risk-kicker">Risk Mitigation — Pages 16–17</div>
          <h2 className="risk-title">Strategic Resilience Framework</h2>
          <p className="risk-subtitle">
            Every business venture carries risk. enfycon's risk framework categorizes concerns across market, 
            operational, financial, regulatory, and technology dimensions — then pairs each with practical mitigation strategies.
          </p>
        </div>

        <div className="risk-grid">
          {risks.map((r, i) => (
            <div key={i} className="risk-card" style={{ "--risk-color": r.color }}>
              <div className="rcard-top">
                <div className="rcard-icon">{r.icon}</div>
                <span className="rcard-status">{r.subtitle}</span>
              </div>
              <h4 className="rcard-title">{r.title}</h4>
              <p className="rcard-desc">{r.desc}</p>
              <div className="rcard-bar">
                <div className="rbar-fill" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Conclusion / CTA Block */}
      <div className="cta-hero-section">
        <div className="cta-hero-block">
          <div className="cta-hero-left">
            <div className="cta-hero-badge">
              <span className="chb-dot" />
              Conclusion — Page 17: Partner With Us
            </div>
            <h2 className="cta-hero-title">
              Architecting<br />
              <span className="cta-hero-highlight">GCC Success</span><br />
              Together.
            </h2>
            <p className="cta-hero-desc">
              enfycon's proposed coworking space is designed to be a first-mover, enterprise-grade GCC
              enablement platform for Bhubaneswar. It combines the company's core capabilities in AI,
              cybersecurity, and IT staffing with a premium workspace model tailored for global enterprises.
            </p>
            <p className="cta-hero-desc">
              With OCAC's support, the initiative can create a powerful demonstration project for Odisha — 
              one that catalyzes job creation, attracts investment, and establishes a new benchmark.
            </p>
            <div className="cta-hero-actions">
              <Link href="/contact-us" className="cta-btn-prim">Start a Conversation</Link>
              <a href="mailto:GCC@ENFYCON.COM" className="cta-btn-sec">GCC@ENFYCON.COM</a>
            </div>
            <div className="cta-contact-info">
              <a href="tel:+916743513070" className="cci-item">
                <span className="cci-icon">📞</span>
                +91 67435 13070
              </a>
              <span className="cci-sep">·</span>
              <a href="https://enfycon.com" className="cci-item">
                <span className="cci-icon">🌐</span>
                www.enfycon.com
              </a>
            </div>
          </div>

          <div className="cta-hero-right">
            <div className="cta-img-wrap">
              <img
                src="/images/gcc/enfycon-room.jpg"
                alt="enfycon Premium Office Space"
                className="cta-img"
              />
              <div className="cta-img-float">
                <div className="cif-icon">🏆</div>
                <div>
                  <div className="cif-title">First-Mover Advantage</div>
                  <div className="cif-sub">Enterprise-Grade GCC Platform</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Office Locations Footer Section */}
      <div className="offices-section">
        <div className="offices-header">
          <div className="oh-kicker">Our Global Presence</div>
          <h3 className="oh-title">Texas · Ohio · Delaware · Bhubaneswar · Hyderabad</h3>
          <p className="oh-sub">
            enfycon Inc. (USA) & enfycon India Private Limited — operating across two continents.
          </p>
        </div>

        <div className="offices-row">
          {offices.map((off, i) => (
            <div key={i} className="office-location">
              <div className="ol-flag">{off.flag}</div>
              <div className="ol-country">{off.country}</div>
              <div className="ol-city">{off.city}</div>
              <div className="ol-detail">{off.detail}</div>
            </div>
          ))}
        </div>

        <div className="offices-footer-cta">
          <Link href="/contact-us" className="ofc-btn">
            Discuss Your GCC Journey →
          </Link>
        </div>
      </div>

      <style jsx>{`
        .gcc-cta-section {
          background: #fff;
          overflow: hidden;
        }
        /* Risk Section */
        .risk-section {
          background: #f8fafc;
          padding: 6rem 2rem;
          border-top: 1px solid #e2e8f0;
        }
        .risk-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 4rem;
        }
        .risk-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .risk-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 900;
          color: #020828;
          margin-bottom: 1rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .risk-subtitle {
          font-size: 1.05rem;
          color: #64748b;
          line-height: 1.75;
          max-width: 680px;
          margin: 0 auto;
        }
        .risk-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .risk-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          cursor: default;
        }
        .risk-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(2,8,40,0.1);
          border-color: var(--risk-color, #4361ee);
        }
        .rcard-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.2rem;
        }
        .rcard-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.08));
        }
        .rcard-status {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--risk-color, #4361ee);
          background: rgba(67,97,238,0.08);
          padding: 0.25rem 0.7rem;
          border-radius: 50px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .rcard-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
        }
        .rcard-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.65;
          margin-bottom: 1.5rem;
        }
        .rcard-bar {
          height: 4px;
          background: #e2e8f0;
          border-radius: 2px;
          overflow: hidden;
        }
        .rbar-fill {
          height: 100%;
          width: 85%;
          background: var(--risk-color, #4361ee);
          border-radius: 2px;
          transition: width 0.8s ease;
        }
        /* CTA Hero */
        .cta-hero-section {
          background: linear-gradient(135deg, #020828 0%, #0a1628 60%, #0d2044 100%);
          position: relative;
          overflow: hidden;
        }
        .cta-hero-section::before {
          content: '';
          position: absolute;
          top: -20%;
          left: -10%;
          width: 700px;
          height: 700px;
          background: radial-gradient(circle, rgba(67,97,238,0.15) 0%, transparent 65%);
          pointer-events: none;
        }
        .cta-hero-section::after {
          content: '';
          position: absolute;
          bottom: -20%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(76,201,240,0.1) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-hero-block {
          max-width: 1400px;
          margin: 0 auto;
          padding: 8rem 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .cta-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(67,97,238,0.15);
          border: 1px solid rgba(67,97,238,0.3);
          color: #4cc9f0;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.5rem 1.2rem;
          border-radius: 50px;
          margin-bottom: 2rem;
        }
        .chb-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4cc9f0;
          animation: pulse-dot 2s infinite;
          flex-shrink: 0;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
        .cta-hero-title {
          font-size: clamp(3rem, 5vw, 4.5rem);
          font-weight: 900;
          color: #fff;
          line-height: 1.08;
          margin-bottom: 2rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .cta-hero-highlight {
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .cta-hero-desc {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.72);
          line-height: 1.75;
          margin-bottom: 1.5rem;
        }
        .cta-hero-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .cta-btn-prim {
          padding: 1rem 2.2rem;
          background: linear-gradient(135deg, #4361ee, #3a56de);
          color: white;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(67,97,238,0.4);
        }
        .cta-btn-prim:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(67,97,238,0.5);
          color: white;
        }
        .cta-btn-sec {
          padding: 1rem 2rem;
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.85);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .cta-btn-sec:hover {
          background: rgba(255,255,255,0.1);
          color: #fff;
          border-color: rgba(255,255,255,0.3);
        }
        .cta-contact-info {
          display: flex;
          align-items: center;
          gap: 1rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 1.5rem;
        }
        .cci-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .cci-item:hover {
          color: #4cc9f0;
        }
        .cci-icon {
          font-size: 1rem;
        }
        .cci-sep {
          color: rgba(255,255,255,0.2);
        }
        /* CTA Right Image */
        .cta-hero-right {
          position: relative;
        }
        .cta-img-wrap {
          position: relative;
        }
        .cta-img {
          width: 100%;
          border-radius: 30px;
          object-fit: cover;
          aspect-ratio: 4/3;
          display: block;
          box-shadow: 0 50px 100px rgba(0,0,0,0.5);
        }
        .cta-img-float {
          position: absolute;
          bottom: 1.5rem;
          left: 1.5rem;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 1rem 1.4rem;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }
        .cif-icon {
          font-size: 2rem;
        }
        .cif-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: white;
        }
        .cif-sub {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.7);
          font-weight: 600;
        }
        /* Offices Section */
        .offices-section {
          background: #f8fafc;
          padding: 5rem 2rem;
          border-top: 1px solid #e2e8f0;
          text-align: center;
        }
        .offices-header {
          max-width: 700px;
          margin: 0 auto 3.5rem;
        }
        .oh-kicker {
          font-size: 0.78rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 0.8rem;
        }
        .oh-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .oh-sub {
          font-size: 0.95rem;
          color: #64748b;
          margin: 0;
        }
        .offices-row {
          max-width: 1100px;
          margin: 0 auto 3rem;
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .office-location {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem 1.8rem;
          text-align: center;
          min-width: 160px;
          flex: 1;
          max-width: 200px;
          transition: all 0.4s ease;
          cursor: default;
        }
        .office-location:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(67,97,238,0.1);
          border-color: rgba(67,97,238,0.2);
        }
        .ol-flag {
          font-size: 2rem;
          margin-bottom: 0.8rem;
        }
        .ol-country {
          font-size: 0.7rem;
          font-weight: 800;
          color: #4361ee;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 0.3rem;
        }
        .ol-city {
          font-size: 1.2rem;
          font-weight: 900;
          color: #020828;
          margin-bottom: 0.3rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .ol-detail {
          font-size: 0.72rem;
          color: #94a3b8;
          font-weight: 600;
          line-height: 1.4;
        }
        .offices-footer-cta {
          margin-top: 1rem;
        }
        .ofc-btn {
          display: inline-block;
          padding: 1rem 2.5rem;
          background: linear-gradient(135deg, #4361ee, #3a56de);
          color: white;
          border-radius: 12px;
          font-weight: 800;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(67,97,238,0.35);
        }
        .ofc-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(67,97,238,0.45);
          color: white;
        }
        @media (max-width: 1199px) {
          .risk-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 991px) {
          .cta-hero-block { grid-template-columns: 1fr; gap: 4rem; padding: 5rem 2rem; }
          .risk-grid { grid-template-columns: repeat(2, 1fr); }
          .offices-row { gap: 1rem; }
          .office-location { min-width: 140px; }
        }
        @media (max-width: 575px) {
          .risk-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default GccCallToAction;
