import React from 'react';
import { Colors } from './Constants';

const GccValueChain = () => {
    const steps = [
        {
            n: "01",
            t: "Strategic Consultation",
            d: "We begin with an in-depth discovery phase to align your offshore objectives with your global business strategy.",
            outcomes: ["Requirement Assessment", "Feasibility Study", "Talent Gap Analysis"],
            i: "🤝",
            img: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.43.jpeg",
            side: "left"
        },
        {
            n: "02",
            t: "Architectural Design",
            d: "Our experts design the legal, operational, and physical framework of your GCC, ensuring 100% compliance.",
            outcomes: ["Legal Entity Setup", "Operational Workflows", "Infrastructure Blueprints"],
            i: "📐",
            img: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.42 (1).jpeg",
            side: "right"
        },
        {
            n: "03",
            t: "Rapid Deployment",
            d: "Leveraging our 40,000 sq. ft. flagship facility, we transition you from concept to operational in record time.",
            outcomes: ["Infrastructure Fit-out", "IT & Security Stack", "Phase-1 Launch"],
            i: "🚀",
            img: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.43 (1).jpeg",
            side: "left"
        },
        {
            n: "04",
            t: "Talent & Cultural Enablement",
            d: "We build your team using our proprietary elite-hiring engine, focusing on cultural synergy and technical mastery.",
            outcomes: ["Niche Hiring Engine", "Cultural Onboarding", "Brand Alignment"],
            i: "👥",
            img: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.44 (2).jpeg",
            side: "right"
        },
        {
            n: "05",
            t: "Governance & Scalability",
            d: "Ongoing operational support and executive governance to ensure your India hub scales with your global growth.",
            outcomes: ["Managed Operations", "Expansion Capacity", "Performance Audits"],
            i: "🌱",
            img: "/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.45 (2).jpeg",
            side: "left"
        }
    ];

    return (
        <section id="how-it-works" className="gcc-value-chain">
            {/* Decorative Background Elements */}
            <div className="bg-deco bg-deco-top"></div>
            <div className="bg-deco bg-deco-bottom"></div>

            <div className="container">
                <div className="section-header">
                    <div className="kicker">Execution Framework</div>
                    <h2 className="title">Strategic <span style={{ color: Colors.blue }}>Value Chain</span></h2>
                    <p className="subtitle">A comprehensive roadmap designed to transition your vision into a high-performance global powerhouse.</p>
                </div>

                <div className="timeline-container">
                    {/* Vertical Line Connector */}
                    <div className="timeline-line"></div>

                    {steps.map((step, idx) => (
                        <div key={idx} className={`timeline-row ${step.side}`}>
                            {/* Timeline Dot */}
                            <div className="timeline-dot"></div>

                            <div className="roadmap-card">
                                {/* Step Image */}
                                <div className="card-image">
                                    <img src={step.img} alt={step.t} />
                                    <div className="phase-badge">PHASE {step.n}</div>
                                </div>

                                <div className="card-content">
                                    {/* Background Number */}
                                    <div className="bg-number">{step.n}</div>

                                    <div className="card-header">
                                        <div className="step-icon">{step.i}</div>
                                        <div>
                                            <h4>{step.t}</h4>
                                            <div className="accent-line"></div>
                                        </div>
                                    </div>

                                    <p className="desc">{step.d}</p>

                                    <div className="outcomes-box">
                                        <div className="outcomes-label">Key Outcomes:</div>
                                        <div className="outcomes-list">
                                            {step.outcomes.map(o => (
                                                <span key={o} className="outcome-item">
                                                    <span className="dot">•</span> {o}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Final Milestone Bar */}
                <div className="milestone-bar">
                    <p>
                        <span className="success-ready">Success-Ready:</span> Move from Discovery to Deployment in <span className="timeframe">4–12 weeks</span>.
                    </p>
                </div>
            </div>

            <style jsx>{`
        .gcc-value-chain {
          padding: 120px 0;
          background: ${Colors.white};
          position: relative;
          overflow: hidden;
        }
        .bg-deco {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.05;
        }
        .bg-deco-top {
          top: 10%;
          right: -5%;
          background: ${Colors.blue};
        }
        .bg-deco-bottom {
          bottom: 10%;
          left: -5%;
          background: ${Colors.blueLight};
        }
        .section-header {
          text-align: center;
          marginBottom: 90px;
        }
        .section-header .kicker {
          font-size: 0.85rem;
          font-weight: 800;
          color: ${Colors.blue};
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }
        .section-header .title {
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 900;
          color: ${Colors.navy};
        }
        .section-header .subtitle {
          color: ${Colors.gray};
          margin: 1rem auto 0;
          font-size: 1.1rem;
          max-width: 700px;
        }

        .timeline-container {
          position: relative;
          max-width: 1100px;
          margin: 0 auto;
        }
        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, ${Colors.blue}20, ${Colors.blue}, ${Colors.blue}20);
          transform: translateX(-50%);
          z-index: 1;
        }
        .timeline-row {
          display: flex;
          margin-bottom: 60px;
          position: relative;
          z-index: 2;
        }
        .timeline-row.left { justify-content: flex-start; }
        .timeline-row.right { justify-content: flex-end; }

        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 20px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: ${Colors.blue};
          border: 4px solid ${Colors.white};
          box-shadow: 0 0 0 4px ${Colors.blue}20;
          transform: translateX(-50%);
        }

        .roadmap-card {
          width: 45%;
          background: ${Colors.white};
          border-radius: 24px;
          border: 1px solid ${Colors.border};
          box-shadow: 0 15px 45px rgba(0,0,0,0.04);
          overflow: hidden;
          position: relative;
          transition: all 0.4s ease;
        }
        .card-image {
          width: 100%;
          height: 200px;
          position: relative;
          overflow: hidden;
        }
        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .phase-badge {
          position: absolute;
          top: 1rem;
          left: 1.5rem;
          background: ${Colors.blue}EE;
          color: ${Colors.white};
          padding: 0.2rem 0.8rem;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 800;
        }
        .card-content {
          padding: 2.5rem;
          position: relative;
        }
        .bg-number {
          position: absolute;
          top: 15px;
          right: 2rem;
          font-size: 4rem;
          font-weight: 900;
          color: ${Colors.blue};
          opacity: 0.04;
          line-height: 1;
        }
        .card-header {
          display: flex;
          gap: 1.2rem;
          align-items: flex-start;
          margin-bottom: 1.2rem;
        }
        .step-icon { font-size: 2rem; }
        .card-header h4 {
          font-size: 1.3rem;
          font-weight: 800;
          color: ${Colors.navy};
        }
        .accent-line {
          width: 40px;
          height: 3px;
          background: ${Colors.blue};
          margin-top: 0.5rem;
        }
        .desc {
          color: ${Colors.gray};
          line-height: 1.6;
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }
        .outcomes-box {
          background: rgba(67, 97, 238, 0.03);
          padding: 1.2rem;
          border-radius: 12px;
        }
        .outcomes-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: ${Colors.blue};
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.6rem;
        }
        .outcomes-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }
        .outcome-item {
          font-size: 0.8rem;
          font-weight: 600;
          color: ${Colors.navy};
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .outcome-item .dot { color: ${Colors.blue}; }

        .milestone-bar {
          margin-top: 80px;
          background: ${Colors.navy};
          padding: 2.5rem;
          border-radius: 20px;
          text-align: center;
          color: ${Colors.white};
          box-shadow: 0 20px 50px rgba(2, 8, 40, 0.2);
        }
        .milestone-bar p { font-size: 1.1rem; opacity: 0.8; margin-bottom: 0; }
        .success-ready { color: ${Colors.blueLight}; font-weight: 800; }
        .timeframe { color: ${Colors.white}; font-weight: 900; }

        @media (max-width: 991px) {
          .gcc-value-chain { padding: 60px 0; }
          .section-header { margin-bottom: 50px; }
          .timeline-line { left: 20px; transform: none; }
          .timeline-row { flex-direction: column; padding-left: 50px; margin-bottom: 40px; }
          .timeline-dot { left: 20px; transform: translateX(-50%); top: 40px; }
          .roadmap-card { width: 100%; border-radius: 16px; }
          .card-content { padding: 1.5rem; }
          .card-image { height: 160px; }
          .bg-number { font-size: 3rem; top: 10px; }
          .milestone-bar { margin-top: 40px; padding: 1.5rem; }
          .milestone-bar p { font-size: 0.95rem; }
        }
      `}</style>
        </section>
    );
};

export default GccValueChain;
