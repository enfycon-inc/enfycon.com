"use client";

import React from "react";
import { 
  CheckCircle, 
  Mic, 
  Target,
  Sparkles,
  Brain,
  Play,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  ShieldCheck,
  Zap,
  Award
} from "lucide-react";
import { motion } from "framer-motion";

const InterviewSimulatorDetails = () => {
  const experiences = [
    {
      title: "Real Interview Environment",
      description: "Simulated interview flow designed to mirror actual hiring processes with role-specific questions and timed responses.",
      icon: <Target size={32} />,
      color: "#f72585",
      bg: "rgba(247, 37, 133, 0.05)",
      bullets: ["Role-specific questions", "Timed responses", "Adaptive questioning"]
    },
    {
      title: "AI-Powered Feedback",
      description: "After every session, get deep insights on answer quality, communication skills, and confidence levels.",
      icon: <Brain size={32} />,
      color: "#7209b7",
      bg: "rgba(114, 9, 183, 0.05)",
      bullets: ["Answer quality & clarity", "Communication skills", "Confidence & structure"]
    },
    {
      title: "Personalized Improvement Plan",
      description: "Know exactly what to fix with a custom roadmap for weak answers and better response framing.",
      icon: <TrendingUp size={32} />,
      color: "#3b82f6",
      bg: "rgba(59, 130, 246, 0.05)",
      bullets: ["Weak answers correction", "Missing points identification", "Response framing"]
    },
    {
      title: "Industry-Level Question Bank",
      description: "Practice with questions based on real job interviews and current global hiring trends.",
      icon: <ShieldCheck size={32} />,
      color: "#10b981",
      bg: "rgba(16, 185, 129, 0.05)",
      bullets: ["Real job interviews", "Current hiring trends", "Global standards"]
    }
  ];

  const faqs = [
    {
      question: "What is an Interview Simulator?",
      answer: "It’s an AI-powered tool that mimics real interview scenarios and helps you practice with instant feedback."
    },
    {
      question: "Can it replace real interviews?",
      answer: "No—but it prepares you to perform better in them by building muscle memory and confidence."
    },
    {
      question: "Is it role-specific?",
      answer: "Yes. Questions and feedback are tailored to your selected role and experience level."
    },
    {
      question: "How many times can I practice?",
      answer: "Unlimited. The more you practice, the better you perform under pressure."
    }
  ];

  return (
    <div className="interview-simulator-details" style={{ fontFamily: 'var(--tj-ff-body)', color: '#334155' }}>
      {/* Introduction Section */}
      <section className="section-gap bg-white" style={{ paddingBottom: '0' }}>
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10 text-center">
              <div className="sec-heading">
                <span className="sub-title" data-wow-delay=".3s" style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', color: '#4361ee', letterSpacing: '1px', display: 'block', marginBottom: '16px' }}>
                  <i className="tji-box" style={{ marginRight: '8px' }}></i>Practice Like It’s Real. Perform Like a Pro.
                </span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, WebkitTextFillColor: '#0f172a' }}>
                  enfycon <span style={{ color: '#4361ee' }}>interview simulator</span>
                </h2>
                <p className="sec-desc mt-4" style={{ fontSize: '20px', color: '#64748b', maxWidth: '900px', margin: '24px auto 0', lineHeight: 1.6 }}>
                  Interviews don’t test knowledge—they test execution under pressure. 
                  Experience real interview scenarios, get instant feedback, and build the 
                  confidence to perform when it actually matters.
                </p>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-12">
               <h3 className="text-center mb-5" style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a' }}>What You’ll Experience</h3>
            </div>
          </div>

          <div className="row row-gap-4">
            {experiences.map((item, idx) => (
              <div key={idx} className="col-lg-3 col-md-6">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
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
                  <h3 style={{ fontSize: '22px', fontWeight: 900, color: '#0f172a', marginBottom: '16px' }}>{item.title}</h3>
                  <p style={{ fontSize: '16px', color: '#64748b', lineHeight: 1.6, marginBottom: '20px' }}>{item.description}</p>
                  <div style={{ marginTop: 'auto' }}>
                     {item.bullets.map((bullet, bidx) => (
                       <div key={bidx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '14px', color: '#475569', marginBottom: '8px' }}>
                          <CheckCircle size={16} style={{ color: item.color, marginTop: '3px', flexShrink: 0 }} />
                          <span>{bullet}</span>
                       </div>
                     ))}
                  </div>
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
                <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Intelligent Simulation</span>
                <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '24px', color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>How It Works</h2>
                <p className="sec-desc" style={{ fontSize: '18px', marginBottom: '32px', color: '#64748b' }}>
                  Our AI simulates an interviewer that asks role-specific questions and 
                  evaluates your responses in real-time to score your performance objectively.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                    {[
                      "Asks role-specific questions",
                      "Evaluates your responses in real-time",
                      "Scores your performance objectively",
                      "Recommends targeted improvements"
                    ].map((step, sidx) => (
                      <div key={sidx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <CheckCircle size={22} style={{ color: '#f72585' }} />
                        <span style={{ fontWeight: 700, color: '#0f172a', fontSize: '18px' }}>{step}</span>
                      </div>
                    ))}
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
                 <div style={{ position: 'absolute', top: '-20px', right: '40px', padding: '12px 24px', background: '#f72585', color: '#fff', borderRadius: '100px', fontWeight: 800, fontSize: '14px', boxShadow: '0 10px 20px rgba(247, 37, 133, 0.3)' }}>
                    Pro Tip
                 </div>
                 <h4 style={{ fontSize: '24px', fontWeight: 900, marginBottom: '20px', color: '#0f172a' }}>Master the Delivery</h4>
                 <p style={{ color: '#64748b', fontSize: '17px', marginBottom: '32px', lineHeight: 1.6 }}>
                   Don’t just prepare answers—practice delivery. Focus on clarity, structure (STAR method), and confidence. That’s what interviewers remember.
                 </p>
                 <div style={{ background: '#f1f5f9', padding: '24px', borderRadius: '20px' }}>
                    <h5 style={{ fontWeight: 800, fontSize: '16px', marginBottom: '16px', color: '#334155' }}>Built for Real Results</h5>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#475569', fontSize: '16px' }}>
                          <Zap size={18} style={{ color: '#f59e0b' }} /> Improve confidence under pressure
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#475569', fontSize: '16px' }}>
                          <Zap size={18} style={{ color: '#f59e0b' }} /> Master structured answering
                        </li>
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#475569', fontSize: '16px' }}>
                          <Zap size={18} style={{ color: '#f59e0b' }} /> Align with global expectations
                        </li>
                    </ul>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InterviewSimulatorDetails;
