"use client";

import React from "react";
import { Colors } from "./Constants";

const GccEngagementModels = () => {
  return (
    <section id="who-we-work-with" style={{ padding: "100px 0", background: Colors.white }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: 900, marginBottom: "1.2rem", color: Colors.navy }}>
            Tailored Solutions for <span style={{ color: Colors.blue }}>Global Success</span>
          </h2>
          <p style={{ fontSize: "1.1rem", color: Colors.gray, maxWidth: "600px", margin: "0 auto", lineHeight: 1.6 }}>
            We partner with organizations at every stage of their GCC journey, providing the expertise needed to scale efficiently.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "2.5rem" }}>
          {[
            {
              title: "Dedicated GCC Setup",
              desc: "Fully customized and branded for your organization. We build a high-performance hub that acts as a true extension of your global headquarters with full IP control.",
              items: [
                "Custom-Designed Infrastructure",
                "Exclusive Talent Acquisition Engine",
                "Dedicated Governance & Operations",
                "Full Cultural & Brand Alignment"
              ],
              icon: "🏗️",
              color: Colors.blue
            },
            {
              title: "Shared Facility Model",
              desc: "A cost-effective, plug-and-play setup for organizations looking to scale rapidly without the overhead of a dedicated exclusive facility.",
              items: [
                "Immediate Hub Deployment",
                "Shared Premium Amenities",
                "Optimized Operational Costs",
                "Flexible Seating & Scaling"
              ],
              icon: "🏢",
              color: Colors.blueLight
            },
            {
              title: "Hybrid Engagement Model",
              desc: "A strategic blend of managed services and client control. Perfect for organizations transitioning from outsourcing to a full GCC model.",
              items: [
                "Flexible Management Oversight",
                "Strategic Operational Support",
                "Risk-Mitigated Scaling Path",
                "Dynamic Resource Allocation"
              ],
              icon: "⚖️",
              color: Colors.navy
            }
          ].map((card, idx) => (
            <div 
              key={idx} 
              className="who-card"
              style={{ 
                background: Colors.white, 
                padding: "3.5rem", 
                borderRadius: "16px", 
                boxShadow: "0 10px 30px rgba(2, 8, 40, 0.04)",
                border: `1px solid ${Colors.border}`,
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ 
                width: "60px", 
                height: "60px", 
                background: `${card.color}10`, 
                borderRadius: "12px", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                fontSize: "2rem", 
                marginBottom: "2rem" 
              }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "1.2rem", color: Colors.navy }}>
                {card.title}
              </h3>
              <p style={{ color: Colors.gray, marginBottom: "2.5rem", lineHeight: 1.6, fontSize: "0.95rem" }}>
                {card.desc}
              </p>
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                {card.items.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "1rem", fontWeight: 600, fontSize: "0.88rem", color: Colors.navy2, lineHeight: 1.4 }}>
                    <div style={{ 
                      width: "18px", 
                      height: "18px", 
                      borderRadius: "50%", 
                      background: `${card.color}20`, 
                      color: card.color, 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center", 
                      fontSize: "0.7rem", 
                      flexShrink: 0, 
                      marginTop: "2px" 
                    }}>
                      ✓
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .who-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .who-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(2, 8, 40, 0.08) !important;
        }
      `}</style>
    </section>
  );
};

export default GccEngagementModels;
