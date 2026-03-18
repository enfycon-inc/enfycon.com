"use client";

import React from "react";
import { Colors } from "./Constants";

const GccCapabilities = () => {
  return (
    <section id="capabilities" style={{ padding: "100px 0", background: Colors.navy, color: Colors.white }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <h2 style={{ fontSize: "2.8rem", fontWeight: 900 }}>
            Multidisciplinary <span style={{ color: Colors.blueLight }}>GCC Capabilities</span>
          </h2>
          <p style={{ opacity: 0.7, marginTop: "1rem" }}>
            We cater to a diverse range of business functions, ensuring your offshore team feels like a natural extension of your headquarters.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2.5rem" }}>
          {[
            { t: "IT & Engineering Support", d: "Product development, QA, and cloud engineering hubs.", i: "💻" },
            { t: "Non-IT Back Office", d: "Operational workflows, data processing, and support centers.", i: "📊" },
            { t: "Recruitment & Staffing", d: "24/7 delivery centers for global recruitment & sourcing.", i: "👥" },
            { t: "Finance & HR Services", d: "Shared services for payroll, accounting, and HR governance.", i: "🏦" },
            { t: "Customer Operations", d: "L1/L2 support, success teams, and centralized ops hubs.", i: "🎧" }
          ].map((item, idx) => (
            <div key={idx} style={{ 
              padding: "3rem", 
              background: "rgba(255,255,255,0.03)", 
              borderRadius: "20px", 
              border: "1px solid rgba(255,255,255,0.05)", 
              textAlign: "center" 
            }}>
              <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>{item.i}</div>
              <h4 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: "1rem" }}>{item.t}</h4>
              <p style={{ fontSize: "0.95rem", opacity: 0.6, lineHeight: 1.6 }}>{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GccCapabilities;
