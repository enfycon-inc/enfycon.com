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
      img: "/images/gcc/step_01.png",
      side: "left"
    },
    { 
      n: "02", 
      t: "Architectural Design", 
      d: "Our experts design the legal, operational, and physical framework of your GCC, ensuring 100% compliance.",
      outcomes: ["Legal Entity Setup", "Operational Workflows", "Infrastructure Blueprints"],
      i: "📐",
      img: "/images/gcc/step_02.png",
      side: "right"
    },
    { 
      n: "03", 
      t: "Rapid Deployment", 
      d: "Leveraging our 40,000 sq. ft. flagship facility, we transition you from concept to operational in record time.",
      outcomes: ["Infrastructure Fit-out", "IT & Security Stack", "Phase-1 Launch"],
      i: "🚀",
      img: "/images/gcc/step_03.png",
      side: "left"
    },
    { 
      n: "04", 
      t: "Talent & Cultural Enablement", 
      d: "We build your team using our proprietary elite-hiring engine, focusing on cultural synergy and technical mastery.",
      outcomes: ["Niche Hiring Engine", "Cultural Onboarding", "Brand Alignment"],
      i: "👥",
      img: "/images/gcc/step_04.png",
      side: "right"
    },
    { 
      n: "05", 
      t: "Governance & Scalability", 
      d: "Ongoing operational support and executive governance to ensure your India hub scales with your global growth.",
      outcomes: ["Managed Operations", "Expansion Capacity", "Performance Audits"],
      i: "🌱",
      img: "/images/gcc/step_05.png",
      side: "left"
    }
  ];

  return (
    <section id="how-it-works" style={{ padding: "120px 0", background: Colors.white, position: "relative", overflow: "hidden" }}>
      {/* Decorative Background Elements */}
      <div style={{ position: "absolute", top: "10%", right: "-5%", width: "400px", height: "400px", background: `${Colors.blue}05`, borderRadius: "50%", filter: "blur(100px)" }}></div>
      <div style={{ position: "absolute", bottom: "10%", left: "-5%", width: "400px", height: "400px", background: `${Colors.blueLight}05`, borderRadius: "50%", filter: "blur(100px)" }}></div>

      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "90px" }}>
          <div style={{ fontSize: "0.85rem", fontWeight: 800, color: Colors.blue, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>Execution Framework</div>
          <h2 style={{ fontSize: "3.2rem", fontWeight: 900, color: Colors.navy }}>Strategic <span style={{ color: Colors.blue }}>Value Chain</span></h2>
          <p style={{ color: Colors.gray, marginTop: "1rem", fontSize: "1.2rem", maxWidth: "700px", margin: "1rem auto 0" }}>A comprehensive roadmap designed to transition your vision into a high-performance global powerhouse.</p>
        </div>

        <div style={{ position: "relative", maxWidth: "1100px", margin: "0 auto" }}>
          {/* Vertical Line Connector (Desktop) */}
          <div style={{ 
            position: "absolute", 
            left: "50%", 
            top: "0", 
            bottom: "0", 
            width: "2px", 
            background: `linear-gradient(to bottom, ${Colors.blue}20, ${Colors.blue}, ${Colors.blue}20)`, 
            transform: "translateX(-50%)",
            zIndex: 1
          }} className="desktop-line"></div>

          {steps.map((step, idx) => (
            <div key={idx} style={{ 
              display: "flex", 
              justifyContent: step.side === "left" ? "flex-start" : "flex-end", 
              marginBottom: "60px",
              position: "relative",
              zIndex: 2
            }}>
              {/* Timeline Dot */}
              <div style={{ 
                position: "absolute", 
                left: "50%", 
                top: "20px", 
                width: "14px", 
                height: "14px", 
                borderRadius: "50%", 
                background: Colors.blue, 
                border: `4px solid ${Colors.white}`,
                boxShadow: `0 0 0 4px ${Colors.blue}20`,
                transform: "translateX(-50%)"
              }} className="timeline-dot"></div>

              <div style={{ 
                width: "45%", 
                background: Colors.white, 
                padding: "0", 
                borderRadius: "24px", 
                border: `1px solid ${Colors.border}`,
                boxShadow: "0 15px 45px rgba(0,0,0,0.04)",
                overflow: "hidden",
                position: "relative",
                transition: "all 0.4s ease"
              }} className="roadmap-card">
                {/* Step Image */}
                <div style={{ width: "100%", height: "200px", position: "relative", overflow: "hidden" }}>
                  <img src={step.img} alt={step.t} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", top: "1rem", left: "1.5rem", background: `${Colors.blue}EE`, color: Colors.white, padding: "0.2rem 0.8rem", borderRadius: "4px", fontSize: "0.7rem", fontWeight: 800 }}>PHASE {step.n}</div>
                </div>

                <div style={{ padding: "2.5rem" }}>
                  {/* Background Number */}
                  <div style={{ 
                    position: "absolute", 
                    top: "215px", 
                    right: "2rem", 
                    fontSize: "4rem", 
                    fontWeight: 900, 
                    color: Colors.blue, 
                    opacity: 0.04, 
                    lineHeight: 1 
                  }}>{step.n}</div>

                  <div style={{ display: "flex", gap: "1.2rem", alignItems: "flex-start", marginBottom: "1.2rem" }}>
                    <div style={{ fontSize: "2rem" }}>{step.i}</div>
                    <div>
                      <h4 style={{ fontSize: "1.3rem", fontWeight: 800, color: Colors.navy }}>{step.t}</h4>
                      <div style={{ width: "40px", height: "3px", background: Colors.blue, marginTop: "0.5rem" }}></div>
                    </div>
                  </div>

                  <p style={{ color: Colors.gray, lineHeight: 1.6, fontSize: "0.95rem", marginBottom: "1.5rem" }}>{step.d}</p>
                  
                  <div style={{ background: "rgba(67, 97, 238, 0.03)", padding: "1.2rem", borderRadius: "12px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 800, color: Colors.blue, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.6rem" }}>Key Outcomes:</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                      {step.outcomes.map(o => (
                        <span key={o} style={{ fontSize: "0.8rem", fontWeight: 600, color: Colors.navy, display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <span style={{ color: Colors.blue }}>•</span> {o}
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
        <div style={{ 
          marginTop: "80px",
          background: Colors.navy, 
          padding: "2.5rem", 
          borderRadius: "20px", 
          textAlign: "center",
          color: Colors.white,
          boxShadow: "0 20px 50px rgba(2, 8, 40, 0.2)"
        }}>
          <p style={{ fontSize: "1.1rem", opacity: 0.8, marginBottom: "0" }}>
            <span style={{ color: Colors.blueLight, fontWeight: 800 }}>Success-Ready:</span> Move from Discovery to Deployment in <span style={{ color: Colors.white, fontWeight: 900 }}>4–12 weeks</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GccValueChain;
