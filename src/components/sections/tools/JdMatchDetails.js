"use client";

import React from "react";
import { CheckCircle, Target, Zap, BarChart3, Search, TrendingUp, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const JdMatchDetails = () => {
  const features = [
    {
      title: "Resume upload",
      description: "PDF/DOC format support for easy resume parsing.",
      icon: <Target size={32} />,
      color: "#3b82f6",
      bg: "#3b82f615"
    },
    {
      title: "Job description input",
      description: "Paste or upload the JD directly into the tool.",
      icon: <Search size={32} />,
      color: "#3b82f6",
      bg: "#3b82f615"
    },
    {
      title: "ATS match score",
      description: "Get a clear 0–100% score indicating your fit.",
      icon: <BarChart3 size={32} />,
      color: "#3b82f6",
      bg: "#3b82f615"
    },
    {
      title: "Keyword gap analysis",
      description: "Identify critical missing keywords.",
      icon: <Zap size={32} />,
      color: "#3b82f6",
      bg: "#3b82f615"
    },
    {
      title: "Optimization suggestions",
      description: "Actionable tips for better ranking.",
      icon: <Target size={32} />,
      color: "#3b82f6",
      bg: "#3b82f615"
    }
  ];

  const whoShouldUse = ["Job seekers aiming to improve ATS performance","Recruiters screening candidates efficiently","Staffing firms optimizing shortlisting processes"];

  return (
    <div className="jd-match-details" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      <section className="section-gap bg-white" style={{ paddingBottom: '0' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" data-wow-delay=".3s" style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', color: '#3b82f6', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>
                  <i className="tji-box" style={{ marginRight: '8px' }}></i>Comprehensive Features
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, WebkitTextFillColor: '#0f172a' }}>
                  Resume vs Job <span style={{ color: '#3b82f6' }}>Description Match Tool</span>
                </h2>
                <p className="sec-desc mt-4" style={{ fontSize: '20px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0' }}>
                  Improve your chances of getting shortlisted with our Resume vs Job Description Match Tool. This tool compares your resume against any job description and provides a detailed ATS match score, keyword gaps, and actionable recommendations to optimize your profile.
                </p>
              </div>
            </div>
          </div>

          <div className="row row-gap-4 mt-5 justify-content-center">
            {features.map((item, idx) => (
              <div key={idx} className="col-lg-4 col-md-6 mb-4">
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

      <section className="section-gap" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
               <div className="sec-heading">
                <span className="sub-title" style={{ color: '#3b82f6', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Our Methodology</span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px', color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>How It Works</h2>
                <p className="sec-desc" style={{ fontSize: '18px', marginBottom: '32px', lineHeight: 1.6 }}>
                  Upload your resume and paste the job description. The tool analyzes both documents using AI to generate a match score and highlight missing keywords and skills.
                </p>
               </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
               <motion.div 
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 style={{ 
                   background: '#ffffff', padding: '48px', borderRadius: '40px', 
                   boxShadow: '0 20px 40px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0',
                   position: 'relative'
                 }}
               >
                 <div style={{ position: 'absolute', top: '-20px', right: '40px', padding: '12px 24px', background: '#3b82f6', color: '#fff', borderRadius: '100px', fontWeight: 800, fontSize: '14px', boxShadow: '0 10px 20px #3b82f640' }}>
                    Who Should Use This
                 </div>
                 <h4 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '20px', color: '#0f172a' }}>Target Audience</h4>
                 <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {whoShouldUse.map((who, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontWeight: 700, color: '#334155' }}>
                        <CheckCircle size={20} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} /> <span>{who}</span>
                      </li>
                    ))}
                 </ul>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap bg-white">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ 
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', 
              borderRadius: '48px', 
              padding: 'min(80px, 10vw) min(60px, 8vw)', 
              color: '#ffffff',
              boxShadow: '0 40px 100px -20px #3b82f660',
              position: 'relative',
              overflow: 'visible'
            }}
          >
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', marginBottom: '24px', lineHeight: 1.1 }}>
                  Check your resume match score and optimize your chances of getting hired.
                </h2>
                <div className="row mt-5">
                   <div className="col-md-6 mb-4">
                      <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '24px', height: '100%' }}>
                         <TrendingUp size={24} style={{ marginBottom: '16px' }} />
                         <h5 style={{ fontWeight: 800, marginBottom: '12px' }}>Built for Outcomes</h5>
                         <p style={{ fontSize: '14px', margin: 0, opacity: 0.8 }}>Optimize for global hiring standards and improve results.</p>
                      </div>
                   </div>
                   <div className="col-md-6 mb-4">
                      <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '24px', height: '100%' }}>
                         <ShieldCheck size={24} style={{ marginBottom: '16px' }} />
                         <h5 style={{ fontWeight: 800, marginBottom: '12px' }}>Safe & Secure</h5>
                         <p style={{ fontSize: '14px', margin: 0, opacity: 0.8 }}>Your data is processed securely and never shared.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default JdMatchDetails;
