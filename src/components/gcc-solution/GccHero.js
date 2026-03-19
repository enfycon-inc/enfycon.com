"use client";

import React from "react";
import { Colors } from "./Constants";

const GccHero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="home"
        style={{
          minHeight: "95vh",
          background: `linear-gradient(rgba(2, 8, 40, 0.7), rgba(2, 8, 40, 0.7)), url('/images/gcc/enfycon-room-3.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding: "80px 0",
          color: Colors.white,
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.05) 1px, transparent 0)",
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}></div>

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="hero-grid">
            <div className="hero-text-side">
              <div className="status-badge">
                Global Capability Centers
              </div>
              <h1>
                Your Partner in <br/>
                <span style={{ color: Colors.blueLight }}>Strategic Global Scaling</span>
              </h1>
              <p>
                enfycon enables global organizations to establish and scale their Global Capability Centers (GCCs) in Odisha with speed, control, and cost efficiency. We act as your strategic facility and operations partner, helping you build offshore capabilities without the infrastructure complexity.
              </p>
              <div className="hero-actions">
                <button onClick={() => scrollToSection("contact")} className="tj-btn-primary">
                  Book a Consultation
                </button>
                <button className="tj-btn-secondary">
                  Download Brochure
                </button>
              </div>
            </div>
            
            <div className="hero-card-side">
              <div className="elite-card">
                <div style={{ fontSize: "2.5rem", marginBottom: "1.5rem", opacity: 0.9 }}>🎯</div>
                <h3 className="elite-card-title">
                  Accelerate Your <br/> Global Footprint
                </h3>
                <div className="elite-card-list">
                   <div className="elite-item">
                      <div className="check-circle">✓</div>
                      <span>2–4 Week Operational Setup</span>
                   </div>
                   <div className="elite-item">
                      <div className="check-circle">✓</div>
                      <span>40–60% Cost Efficiency</span>
                   </div>
                   <div className="elite-item">
                      <div className="check-circle">✓</div>
                      <span>Full Compliance & Governance</span>
                   </div>
                </div>
                <div className="elite-card-footer">
                  <span>Trusted by Global Fortune 500s</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .hero-grid {
            display: grid; 
            grid-template-columns: 1.1fr 0.9fr; 
            gap: 4rem; 
            align-items: center;
          }
          .hero-text-side { animation: fadeInLeft 1s ease-out; }
          .hero-card-side { display: flex; justifyContent: flex-end; animation: fadeInRight 1s ease-out; }
          
          .status-badge {
            display: inline-flex; 
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem; 
            background: rgba(67, 97, 238, 0.1); 
            border-radius: 4px; 
            fontSize: 0.85rem; 
            fontWeight: 700; 
            textTransform: uppercase; 
            letterSpacing: 0.15em;
            border-left: 4px solid ${Colors.blue};
            color: ${Colors.blueLight};
            margin-bottom: 1.5rem;
          }
          h1 {
            font-size: clamp(2.5rem, 5vw, 4rem); 
            font-weight: 900; 
            line-height: 1.1; 
            margin-bottom: 1.5rem; 
            letter-spacing: -0.03em; 
            color: ${Colors.white};
          }
          p {
            font-size: 1.2rem; 
            line-height: 1.8; 
            margin-bottom: 2.5rem; 
            opacity: 0.9; 
            max-width: 650px; 
            font-weight: 400; 
            color: ${Colors.white};
          }
          .hero-actions { display: flex; gap: 1.5rem; flex-wrap: wrap; }
          .tj-btn-primary {
            background: ${Colors.blue};
            color: ${Colors.white};
            padding: 1rem 2.5rem;
            border-radius: 8px;
            font-weight: 700;
            font-size: 1rem;
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          .tj-btn-secondary {
            background: transparent;
            color: ${Colors.white};
            padding: 1rem 2.5rem;
            border-radius: 8px;
            font-weight: 700;
            font-size: 1rem;
            border: 1px solid rgba(255,255,255,0.3);
            cursor: pointer;
            transition: all 0.3s ease;
          }
          
          .elite-card {
            background: rgba(255,255,255,0.03);
            backdrop-filter: blur(20px);
            padding: 3.5rem;
            border-radius: 20px;
            border: 1px solid rgba(255,255,255,0.1);
            box-shadow: 0 30px 60px rgba(0,0,0,0.3);
            text-align: left;
            max-width: 450px;
            animation: floating 8s ease-in-out infinite;
          }
          .elite-card-title {
            font-size: 1.75rem; 
            font-weight: 800; 
            margin-bottom: 1.2rem; 
            color: ${Colors.white}; 
            line-height: 1.3;
          }
          .elite-card-list { display: flex; flex-direction: column; gap: 1.2rem; margin-bottom: 2rem; }
          .elite-item { display: flex; align-items: center; gap: 1rem; }
          .check-circle {
            width: 24px; 
            height: 24px; 
            border-radius: 50%; 
            background: ${Colors.blue}; 
            color: white; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            font-size: 0.7rem;
          }
          .elite-item span { font-size: 0.95rem; opacity: 0.85; }
          .elite-card-footer {
            padding: 1.2rem;
            background: ${Colors.white};
            border-radius: 12px;
            text-align: center;
            color: ${Colors.navy};
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            font-size: 0.9rem;
          }

          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-30px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes fadeInRight {
            from { opacity: 0; transform: translateX(30px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes floating {
            0% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(1deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          
          @media (max-width: 991px) {
            h1 { font-size: 3rem; }
            .hero-grid { grid-template-columns: 1fr; }
            .hero-card-side { justify-content: flex-start; }
          }
        `}</style>
      </section>

      {/* Trust Strip */}
      <section style={{ background: "rgba(2, 8, 40, 0.02)", padding: "3rem 0", borderBottom: `1px solid ${Colors.border}` }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "2rem", opacity: 0.6 }}>
            {[
              { text: "Strategic Facility Partner", icon: "🏢" },
              { text: "Speed and Cost Efficiency", icon: "⚡" },
              { text: "Full Operational Control", icon: "🎮" },
              { text: "GCC Ecosystem Experts", icon: "🛡️" }
            ].map((item, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.8rem", color: Colors.navy2, fontSize: "0.9rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <span>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default GccHero;
