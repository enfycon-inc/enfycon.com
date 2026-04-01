"use client";
import React, { useRef } from "react";
import { gsap, useGSAP } from "@/libs/gsap.config";

const GccHub = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(".hub-header-content", {
      y: 50, opacity: 0, duration: 1,
      scrollTrigger: { trigger: ".hub-header-content", start: "top 85%" }
    });

    gsap.from(".hub-img-col", {
      x: -60, opacity: 0, duration: 1.2,
      scrollTrigger: { trigger: ".hub-main-row", start: "top 80%" }
    });

    gsap.from(".hub-text-col", {
      x: 60, opacity: 0, duration: 1.2,
      scrollTrigger: { trigger: ".hub-main-row", start: "top 80%" }
    });

    gsap.from(".hub-pillar-item", {
      y: 40, opacity: 0, duration: 0.8, stagger: 0.15,
      scrollTrigger: { trigger: ".hub-pillars-grid", start: "top 85%" }
    });
  }, { scope: containerRef });

  const pillars = [
    {
      icon: "🏙️",
      title: "Rapid Urbanization",
      desc: "Smart Cities Mission has accelerated urban infrastructure development, improving quality-of-life indices and creating a city that top professionals want to live in.",
    },
    {
      icon: "🏛️",
      title: "Government Initiatives",
      desc: "Proactive IT policy frameworks, single-window clearance systems, Capital Investment Subsidy (CIS), and dedicated IT parks make Odisha one of the most business-friendly states in Eastern India.",
    },
    {
      icon: "🎓",
      title: "Skilled Workforce",
      desc: "Premier institutions — IIT Bhubaneswar, NIT Rourkela, and countless engineering colleges — generate thousands of tech graduates annually, creating a deep talent pipeline.",
    },
    {
      icon: "🛰️",
      title: "Infrastructure Growth",
      desc: "Expanding roads, international airport connectivity, and high-speed broadband are rapidly improving the city's business infrastructure, supporting global operations.",
    },
  ];

  return (
    <section ref={containerRef} className="gcc-hub-section">
      {/* Header Strip */}
      <div className="hub-header-strip">
        <div className="hub-header-content">
          <div className="hub-kicker">Bhubaneswar Advantage</div>
          <h2 className="hub-main-title">
            Bhubaneswar for<br />
            <span className="hub-highlight">Future-Ready GCC Space</span>
          </h2>
          <p className="hub-subtitle">
            For companies evaluating GCC space in India, Bhubaneswar offers the right mix of talent access, improving infrastructure, business readiness, and room to scale operations.
          </p>
        </div>
      </div>

      {/* Image + Key Text Split */}
      <div className="hub-main-row">
        <div className="hub-img-col">
          <div className="hub-img-frame">
            <img
              src="/images/gcc/bbs-gcc.jpg"
              alt="Premium GCC workspace in Bhubaneswar"
              className="hub-city-img"
            />
            <div className="hub-overlay-badge">
              <div className="ob-top">40,000</div>
              <div className="ob-bot">Sq. Ft. Ready-to-Move GCC Space</div>
            </div>
          </div>
        </div>
        <div className="hub-text-col">
          <div className="hub-stat-row">
            <div className="hub-stat">
              <div className="hs-val">40,000+</div>
              <div className="hs-label">Sq. Ft. Premium GCC Space</div>
            </div>
            <div className="hub-stat">
              <div className="hs-val">Ready</div>
              <div className="hs-label">Plug-and-Play Infrastructure</div>
            </div>
            <div className="hub-stat">
              <div className="hs-val">Scalable</div>
              <div className="hs-label">Built for Growing Teams</div>
            </div>
          </div>
          <p className="hub-body">
            Bhubaneswar is becoming a strong destination for GCC investment because it combines access to skilled talent, improving urban infrastructure, and a business environment that supports long-term growth. enfycon adds to that advantage by offering <strong>enterprise-grade, ready-to-move GCC space</strong> for organizations that need quality infrastructure, operational readiness, and scalability in one location.
          </p>
          <div className="hub-quote-block">
            <div className="hq-line" />
            <p className="hq-text">
              "For companies looking for GCC space in Bhubaneswar, the key differentiator is access to infrastructure that is ready, scalable, and aligned with global operating standards."
            </p>
          </div>
        </div>
      </div>

      {/* 4-Pillar Grid */}
      <div className="hub-pillars-section">
        <div className="hub-pillars-grid">
          {pillars.map((p, i) => (
            <div key={i} className="hub-pillar-item">
              <div className="hpi-icon">{p.icon}</div>
              <div className="hpi-content">
                <h4 className="hpi-title">{p.title}</h4>
                <p className="hpi-desc">{p.desc}</p>
              </div>
              <div className="hpi-num">{String(i + 1).padStart(2, "0")}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .gcc-hub-section {
          background: #fff;
          position: relative;
          overflow: hidden;
        }
        .hub-header-strip {
          background: linear-gradient(135deg, #f8faff 0%, #eef2ff 100%);
          padding: 6rem 2rem 5rem;
          text-align: center;
          border-bottom: 1px solid #e5e8ff;
        }
        .hub-header-content {
          max-width: 820px;
          margin: 0 auto;
        }
        .hub-kicker {
          font-size: 0.8rem;
          font-weight: 800;
          color: #4361ee;
          background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
        }
        .hub-main-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          color: #020828;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          letter-spacing: -0.02em;
        }
        .hub-highlight {
          background: linear-gradient(90deg, #4361ee, #4cc9f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hub-subtitle {
          font-size: 1.1rem;
          color: #64748b;
          line-height: 1.7;
          max-width: 700px;
          margin: 0 auto;
        }
        /* Split Row */
        .hub-main-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 600px;
        }
        .hub-img-col {
          position: relative;
          overflow: hidden;
        }
        .hub-img-frame {
          position: relative;
          height: 100%;
          min-height: 500px;
        }
        .hub-city-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hub-overlay-badge {
          position: absolute;
          bottom: 2rem;
          left: 2rem;
          background: rgba(2, 8, 40, 0.9);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(67,97,238,0.4);
          padding: 1.2rem 1.8rem;
          border-radius: 16px;
        }
        .ob-top {
          font-size: 2.5rem;
          font-weight: 900;
          color: #4cc9f0;
          background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
        }
        .ob-bot {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.75);
          font-weight: 600;
          margin-top: 0.3rem;
        }
        .hub-text-col {
          padding: 4rem;
          background: #020828;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 2.5rem;
        }
        .hub-stat-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .hub-stat {}
        .hs-val {
          font-size: 1.8rem;
          font-weight: 900;
          color: #4cc9f0;
          background: linear-gradient(90deg, #4361ee 0%, #4cc9f0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          line-height: 1;
        }
        .hs-label {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.55);
          font-weight: 600;
          margin-top: 0.3rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .hub-body {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.75;
        }
        .hub-body strong {
          color: #fff;
        }
        .hub-quote-block {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 1.5rem;
        }
        .hq-line {
          width: 4px;
          min-height: 60px;
          background: linear-gradient(to bottom, #4361ee, #4cc9f0);
          border-radius: 4px;
          flex-shrink: 0;
          margin-top: 0.2rem;
        }
        .hq-text {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.65);
          font-style: italic;
          line-height: 1.6;
          margin: 0;
        }
        /* Pillars Section */
        .hub-pillars-section {
          background: #f8fafc;
          padding: 5rem 2rem;
          border-top: 1px solid #e2e8f0;
        }
        .hub-pillars-grid {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .hub-pillar-item {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
        }
        .hub-pillar-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(67, 97, 238, 0.12);
          border-color: rgba(67,97,238,0.3);
        }
        .hpi-icon {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
          display: block;
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.08));
        }
        .hpi-title {
          font-size: 1.1rem;
          font-weight: 800;
          color: #020828;
          margin-bottom: 0.8rem;
          letter-spacing: -0.01em;
          word-break: break-word;
        }
        .hpi-desc {
          font-size: 0.88rem;
          color: #64748b;
          line-height: 1.65;
          margin: 0;
          word-break: break-word;
        }
        .hpi-num {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          font-size: 4rem;
          font-weight: 900;
          color: #eef2ff;
          font-family: var(--tj-ff-heading, 'Outfit', sans-serif);
          line-height: 1;
          user-select: none;
          pointer-events: none;
        }
        @media (max-width: 1199px) {
          .hub-pillars-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 991px) {
          .hub-main-row { grid-template-columns: 1fr; }
          .hub-text-col { padding: 3rem 2rem; }
          .hub-stat-row { grid-template-columns: repeat(3, 1fr); }
          .hub-img-frame { min-height: 350px; }
        }
        @media (max-width: 575px) {
          .hub-pillars-grid { grid-template-columns: 1fr; }
          .hub-stat-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default GccHub;
