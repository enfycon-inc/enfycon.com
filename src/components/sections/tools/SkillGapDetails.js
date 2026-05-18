"use client";

import React from "react";
import { 
  CheckCircle, 
  Map, 
  Zap, 
  BarChart3, 
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Lightbulb,
  Search,
  Layout,
  Cpu
} from "lucide-react";
import { motion } from "framer-motion";

const SkillGapDetails = () => {
  const features = [
    {
      title: "Skill Gap Breakdown",
      description: "A precise comparison between your current capabilities and the requirements of your target role.",
      icon: <BarChart3 size={32} />,
      color: "#4cc9f0",
      bg: "rgba(76, 201, 240, 0.05)"
    },
    {
      title: "Personalized Roadmap",
      description: "A step-by-step plan designed to help you transition faster, showing what to learn first and what to prioritize.",
      icon: <Map size={32} />,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.05)"
    },
    {
      title: "Role-Based Mapping",
      description: "Understand what top performers in your target role actually have, including core tools and platforms.",
      icon: <Layout size={32} />,
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.05)"
    },
    {
      title: "Actionable Strategy",
      description: "Not just theory—execution. Get specific projects to work on and experience to gain for your next move.",
      icon: <Zap size={32} />,
      color: "#3b82f6",
      bg: "rgba(245, 158, 11, 0.05)"
    }
  ];

  return (
    <div className="skill-gap-details" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      {/* What You'll Get Section */}
      <section className="section-gap bg-white" style={{ paddingBottom: '0' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" data-wow-delay=".3s" style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', color: '#4361ee', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>
                  <i className="tji-box" style={{ marginRight: '8px' }}></i>Career Acceleration
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, WebkitTextFillColor: '#0f172a' }}>
                  What You'll <span style={{ color: '#4361ee' }}>Gain</span>
                </h2>
                <p className="sec-desc mt-4" style={{ fontSize: '20px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0' }}>
                  Most professionals struggle not because of lack of effort—but lack of clarity. 
                  This tool gives you a focused path to your dream role.
                </p>
              </div>
            </div>
          </div>

          <div className="row row-gap-4 mt-5">
            {features.map((item, idx) => (
              <div key={idx} className="col-lg-3 col-md-6">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="industry-card"
                  style={{ 
                    padding: '32px', 
                    borderRadius: '24px', 
                    background: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ width: '56px', height: '56px', background: item.bg, color: item.color, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                    {item.icon}
                  </div>
                  <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>{item.title}</h3>
                  <p style={{ fontSize: '17px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>{item.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro Tip Section */}
      <section className="section-gap" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
               <div className="sec-heading">
                <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Strategy First</span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px', color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>How It Works</h2>
                <p className="sec-desc" style={{ fontSize: '18px', marginBottom: '32px' }}>
                  Our AI analyzes your current role skill set against real-world industry expectations 
                  for your target role to create a personalized gap analysis.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={18} style={{ color: '#4cc9f0' }} />
                      <span style={{ fontWeight: 700, color: '#334155', fontSize: '18px' }}>Current role skill set analysis</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={18} style={{ color: '#4cc9f0' }} />
                      <span style={{ fontWeight: 700, color: '#334155', fontSize: '18px' }}>Target role requirement mapping</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={18} style={{ color: '#4cc9f0' }} />
                      <span style={{ fontWeight: 700, color: '#334155', fontSize: '18px' }}>Tailored learning roadmap generation</span>
                    </div>
                </div>
               </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 style={{ 
                   background: '#ffffff', padding: '48px', borderRadius: '40px', 
                   boxShadow: '0 20px 40px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0',
                   position: 'relative'
                 }}
               >
                 <div style={{ position: 'absolute', top: '-20px', right: '40px', padding: '12px 24px', background: '#4cc9f0', color: '#fff', borderRadius: '100px', fontWeight: 800, fontSize: '14px', boxShadow: '0 10px 20px rgba(76, 201, 240, 0.3)' }}>
                    Pro Tip
                 </div>
                 <h4 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '20px', color: '#0f172a' }}>Don't try to learn everything.</h4>
                 <p style={{ color: '#64748b', fontSize: '17px', marginBottom: '32px', lineHeight: 1.6 }}>
                   Focus on the high-impact skills and role-specific tools that actually get you hired.
                 </p>
                 <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Switching careers with clarity
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Planning skill development
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Preparing for global opportunities
                    </li>
                 </ul>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Acceleration Section */}
      <section className="section-gap bg-white">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ 
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
              borderRadius: '48px', 
              padding: 'min(80px, 10vw) min(60px, 8vw)', 
              color: '#ffffff',
              boxShadow: '0 40px 100px -20px rgba(15, 23, 42, 0.3)',
              position: 'relative',
              overflow: 'visible' // Changed from hidden to prevent clipping
            }}
          >
            {/* Background Decoration - Moved into a contained div with overflow hidden if needed, or just let it be */}
            <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(76, 201, 240, 0.1) 0%, transparent 70%)', pointerEvents: 'none', borderRadius: '48px', overflow: 'hidden' }} />
            
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#4cc9f0', fontSize: '14px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '24px' }}>
                  <Sparkles size={18} fill="#4cc9f0" /> Career Velocity
                </div>
                <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', marginBottom: '24px', lineHeight: 1.1 }}>
                  Built for Career Acceleration
                </h2>
                <p style={{ fontSize: '20px', opacity: 0.9, marginBottom: '40px', lineHeight: 1.6 }}>
                  Our analyzer is designed to help you align with global hiring standards and 
                  increase placement opportunities through targeted skill acquisition.
                </p>
                <div className="row">
                   {[
                     "Transition into new roles faster",
                     "Build job-ready skills",
                     "Align with global standards",
                     "Increase placement growth"
                   ].map((item, idx) => (
                     <div key={idx} className="col-md-6 mb-3">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700 }}>
                           <CheckCircle size={20} style={{ color: '#4cc9f0' }} /> {item}
                        </div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="col-lg-4 d-none d-lg-block">
                 <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', padding: '40px', borderRadius: '40px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                    <TrendingUp size={48} style={{ color: '#4cc9f0', marginBottom: '24px' }} />
                    <h4 style={{ fontWeight: 900, color: '#ffffff' }}>Acceleration Engine</h4>
                    <p style={{ fontSize: '14px', opacity: 0.8 }}>Bridging gaps, building futures.</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SkillGapDetails;
