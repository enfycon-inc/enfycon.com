"use client";

import React from "react";
import { Sparkles, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const InterviewSimulatorWhy = () => {
  return (
    <div className="interview-simulator-why" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      {/* Why This Matters Section */}
      <section className="section-gap bg-white">
        <div className="container">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-lg-8">
               <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>Why This Matters</h2>
               <p style={{ fontSize: '18px', color: '#64748b', marginTop: '16px' }}>
                 Most candidates fail not because they lack skills—but because they lack real interview practice.
               </p>
            </div>
          </div>
          <div className="row row-gap-4">
             {[
               { title: "Nervousness", desc: "Get over the anxiety of talking to real interviewers." },
               { title: "Poor Structure", desc: "Learn to frame your experience using the STAR method." },
               { title: "Missing Points", desc: "Ensure you highlight the key competencies for the role." },
               { title: "Lack of Practice", desc: "Muscle memory is built through repetitive simulation." }
             ].map((box, bidx) => (
               <div key={bidx} className="col-lg-3 col-md-6">
                 <div style={{ textAlign: 'center', padding: '32px', background: '#f8fafc', borderRadius: '24px', border: '1px solid #e2e8f0', height: '100%' }}>
                    <div style={{ width: '48px', height: '48px', background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                       <Sparkles size={24} style={{ color: '#f72585' }} />
                    </div>
                    <h4 style={{ fontWeight: 800, fontSize: '18px', color: '#0f172a', marginBottom: '12px' }}>{box.title}</h4>
                    <p style={{ fontSize: '15px', color: '#64748b', margin: 0 }}>{box.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Practice Before It Counts Section */}
      <section className="section-gap" style={{ background: 'linear-gradient(to right, #0f172a, #1e293b)', color: '#fff' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
               <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '36px', fontWeight: 800, marginBottom: '24px', color: '#fff', WebkitTextFillColor: '#fff' }}>Practice Before It Counts</h2>
               <p style={{ fontSize: '18px', opacity: 0.8, marginBottom: '40px' }}>
                 Use enfycon's Interview Simulator before high-stakes opportunities to increase your selection probability.
               </p>
               <div className="row">
                  {[
                    "Job interviews",
                    "Career switches",
                    "Campus placements",
                    "High-stakes opportunities"
                  ].map((use, uidx) => (
                    <div key={uidx} className="col-md-6 mb-3">
                       <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, fontSize: '17px' }}>
                          <CheckCircle size={20} style={{ color: '#f72585' }} /> {use}
                       </div>
                    </div>
                  ))}
               </div>
            </div>
            <div className="col-lg-5 offset-lg-1 mt-5 mt-lg-0">
               <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', padding: '48px', borderRadius: '40px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '24px', color: '#fff' }}>Start Your Simulation Now</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                     <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '32px', height: '32px', background: '#f72585', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 900 }}>1</div>
                        <p style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>Choose your role and experience level.</p>
                     </div>
                     <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '32px', height: '32px', background: '#f72585', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 900 }}>2</div>
                        <p style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>Enter the virtual interview room.</p>
                     </div>
                     <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '32px', height: '32px', background: '#f72585', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 900 }}>3</div>
                        <p style={{ margin: 0, fontSize: '17px', fontWeight: 600 }}>Practice smart. Get selected faster.</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InterviewSimulatorWhy;
