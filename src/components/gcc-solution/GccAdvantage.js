"use client";

import React from 'react';
import { Colors } from './Constants';

const GccAdvantage = () => {
  return (
    <section style={{ padding: "100px 0", background: "rgba(2, 8, 40, 0.04)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <h2 style={{ fontSize: "2.8rem", fontWeight: 900, color: Colors.navy }}>Why <span style={{ color: Colors.blue }}>enfycon?</span></h2>
          <p style={{ fontSize: "1.1rem", color: Colors.gray, marginTop: "1rem" }}>Strategic advantages designed for global speed and operational excellence.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {[
            { f: "Speed to Market", a: "Launch faster without long construction or setup cycles. Move from zero to operational in record time.", i: "⚡" },
            { f: "Cost Efficiency", a: "Avoid massive upfront CAPEX. Our shared and managed models optimize every dollar spent.", i: "💰" },
            { f: "Scalability", a: "Dynamically expand or optimize based on business demand with our flexible facility footprint.", i: "📈" },
            { f: "Operational Control", a: "Maintain 100% control over your teams, cultures, and deliverables while we handle the facility.", i: "🎮" },
            { f: "India Advantage", a: "Leverage India's massive talent pool across IT, R&D, and Shared Services domains effortlessly.", i: "🇮🇳" }
          ].map((feature, idx) => (
            <div key={idx} style={{ 
              padding: "3rem 2.5rem", 
              background: Colors.white, 
              borderRadius: "16px", 
              border: `1px solid ${Colors.border}`, 
              display: "flex", 
              flexDirection: "column", 
              gap: "1rem",
              boxShadow: "0 15px 35px rgba(2, 8, 40, 0.05)",
              transition: "transform 0.3s ease"
            }} className="advantage-card">
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{feature.i}</div>
              <h4 style={{ fontSize: "1.25rem", fontWeight: 800, color: Colors.navy }}>{feature.f}</h4>
              <p style={{ fontSize: "0.9rem", color: Colors.gray, lineHeight: 1.6 }}>{feature.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GccAdvantage;
