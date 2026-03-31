"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccMarket = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".market-header-wrap", {
      y: 40, opacity: 0, duration: 1,
      scrollTrigger: { trigger: ".market-header-wrap", start: "top 85%" }
    });

    gsap.from(".market-compare-table", {
      y: 40, opacity: 0, duration: 1,
      scrollTrigger: { trigger: ".market-compare-table", start: "top 85%" }
    });

    gsap.from(".target-segment-card", {
      y: 50, opacity: 0, duration: 0.9, stagger: 0.15,
      scrollTrigger: { trigger: ".target-segments-grid", start: "top 85%" }
    });

    gsap.from(".market-stat-item", {
      scale: 0.8, opacity: 0, duration: 0.7, stagger: 0.1,
      scrollTrigger: { trigger: ".market-stats-band", start: "top 85%" }
    });
  }, { scope: containerRef });

  const competitorData = [
    { provider: "Local Coworking / SME Operators", offering: "Basic desks, internet, meeting rooms, café support", readiness: "Low", rLevel: 1 },
    { provider: "Managed Office Brands", offering: "Flexible office suites and standard amenities", readiness: "Moderate", rLevel: 2 },
    { provider: "enfycon Platform", offering: "Premium workspace + Cybersecurity + Managed IT + Talent Services", readiness: "High", rLevel: 3 },
  ];

  const segments = [
    {
      icon: "💻",
      tag: "PRIMARY",
      title: "Enterprise IT GCCs",
      desc: "Software development, QA testing, and digital transformation teams for Fortune 500 companies seeking Bhubaneswar's deep engineering talent pool.",
      features: ["Dedicated secure zones", "Enterprise AV setup", "Scalable team buildouts"],
    },
    {
      icon: "🔬",
      tag: "PRIMARY",
      title: "R&D & Innovation Hubs",
      desc: "Product development and research teams in tech, pharma, and manufacturing that value proximity to IITs, NITs, IIIT, and growing research ecosystems.",
      features: ["Lab-grade connectivity", "IP protection frameworks", "University partnerships"],
    },
    {
      icon: "🌍",
      tag: "SECONDARY",
      title: "Global Support Hubs",
      desc: "Multi-lingual consumer support, cross-border operations, and shared services units establishing their first India offshore base.",
      features: ["Multi-lingual infrastructure", "24/7 operations support", "Compliance advisory"],
    },
    {
      icon: "🏢",
      tag: "SECONDARY",
      title: "Local Firms & SMEs",
      desc: "Companies needing professional, secure, and flexible office presence without the burden of managing real estate or IT infrastructure independently.",
      features: ["Hot desk & cabin options", "Virtual office services", "Pay-per-use IT support"],
    },
  ];

  const marketStats = [
    { val: "800,000", unit: "sq. ft.", label: "Current Total Inventory" },
    { val: "18–22%", unit: "CAGR", label: "5-Year Market Growth Rate" },
    { val: "₹0", unit: "Capex for Clients", label: "Zero Setup Overhead" },
    { val: "80K–220K", unit: "sq. ft.", label: "Organized Coworking Market" },
  ];

  return (
    <section ref={containerRef} className="gcc-market-section">

      {/* Hero Header — Navy BG */}
      <div className="market-hero-bg">
        <div className="market-header-wrap">
          <div className="mh-kicker">Market Analysis — Pages 11–12</div>
          <h2 className="mh-title">
            The GCC Opportunity:<br />
            <span className="mh-highlight">Fueling Demand for Flexible Workspaces</span>
          </h2>
          <p className="mh-subtitle">
            A rigorous analysis of Bhubaneswar's coworking market reveals compelling evidence of strong, sustainable demand 
            — with a critical enterprise gap that enfycon is uniquely equipped to fill.
          </p>
        </div>

        {/* Stats Band */}
        <div className="market-stats-band">
          {marketStats.map((s, i) => (
            <div key={i} className="market-stat-item">
              <div className="msi-val">{s.val} <span className="msi-unit">{s.unit}</span></div>
              <div className="msi-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Competitive Landscape Table */}
      <div className="market-compare-section">
        <div className="mcs-header">
          <div className="mcs-kicker">Competitive Landscape in Bhubaneswar</div>
          <h3 className="mcs-title">Where enfycon Stands Apart</h3>
          <p className="mcs-sub">No existing player offers the combination of premium workspace, enterprise cybersecurity, managed IT, and integrated talent solutions.</p>
        </div>

        <div className="market-compare-table">
          <div className="mct-header-row">
            <div>Provider Type</div>
            <div>Typical Offering</div>
            <div>Enterprise GCC Readiness</div>
          </div>
          {competitorData.map((row, i) => (
            <div key={i} className={`mct-row ${row.rLevel === 3 ? "mct-row-highlight" : ""}`}>
              <div className="mct-provider">
                {row.rLevel === 3 && <span className="provider-badge">✦ enfycon</span>}
                {row.rLevel !== 3 && row.provider}
              </div>
              <div className="mct-offering">{row.offering}</div>
              <div className="mct-readiness">
                <div className="readiness-bar">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <div key={j} className={`bar-segment ${j < row.rLevel ? "active" : ""}`} />
                  ))}
                </div>
                <span className={`readiness-label level-${row.rLevel}`}>{row.readiness}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Segments */}
      <div className="target-market-section">
        <div className="tms-header">
          <div className="tms-kicker">Target Market — Page 12</div>
          <h3 className="tms-title">Upcoming GCCs & Tech Startups</h3>
          <p className="tms-sub">
            The primary target market is incoming GCCs and offshore arms of multinational corporations seeking technology, R&D, analytics, and back-office functions in India.
          </p>
        </div>

        <div className="target-segments-grid">
          {segments.map((seg, i) => (
            <div key={i} className="target-segment-card">
              <div className="tsc-top">
                <div className="tsc-icon">{seg.icon}</div>
                <span className="tsc-tag">{seg.tag}</span>
              </div>
              <h4 className="tsc-title">{seg.title}</h4>
              <p className="tsc-desc">{seg.desc}</p>
              <ul className="tsc-features">
                {seg.features.map((f, fi) => (
                  <li key={fi}>
                    <span className="feature-dot" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .gcc-market-section {
          background: #fff;
          overflow: hidden;
        }
        /* Hero BG */
        .market-hero-bg {
          background: linear-gradient(135deg, #020828 0%, #0a1628 60%, #0d2044 100%);
          padding: 6rem 2rem 4rem;
          position: relative;
          overflow: hidden;
        }
        .market-hero-bg::before {
          content: '';
          position: absolute;
          top: -20%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(67,97,238,0.15) 0%, transparent 65%);
          pointer-events: none;
        }
        .market-header-wrap {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
          z-index: 1;
        }
        .mh-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4cc9f0;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
        }
        .mh-title {
          font-size: clamp(2.2rem, 4.5vw, 3.5rem);
          font-weight: 900;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .mh-highlight {
          color: #4cc9f0;
        }
        .mh-subtitle {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.72);
          line-height: 1.75;
          max-width: 720px;
          margin: 0 auto;
        }
        /* Stats Band */
        .market-stats-band {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          position: relative;
          z-index: 1;
        }
        .market-stat-item {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 1.8rem 1.5rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        .market-stat-item:hover {
          background: rgba(67,97,238,0.15);
          border-color: rgba(67,97,238,0.3);
        }
        .msi-val {
          font-size: 1.8rem;
          font-weight: 900;
          color: #fff;
          line-height: 1;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .msi-unit {
          font-size: 1rem;
          color: #4cc9f0;
          font-weight: 700;
        }
        .msi-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.55);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 0.4rem;
        }
        /* Compare Section */
        .market-compare-section {
          padding: 5rem 2rem;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }
        .mcs-header {
          max-width: 700px;
          margin: 0 auto 3rem;
          text-align: center;
        }
        .mcs-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 0.8rem;
        }
        .mcs-title {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #020828;
          margin-bottom: 1rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .mcs-sub {
          font-size: 1rem;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }
        /* Table */
        .market-compare-table {
          max-width: 1100px;
          margin: 0 auto;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 20px 60px rgba(2,8,40,0.06);
        }
        .mct-header-row {
          display: grid;
          grid-template-columns: 2fr 3fr 1.5fr;
          padding: 1.2rem 2rem;
          background: #020828;
          gap: 1.5rem;
          font-size: 0.75rem;
          font-weight: 800;
          color: rgba(255,255,255,0.6);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .mct-row {
          display: grid;
          grid-template-columns: 2fr 3fr 1.5fr;
          padding: 1.5rem 2rem;
          gap: 1.5rem;
          border-top: 1px solid #f1f5f9;
          align-items: center;
          transition: background 0.3s ease;
        }
        .mct-row:hover {
          background: #f8faff;
        }
        .mct-row-highlight {
          background: linear-gradient(135deg, #eef2ff, #f0f9ff);
          border: 2px solid rgba(67,97,238,0.2) !important;
          position: relative;
        }
        .mct-row-highlight:hover {
          background: linear-gradient(135deg, #e8eeff, #e8f5ff);
        }
        .mct-provider {
          font-size: 0.95rem;
          font-weight: 700;
          color: #020828;
        }
        .provider-badge {
          display: inline-block;
          background: linear-gradient(135deg, #4361ee, #3a56de);
          color: white;
          padding: 0.3rem 0.9rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .mct-offering {
          font-size: 0.9rem;
          color: #64748b;
          line-height: 1.5;
        }
        .mct-row-highlight .mct-offering {
          color: #334155;
          font-weight: 600;
        }
        .mct-readiness {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .readiness-bar {
          display: flex;
          gap: 4px;
        }
        .bar-segment {
          height: 6px;
          flex: 1;
          border-radius: 3px;
          background: #e2e8f0;
          transition: background 0.3s ease;
        }
        .bar-segment.active {
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
        }
        .readiness-label {
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .level-1 .readiness-label, .readiness-label.level-1 { color: #94a3b8; }
        .level-2 .readiness-label, .readiness-label.level-2 { color: #f59e0b; }
        .level-3 .readiness-label, .readiness-label.level-3 { color: #4361ee; }

        /* Target Market */
        .target-market-section {
          padding: 5rem 2rem;
          background: #fff;
        }
        .tms-header {
          max-width: 700px;
          margin: 0 auto 3.5rem;
          text-align: center;
        }
        .tms-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 0.8rem;
        }
        .tms-title {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #020828;
          margin-bottom: 1rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .tms-sub {
          font-size: 1rem;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }
        .target-segments-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .target-segment-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .target-segment-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
          transform: scaleX(0);
          transition: transform 0.4s ease;
          transform-origin: left;
        }
        .target-segment-card:hover::before {
          transform: scaleX(1);
        }
        .target-segment-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(67,97,238,0.1);
          border-color: rgba(67,97,238,0.2);
          background: #fff;
        }
        .tsc-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        .tsc-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.08));
        }
        .tsc-tag {
          font-size: 0.68rem;
          font-weight: 800;
          color: #4361ee;
          background: rgba(67,97,238,0.1);
          padding: 0.25rem 0.7rem;
          border-radius: 50px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .tsc-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
          letter-spacing: -0.01em;
        }
        .tsc-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.65;
          margin-bottom: 1.5rem;
        }
        .tsc-features {
          list-style: none;
          padding: 0;
          margin: 0;
          border-top: 1px solid #e2e8f0;
          padding-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .tsc-features li {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.82rem;
          color: #475569;
          font-weight: 600;
        }
        .feature-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4361ee;
          flex-shrink: 0;
        }
        @media (max-width: 1199px) {
          .target-segments-grid { grid-template-columns: repeat(2, 1fr); }
          .market-stats-band { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 767px) {
          .target-segments-grid { grid-template-columns: 1fr; }
          .market-stats-band { grid-template-columns: repeat(2, 1fr); }
          .mct-header-row, .mct-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default GccMarket;
