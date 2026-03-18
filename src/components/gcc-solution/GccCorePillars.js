"use client";

import React from "react";
import { Colors } from "./Constants";

const GccCorePillars = () => {
  return (
    <section id="toolkit" style={{ padding: "100px 0", background: "white" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
           <div style={{ 
              display: "inline-block", 
              padding: "0.5rem 1.2rem", 
              background: `${Colors.blue}10`, 
              color: Colors.blue, 
              borderRadius: "100px", 
              fontSize: "0.75rem", 
              fontWeight: 800, 
              textTransform: "uppercase", 
              letterSpacing: "0.1em",
              marginBottom: "1rem"
           }}>Strategic Delivery</div>
           <h2 style={{ fontSize: "2.8rem", fontWeight: 900, color: Colors.navy }}>
             The Four <span style={{ color: Colors.blue }}>Core Pillars</span>
           </h2>
           <div style={{ width: "60px", height: "4px", background: Colors.blue, margin: "1.5rem auto", borderRadius: "2px" }}></div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "2rem" }}>
          {[
            { t: "Fully Managed Infrastructure", i: "🏢", d: "Ready-to-use office spaces including our 60,000 sq. ft. flagship facility. Enterprise-grade IT, secure environments, and business continuity." },
            { t: "Build-Operate-Support Model", i: "⚙️", d: "Rapid GCC setup within weeks. We provide operational support and governance with transition flexibility to operate independently or managed." },
            { t: "Talent Enablement Support", i: "⚡", d: "End-to-end assistance with specialized hiring, technical vetting, and cultural onboarding. Seamless integration with your global HQ teams." },
            { t: "Compliance & Administration", i: "🛡️", d: "100% compliant local entity support. We manage payroll, regulatory filings, HR operations, and comprehensive facility management." }
          ].map((box, idx) => (
            <div key={idx} style={{ 
              background: Colors.white, 
              padding: "3rem", 
              borderRadius: "12px", 
              display: "flex", 
              gap: "2rem", 
              boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
              border: `1px solid ${Colors.border}`,
              transition: "all 0.3s ease"
            }} className="toolkit-box">
              <div style={{ fontSize: "2.5rem", opacity: 0.8, flexShrink: 0 }}>{box.i}</div>
              <div>
                <h4 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "0.8rem", color: Colors.navy }}>{box.t}</h4>
                <p style={{ color: Colors.gray, lineHeight: 1.6, fontSize: "0.9rem" }}>{box.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .toolkit-box:hover {
          transform: translateY(-5px);
          border-color: ${Colors.blue} !important;
          box-shadow: 0 10px 30px rgba(67, 97, 238, 0.1) !important;
        }
      `}</style>
    </section>
  );
};

export default GccCorePillars;
