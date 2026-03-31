"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const GccServices = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".svc-header", {
      y: 40, opacity: 0, duration: 1,
      scrollTrigger: { trigger: ".svc-header", start: "top 85%" }
    });

    gsap.from(".svc-card", {
      y: 50, opacity: 0, duration: 0.8, stagger: 0.12,
      scrollTrigger: { trigger: ".svc-grid", start: "top 85%" }
    });

    gsap.from(".svc-revenue-card", {
      y: 50, opacity: 0, duration: 0.8, stagger: 0.15,
      scrollTrigger: { trigger: ".svc-revenue-row", start: "top 85%" }
    });
  }, { scope: containerRef });

  const services = [
    {
      icon: "🔐",
      color: "#4361ee",
      title: "Managed IT & Cybersecurity",
      subtitle: "Core Infrastructure",
      desc: "SOC services, compliance consulting, endpoint security, network management, and fully managed IT infrastructure woven into the workspace experience from day one.",
      tags: ["SOC Services", "VLAN Isolation", "Endpoint Security"],
    },
    {
      icon: "🌐",
      color: "#4cc9f0",
      title: "Virtual Office Solutions",
      subtitle: "Business Presence",
      desc: "Registration support, mail handling, call answering, and business presence services for companies that need a Bhubaneswar footprint without full physical occupancy.",
      tags: ["Mail Handling", "Local Registration", "Call Answering"],
    },
    {
      icon: "👥",
      color: "#7c3aed",
      title: "Community & Talent Services",
      subtitle: "Human Capital Layer",
      desc: "GCC readiness forums, leadership events, hiring drives, innovation workshops, and integrated talent sourcing support to drive business growth and team excellence.",
      tags: ["Hiring Drives", "GCC Forums", "Innovation Workshops"],
    },
    {
      icon: "📅",
      color: "#059669",
      title: "Flexible Membership Plans",
      subtitle: "Space Access",
      desc: "Daily passes, monthly passes, private cabins, and long-term private office plans designed for dynamic teams, resident companies, and project-based clients.",
      tags: ["Hot Desks", "Private Cabins", "Long-Term Plans"],
    },
  ];

  const revenueStreams = [
    {
      num: "01",
      title: "Membership Revenue",
      subtitle: "Core Recurring Base",
      desc: "Daily passes, monthly plans, private cabins, and long-term office plans providing the foundation of stable, predictable recurring revenue.",
      projection: "Year 1: ₹3.03 Cr",
    },
    {
      num: "02",
      title: "IT & Managed Services",
      subtitle: "Premium Margin Stream",
      desc: "Managed infrastructure, security, support, and consulting services add premium margin and deepen client lock-in — improving EBITDA over time.",
      projection: "18-22% CAGR",
    },
    {
      num: "03",
      title: "Virtual Office & Events",
      subtitle: "Diversified Revenue",
      desc: "Mail handling, registration, community events, and meeting-room bookings diversify revenue sources and expand the serviced client base.",
      projection: "Year 5: ₹8.88 Cr",
    },
  ];

  return (
    <section ref={containerRef} className="gcc-svc-section">

      {/* Section Header */}
      <div className="svc-header">
        <div className="svc-kicker">Integrated Service Ecosystem — Page 14–15</div>
        <h2 className="svc-title">
          Far Beyond Traditional<br />
          <span className="svc-highlight">Coworking</span>
        </h2>
        <p className="svc-subtitle">
          The enfycon coworking space offers a comprehensive suite of services that improves the client experience
          while generating recurring, high-margin revenue. This model combines operational convenience with strategic support.
        </p>
      </div>

      {/* Services Grid */}
      <div className="svc-grid">
        {services.map((svc, i) => (
          <div key={i} className="svc-card" style={{ "--svc-color": svc.color }}>
            <div className="svc-card-top">
              <div className="svc-icon">{svc.icon}</div>
              <div className="svc-badge">{svc.subtitle}</div>
            </div>
            <h3 className="svc-name">{svc.title}</h3>
            <p className="svc-desc">{svc.desc}</p>
            <div className="svc-tags">
              {svc.tags.map((tag, ti) => (
                <span key={ti} className="svc-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Model Section */}
      <div className="svc-revenue-section">
        <div className="rev-header">
          <div className="rev-kicker">Revenue Model — Pages 15–16</div>
          <h3 className="rev-title">Strategic Revenue Architecture</h3>
          <p className="rev-subtitle">
            The financial model is built around multiple complementary revenue streams that balance stability, scalability, and growth potential.
            Revenue rises from ₹3.03 Cr (Year 1) to ₹8.88 Cr (Year 5) — a 30.8% CAGR.
          </p>
        </div>

        <div className="svc-revenue-row">
          {revenueStreams.map((rev, i) => (
            <div key={i} className="svc-revenue-card">
              <div className="rev-num">{rev.num}</div>
              <div className="rev-content">
                <div className="rev-card-kicker">{rev.subtitle}</div>
                <h4 className="rev-card-title">{rev.title}</h4>
                <p className="rev-card-desc">{rev.desc}</p>
                <div className="rev-projection">
                  <span className="rp-dot" />
                  {rev.projection}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Financial Summary Band */}
        <div className="fin-summary-band">
          {[
            { label: "CAPEX", val: "₹9–10 Cr", sub: "Facility & Fit-Out Investment" },
            { label: "OPEX / Year", val: "₹2.64–3.49 Cr", sub: "Annual Operating Cost Range" },
            { label: "Year 1 Revenue", val: "₹3.03 Cr", sub: "Projected Revenue at Launch" },
            { label: "Year 5 Revenue", val: "₹8.88 Cr", sub: "Revenue at 30.8% CAGR" },
            { label: "Payback Period", val: "~3 Years", sub: "At 70% Occupancy (Base Case)" },
          ].map((f, i) => (
            <div key={i} className="fin-item">
              <div className="fin-label">{f.label}</div>
              <div className="fin-val">{f.val}</div>
              <div className="fin-sub">{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .gcc-svc-section {
          background: #fff;
          overflow: hidden;
        }
        .svc-header {
          text-align: center;
          padding: 6rem 2rem 4rem;
          max-width: 900px;
          margin: 0 auto;
        }
        .svc-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
        }
        .svc-title {
          font-size: clamp(2.2rem, 4.5vw, 3.5rem);
          font-weight: 900;
          color: #020828;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .svc-highlight {
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .svc-subtitle {
          font-size: 1.05rem;
          color: #64748b;
          line-height: 1.75;
          max-width: 720px;
          margin: 0 auto;
        }
        /* Grid */
        .svc-grid {
          max-width: 1300px;
          margin: 0 auto;
          padding: 0 2rem 5rem;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .svc-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          cursor: default;
        }
        .svc-card::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--svc-color, #4361ee);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }
        .svc-card:hover::after {
          transform: scaleX(1);
        }
        .svc-card:hover {
          background: #fff;
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(2,8,40,0.1);
          border-color: transparent;
        }
        .svc-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        .svc-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.08));
        }
        .svc-badge {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--svc-color, #4361ee);
          background: rgba(67,97,238,0.08);
          padding: 0.25rem 0.7rem;
          border-radius: 50px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .svc-name {
          font-size: 1.15rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
          line-height: 1.3;
        }
        .svc-desc {
          font-size: 0.87rem;
          color: #64748b;
          line-height: 1.65;
          margin-bottom: 1.5rem;
        }
        .svc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          border-top: 1px solid #e2e8f0;
          padding-top: 1rem;
        }
        .svc-tag {
          font-size: 0.72rem;
          font-weight: 700;
          color: #475569;
          background: #e2e8f0;
          padding: 0.2rem 0.65rem;
          border-radius: 50px;
          letter-spacing: 0.05em;
        }
        /* Revenue Section */
        .svc-revenue-section {
          background: #f8fafc;
          padding: 5rem 2rem;
          border-top: 1px solid #e2e8f0;
        }
        .rev-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem;
        }
        .rev-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 0.8rem;
        }
        .rev-title {
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 900;
          color: #020828;
          margin-bottom: 1rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .rev-subtitle {
          font-size: 1rem;
          color: #64748b;
          line-height: 1.7;
          margin: 0;
        }
        .svc-revenue-row {
          max-width: 1100px;
          margin: 0 auto 4rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .svc-revenue-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem;
          display: flex;
          gap: 1.5rem;
          transition: all 0.4s ease;
        }
        .svc-revenue-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 25px 50px rgba(2,8,40,0.08);
          border-color: rgba(67,97,238,0.2);
        }
        .rev-num {
          font-size: 4rem;
          font-weight: 900;
          color: #eef2ff;
          line-height: 1;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          flex-shrink: 0;
          user-select: none;
        }
        .rev-content {
          flex: 1;
        }
        .rev-card-kicker {
          font-size: 0.72rem;
          font-weight: 800;
          color: #4361ee;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 0.5rem;
        }
        .rev-card-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
        }
        .rev-card-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.65;
          margin-bottom: 1rem;
        }
        .rev-projection {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.85rem;
          font-weight: 800;
          color: #020828;
        }
        .rp-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4361ee, #4cc9f0);
          flex-shrink: 0;
        }
        /* Financial Summary */
        .fin-summary-band {
          max-width: 1100px;
          margin: 0 auto;
          background: linear-gradient(135deg, #020828 0%, #0a1628 100%);
          border-radius: 24px;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          overflow: hidden;
        }
        .fin-item {
          padding: 2rem 1.5rem;
          border-right: 1px solid rgba(255,255,255,0.06);
          text-align: center;
          transition: background 0.3s ease;
        }
        .fin-item:last-child {
          border-right: none;
        }
        .fin-item:hover {
          background: rgba(67,97,238,0.15);
        }
        .fin-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: #4cc9f0;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 0.6rem;
        }
        .fin-val {
          font-size: 1.4rem;
          font-weight: 900;
          color: #fff;
          line-height: 1;
          margin-bottom: 0.4rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .fin-sub {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.5);
          font-weight: 600;
          line-height: 1.4;
        }
        @media (max-width: 1199px) {
          .svc-grid { grid-template-columns: repeat(2, 1fr); }
          .svc-revenue-row { grid-template-columns: 1fr; }
          .fin-summary-band { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 767px) {
          .svc-grid { grid-template-columns: 1fr; }
          .fin-summary-band { grid-template-columns: 1fr; }
          .fin-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.06); }
        }
      `}</style>
    </section>
  );
};

export default GccServices;
