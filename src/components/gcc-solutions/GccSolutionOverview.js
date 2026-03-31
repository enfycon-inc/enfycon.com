"use client";
import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccSolutionOverview = () => {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".sol-header", {
      y: 50, opacity: 0, duration: 1,
      scrollTrigger: { trigger: ".sol-header", start: "top 85%" }
    });

    gsap.from(".sol-infra-item", {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.15,
      scrollTrigger: { trigger: ".sol-infra-list", start: "top 85%" }
    });

    gsap.from(".sol-img-panel", {
      x: 60, opacity: 0, duration: 1.2,
      scrollTrigger: { trigger: ".sol-split-row", start: "top 80%" }
    });
  }, { scope: containerRef });

  const tabs = [
    {
      key: "workspace",
      label: "Workspace Infrastructure",
      icon: "🏢",
      subtitle: "Page 13 · Premium Layouts",
      img: "/images/gcc/workspace-premium.png",
      body: "Architected for high-performance scale — the 40,000 sq. ft. facility features premium office suites, collaboration zones, meeting rooms, private cabins, and flexible layouts that can support any client size and operating model.",
      features: [
        { title: "Flexible Memberships", desc: "Daily, monthly, and long-term private office plans" },
        { title: "Premium Meeting Rooms", desc: "Enterprise AV, smart boards, remote collaboration readiness" },
        { title: "Collaboration Lounges", desc: "Open innovation zones designed for creative teamwork" },
        { title: "Wellness Zones", desc: "Prayer room, pantry zones, and gender-inclusive facilities" },
        { title: "Strategic Location", desc: "Mancheswar and Chandrashekharpur–Infocity corridor" },
      ],
    },
    {
      key: "tech",
      label: "Technology Layer",
      icon: "🔌",
      subtitle: "Page 14 · Core Connectivity",
      img: "/images/gcc/tech-infrastructure.png",
      body: "Integrated enterprise systems featuring Wi-Fi 6, VLAN isolation, 99.9% uptime SLAs, and AI-driven BMS automation. Built to Day-1-ready international enterprise standards for government and Fortune 500 clients.",
      features: [
        { title: "Wi-Fi 6 / VLAN Isolation", desc: "Secure centrally managed network fabric" },
        { title: "99.9% Uptime SLA", desc: "Dedicated leased line with redundant fiber backup" },
        { title: "Enterprise AV", desc: "Smart boards in all meeting spaces" },
        { title: "BMS Dashboard", desc: "HVAC, lighting automation, power backup, generator support" },
        { title: "AI & IoT Security", desc: "Face recognition, attendance systems, visitor management" },
      ],
    },
    {
      key: "talent",
      label: "Talent Layer",
      icon: "👥",
      subtitle: "Page 13 · Integrated Ecosystem",
      img: "/images/gcc/talent-team.png",
      body: "A specialist talent engine that connects top-tier technology professionals with organizations, making enfycon uniquely positioned to support GCC operations from day one. Backed by proximity to IIT, NIT, IIIT, and hundreds of engineering colleges.",
      features: [
        { title: "Hiring-as-a-Service", desc: "Rapid team buildout and onboarding programs" },
        { title: "Governance Support", desc: "Local compliance and regulatory oversight" },
        { title: "Community Events", desc: "GCC readiness forums and leadership workshops" },
        { title: "Innovation Workshops", desc: "Hiring drives and talent sourcing initiatives" },
        { title: "Continuous Staffing", desc: "Workforce management and team integration support" },
      ],
    },
  ];

  const active = tabs[activeTab];

  return (
    <section ref={containerRef} className="gcc-sol-section" id="gcc-overview">
      <div className="sol-header">
        <div className="sol-kicker">Proposed Solution Overview — Pages 13–14</div>
        <h2 className="sol-title">
          Unified Enablement Layers:<br />
          <span className="sol-highlight">Three Dimensions of GCC Success</span>
        </h2>
        <p className="sol-subtitle">
          enfycon's plug-and-play coworking space is not just a real estate offering.
          It is a comprehensive GCC enablement platform that integrates workspace, technology, and talent into one seamless model.
        </p>
      </div>

      {/* Tab Selector */}
      <div className="sol-tabs">
        {tabs.map((tab, i) => (
          <button key={i} className={`sol-tab ${activeTab === i ? "active" : ""}`} onClick={() => setActiveTab(i)}>
            <span className="stab-icon">{tab.icon}</span>
            <span className="stab-label">{tab.label}</span>
            <span className="stab-sub">{tab.subtitle}</span>
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="sol-split-row">
        <div className="sol-img-panel">
          <img src={active.img} alt={active.label} className="sol-panel-img" key={active.key} />
          <div className="sol-img-overlay" />
          <div className="sol-img-badge">
            <span className="sib-icon">{active.icon}</span>
            <span className="sib-txt">{active.label}</span>
          </div>
        </div>

        <div className="sol-content-panel">
          <div className="scp-subtitle">{active.subtitle}</div>
          <h3 className="scp-title">{active.label}</h3>
          <p className="scp-body">{active.body}</p>

          <div className="sol-infra-list">
            {active.features.map((feat, fi) => (
              <div key={fi} className="sol-infra-item">
                <div className="si-icon">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="#4361ee" strokeWidth="1.5" />
                    <path d="M5 8l2 2 4-4" stroke="#4361ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div className="si-title">{feat.title}</div>
                  <div className="si-desc">{feat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .gcc-sol-section {
          background: #f8fafc;
          position: relative;
          overflow: hidden;
        }
        .sol-header {
          text-align: center;
          padding: 6rem 2rem 4rem;
          max-width: 900px;
          margin: 0 auto;
        }
        .sol-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
        }
        .sol-title {
          font-size: clamp(2.2rem, 4.5vw, 3.5rem);
          font-weight: 900;
          color: #020828;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .sol-highlight {
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .sol-subtitle {
          font-size: 1.05rem;
          color: #64748b;
          line-height: 1.75;
          max-width: 720px;
          margin: 0 auto;
        }
        /* Tabs */
        .sol-tabs {
          display: flex;
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 2rem;
          gap: 1rem;
          border-bottom: 1px solid #e2e8f0;
          background: #fff;
        }
        .sol-tab {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.3rem;
          padding: 1.5rem 2rem;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          border-bottom: 3px solid transparent;
          margin-bottom: -1px;
          text-align: left;
        }
        .sol-tab:hover {
          background: #f8faff;
        }
        .sol-tab.active {
          border-bottom-color: #4361ee;
          background: #f0f4ff;
        }
        .stab-icon {
          font-size: 1.5rem;
          margin-bottom: 0.2rem;
        }
        .stab-label {
          font-size: 1rem;
          font-weight: 800;
          color: #020828;
        }
        .stab-sub {
          font-size: 0.72rem;
          color: #94a3b8;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .sol-tab.active .stab-label {
          color: #4361ee;
        }
        /* Split Row */
        .sol-split-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 600px;
        }
        .sol-img-panel {
          position: relative;
          overflow: hidden;
        }
        .sol-panel-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          min-height: 500px;
          transition: transform 1.5s ease;
        }
        .sol-img-panel:hover .sol-panel-img {
          transform: scale(1.03);
        }
        .sol-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(2,8,40,0.5) 0%, rgba(2,8,40,0.2) 60%, transparent 100%);
        }
        .sol-img-badge {
          position: absolute;
          top: 2rem;
          left: 2rem;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.25);
          padding: 0.8rem 1.4rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .sib-icon {
          font-size: 1.2rem;
        }
        .sib-txt {
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
        }
        /* Content Panel */
        .sol-content-panel {
          background: #020828;
          padding: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.5rem;
        }
        .scp-subtitle {
          font-size: 0.78rem;
          font-weight: 800;
          color: #4cc9f0;
          text-transform: uppercase;
          letter-spacing: 0.15em;
        }
        .scp-title {
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 900;
          color: #fff;
          line-height: 1.15;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
          margin: 0;
        }
        .scp-body {
          font-size: 1rem;
          color: rgba(255,255,255,0.72);
          line-height: 1.75;
          margin: 0;
        }
        /* Infra List */
        .sol-infra-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 1.5rem;
        }
        .sol-infra-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 1rem;
          background: rgba(255,255,255,0.04);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.3s ease;
        }
        .sol-infra-item:hover {
          background: rgba(67,97,238,0.15);
          border-color: rgba(67,97,238,0.3);
        }
        .si-icon {
          margin-top: 2px;
          flex-shrink: 0;
        }
        .si-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 0.2rem;
        }
        .si-desc {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.55);
          font-weight: 500;
        }
        @media (max-width: 991px) {
          .sol-split-row { grid-template-columns: 1fr; }
          .sol-tabs { flex-direction: column; }
          .sol-tab { border-bottom: none; border-left: 3px solid transparent; margin-bottom: 0; }
          .sol-tab.active { border-left-color: #4361ee; border-bottom-color: transparent; }
          .sol-content-panel { padding: 3rem 2rem; }
          .sol-panel-img { min-height: 300px; }
        }
      `}</style>
    </section>
  );
};

export default GccSolutionOverview;
