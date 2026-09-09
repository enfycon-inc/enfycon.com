"use client";

import React from "react";
import { 
  CheckCircle, 
  FileText, 
  Zap, 
  UserCheck, 
  Layout, 
  Award,
  Settings,
  ShieldCheck,
  TrendingUp,
  Cpu,
  BarChart3,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

const ResumeAnalyzerDetails = () => {
  const howItWorks = [
    {
      title: "1. ATS Compatibility Score",
      description: "We simulate real-world ATS behavior to evaluate your resume's structure, keywords, and readability.",
      items: [
        "Resume parsing accuracy",
        "Keyword alignment with job roles",
        "Structure and readability",
        "Industry relevance"
      ],
      goal: "Goal: Ensure your resume gets through the system.",
      icon: <Cpu size={32} />,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.05)"
    },
    {
      title: "2. Recruiter Impact Score",
      description: "Once past ATS, your resume must impress humans. We analyze content quality and professionalism.",
      items: [
        "Clarity and quality of content",
        "Achievement-based storytelling",
        "Grammar, tone, and professionalism",
        "Overall impact and credibility"
      ],
      goal: "Goal: Ensure your resume gets shortlisted.",
      icon: <UserCheck size={32} />,
      color: "#6366f1",
      bg: "rgba(99, 102, 241, 0.05)"
    }
  ];

  const checklistCategories = [
    {
      category: "Content Quality",
      icon: <FileText size={24} />,
      color: "#3b82f6",
      items: ["ATS parsing rate", "Repetition of words", "Grammar & spelling accuracy", "Content depth & clarity"]
    },
    {
      category: "Format & Structure",
      icon: <Layout size={24} />,
      color: "#6366f1",
      items: ["File format & size", "Resume length", "Bullet point clarity", "Margin & spacing consistency"]
    },
    {
      category: "Skills Optimization",
      icon: <Zap size={24} />,
      color: "#a855f7",
      items: ["Relevant hard skills", "Essential soft skills", "Industry-based skill suggestions", "Keyword density & placement"]
    },
    {
      category: "Core Sections Check",
      icon: <Settings size={24} />,
      color: "#22c55e",
      items: ["Contact information accuracy", "Essential sections presence", "Personal branding & positioning", "Professional profile links"]
    },
    {
      category: "Style & Presentation",
      icon: <Award size={24} />,
      color: "#f97316",
      items: ["Resume design quality", "Professional email usage", "Active voice usage", "Avoidance of buzzwords & clichés"]
    },
    {
      category: "Experience & Impact",
      icon: <TrendingUp size={24} />,
      color: "#06b6d4",
      items: ["Action verb strength", "Quantified metrics & ROI", "Career progression timeline", "Role-relevant accomplishments"]
    }
  ];

  return (
    <div className="resume-analyzer-details" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      {/* How It Works Section - Styled like Products Page Header */}
      <section className="section-gap bg-white" style={{ position: 'relative', paddingBottom: '0' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', color: '#4361ee', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>
                  <i className="tji-box" style={{ marginRight: '8px' }}></i>Our Process
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '38px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, WebkitTextFillColor: '#0f172a' }}>
                  How enfycon’s AI Evaluation Works
                </h2>
                <p className="sec-desc mt-4" style={{ fontSize: '20px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0' }}>
                  Most resumes fail before they even reach a recruiter. We use a dual-layer evaluation system 
                  to ensure your document is optimized for both robots and humans.
                </p>
              </div>
            </div>
          </div>

          <div className="row row-gap-4 mt-5">
            {howItWorks.map((item, idx) => (
              <div key={idx} className="col-lg-6">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="industry-card"
                  style={{ 
                    padding: '48px', 
                    borderRadius: '32px', 
                    background: '#f8fafc', 
                    border: '1px solid #e2e8f0',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{ width: '64px', height: '64px', background: item.bg, color: item.color, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '32px' }}>
                    {item.icon}
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', letterSpacing: '-0.02em' }}>{item.title}</h3>
                  <p style={{ fontSize: '18px', color: '#64748b', marginBottom: '32px', lineHeight: 1.6 }}>{item.description}</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px', flex: 1 }}>
                    {item.items.map((li, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <CheckCircle size={18} style={{ color: '#10b981' }} />
                        <span style={{ fontSize: '18px', fontWeight: 600, color: '#334155' }}>{li}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div style={{ paddingTop: '24px', borderTop: '1px solid #e2e8f0' }}>
                    <span style={{ fontWeight: 800, color: item.color, fontSize: '18px' }}>{item.goal}</span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 16-Point Checklist Section - Styled like Products Grid */}
      <section className="section-gap" style={{ background: '#f8fafc' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <i className="tji-box"></i>Quality Assurance
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>
                  16-Point Optimization Checklist
                </h2>
                <p className="sec-desc mt-3">
                  Our AI evaluates your resume across these critical categories to guarantee success.
                </p>
              </div>
            </div>
          </div>

          <div className="row row-gap-4">
            {checklistCategories.map((cat, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="industry-card"
                  style={{ background: '#ffffff', padding: '32px', height: '100%' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ padding: '12px', background: `${cat.color}15`, color: cat.color, borderRadius: '12px' }}>
                      {cat.icon}
                    </div>
                    <h4 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>{cat.category}</h4>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {cat.items.map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'start', gap: '10px', marginBottom: '12px', color: '#64748b', fontSize: '16px', lineHeight: 1.4 }}>
                        <div style={{ marginTop: '8px', width: '6px', height: '6px', borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Enhancement Section - CTA Style */}
      <section className="section-gap bg-white">
        <div className="container">
          <div style={{ 
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
            borderRadius: '48px', 
            padding: 'min(80px, 10vw) min(60px, 8vw)', 
            position: 'relative', 
            overflow: 'visible',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
          }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'linear-gradient(to left, rgba(59, 130, 246, 0.1), transparent)', pointerEvents: 'none' }} />
            
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: '#fbbf24', fontSize: '14px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '24px' }}>
                  <Sparkles size={18} fill="#fbbf24" /> Instant Upgrade
                </div>
                <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', marginBottom: '24px', lineHeight: 1.1 }}>
                  AI-Powered Enhancement
                </h2>
                <p style={{ fontSize: '20px', color: '#94a3b8', marginBottom: '40px', lineHeight: 1.6 }}>
                  Go beyond checking—upgrade your resume instantly. Our AI neural network helps you rewrite, optimize, and stand out.
                </p>
                <div className="row">
                  {[
                    "Rewrite for specific roles",
                    "Generate strong summaries",
                    "Add industry-relevant skills",
                    "Remove weak, filler content"
                  ].map((item, idx) => (
                    <div key={idx} className="col-md-6 mb-3">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#f8fafc', fontWeight: 600 }}>
                        <CheckCircle size={18} style={{ color: '#60a5fa' }} />
                        {item}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', padding: '40px', borderRadius: '40px', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                >
                   <div style={{ height: '12px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '6px', width: '70%', marginBottom: '16px' }} />
                   <div style={{ height: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', width: '100%', marginBottom: '16px' }} />
                   <div style={{ height: '12px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', width: '85%', marginBottom: '32px' }} />
                   <div style={{ padding: '20px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '24px', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <CheckCircle size={16} style={{ color: '#4ade80' }} />
                        <span style={{ fontSize: '14px', color: '#ffffff', fontWeight: 800 }}>OPTIMIZED</span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#a7f3d0', margin: 0 }}>Ready for submission.</p>
                   </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResumeAnalyzerDetails;
