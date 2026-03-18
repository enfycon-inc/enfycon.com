"use client";

import React from "react";
import { Colors } from "./Constants";

const GccFeaturedFacility = () => {
  return (
    <section style={{ padding: "100px 0", background: Colors.white }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", alignItems: "center" }}>
          {/* Image Side */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: "-20px", left: "-20px", width: "100px", height: "100px", background: Colors.blue, opacity: 0.1, borderRadius: "20px", zIndex: 0 }}></div>
            <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 30px 60px rgba(2, 8, 40, 0.15)", position: "relative", zIndex: 1 }}>
              <img 
                src="/images/gcc/hero_premium.png" 
                alt="60,000 sq ft GCC Space" 
                style={{ width: "100%", height: "auto", display: "block" }} 
              />
              <div style={{ position: "absolute", bottom: "2rem", left: "2rem", background: Colors.blue, color: Colors.white, padding: "1rem 2rem", borderRadius: "12px", fontWeight: 800 }}>
                Flagship Facility
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <div style={{ fontSize: "0.9rem", fontWeight: 800, color: Colors.blue, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
              Featured Opportunity
            </div>
            <h2 style={{ fontSize: "3rem", fontWeight: 900, color: Colors.navy, marginBottom: "2rem", lineHeight: 1.1 }}>
              60,000 sq. ft. <br/>
              <span style={{ color: Colors.blue }}>Ready-to-Move</span> GCC Space
            </h2>
            <p style={{ fontSize: "1.1rem", color: Colors.gray, lineHeight: 1.7, marginBottom: "2.5rem" }}>
              Our premier facility offers immediate deployment for large-scale operations. Designed as a plug-and-play environment, it allows you to bypass typical setup delays and scale your mission-critical teams instantly.
            </p>
            
            <div style={{ display: "grid", gap: "1.5rem" }}>
              {[
                { t: "Plug-and-Play Ready", d: "Fully furnished, high-spec workstations and collaborative zones.", i: "🔌" },
                { t: "Scalable Infrastructure", d: "Modular floor plans designed for dynamic team expansion.", i: "📈" },
                { t: "Immediate Deployment", d: "Zero wait time for construction or fit-out logistics.", i: "⏲️" }
              ].map((item, idx) => (
                <div key={idx} style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                  <div style={{ width: "50px", height: "50px", background: `${Colors.blue}10`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
                    {item.i}
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: Colors.navy, marginBottom: "0.3rem" }}>
                      {item.t}
                    </h4>
                    <p style={{ fontSize: "0.95rem", color: Colors.gray }}>
                      {item.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GccFeaturedFacility;
