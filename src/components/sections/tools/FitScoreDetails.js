"use client";

import React from "react";
import { 
  CheckCircle, 
  Target, 
  Zap, 
  BarChart3, 
  FileSearch, 
  Award,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Search
} from "lucide-react";
import { motion } from "framer-motion";

const FitScoreDetails = () => {
  const features = [
    {
      title: "Match Percentage Score",
      description: "See exactly how closely your profile aligns with the job requirements using our advanced neural matching.",
      icon: <Target size={32} />,
      color: "#7209b7",
      bg: "rgba(114, 9, 183, 0.05)"
    },
    {
      title: "Keyword Match Analysis",
      description: "Identify missing keywords, high-impact skills to add, and industry-specific terminology gaps.",
      icon: <Search size={32} />,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.05)"
    },
    {
      title: "Skills Gap Breakdown",
      description: "Understand what's stopping you from getting shortlisted, from missing hard skills to weak competencies.",
      icon: <BarChart3 size={32} />,
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.05)"
    },
    {
      title: "Optimization Suggestions",
      description: "Get AI-backed recommendations to improve alignment and strengthen your positioning for the role.",
      icon: <Zap size={32} />,
      color: "#f59e0b",
      bg: "rgba(245, 158, 11, 0.05)"
    }
  ];

  const parameters = [
    "Skill alignment",
    "Experience relevance",
    "Keyword density",
    "Role-specific requirements",
    "ATS compatibility"
  ];

  return (
    <div className="fit-score-details" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      {/* What You'll Get Section */}
      <section className="section-gap bg-white" style={{ paddingBottom: '0' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" data-wow-delay=".3s" style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', color: '#4361ee', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>
                  <i className="tji-box" style={{ marginRight: '8px' }}></i>Comprehensive Analysis
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, WebkitTextFillColor: '#0f172a' }}>
                  Analyze Your Fit in <span style={{ color: '#4361ee' }}>2 Simple Steps</span>
                </h2>
                <p className="sec-desc mt-4" style={{ fontSize: '20px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0' }}>
                  Paste the job description, upload your resume, and let our AI do the rest. 
                  Get instant insights into your hiring potential.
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

      {/* How It Works Section */}
      <section className="section-gap" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
               <div className="sec-heading">
                <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Our Methodology</span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px', color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>How It Works</h2>
                <p className="sec-desc" style={{ fontSize: '18px', marginBottom: '32px' }}>
                  Our AI compares your resume with the job description across key parameters to generate 
                  a Fit Score that reflects your real-world hiring potential.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                  {parameters.map((p, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle size={18} style={{ color: '#7209b7' }} />
                      <span style={{ fontWeight: 700, color: '#334155', fontSize: '18px' }}>{p}</span>
                    </div>
                  ))}
                </div>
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
                 <div style={{ position: 'absolute', top: '-20px', right: '40px', padding: '12px 24px', background: '#7209b7', color: '#fff', borderRadius: '100px', fontWeight: 800, fontSize: '14px', boxShadow: '0 10px 20px rgba(114, 9, 183, 0.3)' }}>
                    Pro Tip
                 </div>
                 <h4 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '20px', color: '#0f172a' }}>Don't send the same resume everywhere.</h4>
                 <p style={{ color: '#64748b', fontSize: '17px', marginBottom: '32px', lineHeight: 1.6 }}>
                   Use this tool before applying to:
                 </p>
                 <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Customize your resume
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Improve match score
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 700, color: '#334155' }}>
                      <CheckCircle size={20} style={{ color: '#10b981' }} /> Increase interview chances
                    </li>
                 </ul>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section className="section-gap bg-white">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{ 
              background: 'linear-gradient(135deg, #7209b7 0%, #3a0ca3 100%)', 
              borderRadius: '48px', 
              padding: 'min(80px, 10vw) min(60px, 8vw)', 
              color: '#ffffff',
              boxShadow: '0 40px 100px -20px rgba(114, 9, 183, 0.4)',
              position: 'relative',
              overflow: 'visible'
            }}
          >
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', marginBottom: '24px', lineHeight: 1.1 }}>
                  Recruiters don't read every resume.
                </h2>
                <p style={{ fontSize: '20px', opacity: 0.9, marginBottom: '40px', lineHeight: 1.6 }}>
                  They shortlist candidates who match job requirements closely and use the right keywords. 
                  This tool ensures you don't get filtered out by ATS systems or human gatekeepers.
                </p>
                <div className="row">
                   <div className="col-md-6 mb-4">
                      <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '24px', height: '100%' }}>
                         <TrendingUp size={24} style={{ marginBottom: '16px' }} />
                         <h5 style={{ fontWeight: 800, marginBottom: '12px' }}>Built for Real Outcomes</h5>
                         <p style={{ fontSize: '14px', margin: 0, opacity: 0.8 }}>Optimize for global hiring standards and improve shortlisting probability.</p>
                      </div>
                   </div>
                   <div className="col-md-6 mb-4">
                      <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '24px', height: '100%' }}>
                         <ShieldCheck size={24} style={{ marginBottom: '16px' }} />
                         <h5 style={{ fontWeight: 800, marginBottom: '12px' }}>Safe & Secure</h5>
                         <p style={{ fontSize: '14px', margin: 0, opacity: 0.8 }}>Your data is processed securely and never shared without your consent.</p>
                      </div>
                   </div>
                </div>
              </div>
              <div className="col-lg-4 text-center d-none d-lg-block">
                <motion.div 
                   animate={{ scale: [1, 1.05, 1] }}
                   transition={{ duration: 3, repeat: Infinity }}
                   style={{ width: '200px', height: '200px', border: '10px solid rgba(255, 255, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}
                >
                   <div style={{ fontSize: '48px', fontWeight: 900 }}>92%</div>
                </motion.div>
                <p style={{ marginTop: '20px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px' }}>Target Match</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FitScoreDetails;
