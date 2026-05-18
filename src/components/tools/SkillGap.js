"use client";

import React, { useState, useRef, useEffect } from "react";
import { triggerLeadModal } from '@/utils/leadModal';
import { 
  LineChart, 
  Map, 
  Target, 
  RefreshCw, 
  CheckCircle,
  Zap,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Calendar,
  Lightbulb,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND_COLOR = "#4cc9f0";
const BRAND_NAVY = "#0f172a";

export default function SkillGap() {
  const [currentRole, setCurrentRole] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Input, 2: Analyzing, 3: Results
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (step === 3 && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [step]);

  const handleAnalysis = async () => {
    if (!currentRole.trim() || !targetRole.trim()) {
      setError("Please enter both your current and target roles.");
      return;
    }

    setLoading(true);
    setStep(2);
    setError(null);

    triggerLeadModal(async () => {
      try {
        const resp = await fetch("/api/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentRole, targetRole })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error);
      setResult(data);
      setStep(3);
    } catch (err) {
      setError(err.message);
      setStep(1);
      } finally {
        setLoading(false);
      }
    });
  };

  const reset = () => {
    setStep(1);
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '10px' }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              padding: '100px 40px', textAlign: 'center', 
              background: '#ffffff',
              borderRadius: '80px', border: '1px solid #e2e8f0',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.08)',
              position: 'relative', overflow: 'hidden'
            }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top left, rgba(76, 201, 240, 0.03) 0%, transparent 50%)', pointerEvents: 'none' }} />
            
            <div style={{ marginBottom: '48px' }}>
              <div style={{ 
                display: 'inline-flex', alignItems: 'center', gap: 10, 
                color: BRAND_COLOR, fontWeight: 900, fontSize: '13px', 
                textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '32px',
                background: `${BRAND_COLOR}10`, padding: '10px 28px', borderRadius: '100px',
                border: `1px solid ${BRAND_COLOR}20`
              }}>
                <Sparkles size={14} fill={BRAND_COLOR} /> Career Roadmap Generator
              </div>
              <h2 style={{ fontSize: '56px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '24px', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                Bridge the Gap
              </h2>
              <p style={{ color: '#64748b', fontSize: '22px', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Enter your current and target roles to identify missing skills and get your custom learning roadmap.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', marginBottom: '48px', maxWidth: '1000px', margin: '0 auto 48px auto' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Role</label>
                <input 
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="e.g. Junior Developer"
                  style={{ 
                    width: '100%', padding: '24px', borderRadius: '24px', border: '2px solid #f1f5f9', 
                    background: '#fbfcfd', fontSize: '18px', fontWeight: 600, color: BRAND_NAVY, outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={e => { e.target.style.borderColor = BRAND_COLOR; e.target.style.background = '#fff'; }}
                  onBlur={e => { e.target.style.borderColor = '#f1f5f9'; e.target.style.background = '#fbfcfd'; }}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>Target Role</label>
                <input 
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. US IT Recruiter"
                  style={{ 
                    width: '100%', padding: '24px', borderRadius: '24px', border: '2px solid #f1f5f9', 
                    background: '#fbfcfd', fontSize: '18px', fontWeight: 600, color: BRAND_NAVY, outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={e => { e.target.style.borderColor = BRAND_COLOR; e.target.style.background = '#fff'; }}
                  onBlur={e => { e.target.style.borderColor = '#f1f5f9'; e.target.style.background = '#fbfcfd'; }}
                />
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                  maxWidth: '600px', margin: '0 auto 32px', padding: '16px 24px', background: '#fff1f2', 
                  color: '#e11d48', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center',
                  border: '1px solid #ffe4e6', fontWeight: 600
                }}
              >
                <AlertCircle size={20} /> {error}
              </motion.div>
            )}

            <button
              onClick={handleAnalysis}
              style={{
                width: '100%', maxWidth: '400px', padding: '24px', background: BRAND_COLOR, color: BRAND_NAVY,
                borderRadius: '24px', fontWeight: 900, fontSize: '20px', border: 'none',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                boxShadow: `0 20px 40px ${BRAND_COLOR}30`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Generate Learning Roadmap <Map size={20} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ textAlign: 'center', padding: '120px 0', minHeight: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative', marginBottom: '48px' }}>
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{ position: 'absolute', inset: -60, background: `${BRAND_COLOR}20`, borderRadius: '50%', filter: 'blur(50px)' }}
              />
              <BookOpen size={64} style={{ color: BRAND_COLOR, position: 'relative', zIndex: 1 }} className="animate-bounce" />
            </div>
            <h3 style={{ fontSize: '36px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '16px' }}>Mapping Your Future...</h3>
            <p style={{ color: '#64748b', fontSize: '20px', maxWidth: '500px', lineHeight: 1.6 }}>
              Calculating skill overlaps and analyzing 10,000+ industry data points.
            </p>
          </motion.div>
        )}

        {step === 3 && result && (
          <motion.div
            ref={resultRef}
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
          >
            {/* Header Summary */}
            <div style={{ background: '#fff', borderRadius: '48px', padding: '60px', boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9', position: 'relative', overflow: 'hidden' }}>
               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '8px', background: BRAND_COLOR }} />
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                  <div style={{ padding: '10px 24px', background: `${BRAND_COLOR}10`, color: BRAND_NAVY, borderRadius: '100px', fontWeight: 900, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Career Gap Analysis Complete
                  </div>
                  <button onClick={reset} style={{ background: 'none', border: 'none', color: '#64748b', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
                    <RefreshCw size={18} /> New Analysis
                  </button>
               </div>

               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
                  <div style={{ padding: '12px 24px', border: `2px solid ${BRAND_COLOR}`, color: BRAND_NAVY, borderRadius: '24px', fontWeight: 900, fontSize: '18px' }}>
                    {currentRole}
                  </div>
                  <div style={{ alignSelf: 'center', color: BRAND_COLOR }}>
                    <ArrowRight size={32} />
                  </div>
                  <div style={{ padding: '12px 24px', background: BRAND_COLOR, color: BRAND_NAVY, borderRadius: '24px', fontWeight: 900, fontSize: '18px' }}>
                    {targetRole}
                  </div>
               </div>

               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>Expert Role Overview</h4>
                    <p style={{ fontSize: '20px', color: BRAND_NAVY, fontWeight: 700, lineHeight: 1.5, margin: 0 }}>{result.targetRoleOverview}</p>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '32px', borderRadius: '32px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: BRAND_COLOR, fontWeight: 900, fontSize: '15px', marginBottom: '12px', textTransform: 'uppercase' }}>
                       <Calendar size={20} /> Estimated Roadmap Duration
                    </div>
                    <p style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, margin: 0 }}>{result.estimatedTimeline}</p>
                  </div>
               </div>
            </div>

            {/* Missing Skills Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
               <div style={{ background: '#fff', borderRadius: '32px', padding: '40px', border: '1px solid #f1f5f9', boxShadow: '0 20px 40px rgba(0,0,0,0.03)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '32px' }}>
                     <div style={{ width: '40px', height: '40px', background: '#fef2f2', color: '#ef4444', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Target size={24} />
                     </div>
                     Hard Skills Gaps
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    {result.missingHardSkills.map((s, i) => (
                      <span key={i} style={{ padding: '10px 20px', background: '#fef2f2', border: '1px solid #fee2e2', color: '#dc2626', borderRadius: '16px', fontSize: '15px', fontWeight: 700 }}>
                        {s}
                      </span>
                    ))}
                  </div>
               </div>
               <div style={{ background: '#fff', borderRadius: '32px', padding: '40px', border: '1px solid #f1f5f9', boxShadow: '0 20px 40px rgba(0,0,0,0.03)' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '32px' }}>
                     <div style={{ width: '40px', height: '40px', background: '#fffbeb', color: '#f59e0b', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Zap size={24} />
                     </div>
                     Essential Soft Skills
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    {result.missingSoftSkills.map((s, i) => (
                      <span key={i} style={{ padding: '10px 20px', background: '#fffbeb', border: '1px solid #fef3c7', color: '#d97706', borderRadius: '16px', fontSize: '15px', fontWeight: 700 }}>
                        {s}
                      </span>
                    ))}
                  </div>
               </div>
            </div>

            {/* Roadmap Steps */}
            <div style={{ background: '#fff', borderRadius: '48px', padding: '60px', border: '1px solid #f1f5f9', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
               <h4 style={{ fontSize: '36px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '60px', textAlign: 'center' }}>Your Strategic Learning Roadmap</h4>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                  <div style={{ position: 'absolute', top: '0', bottom: '0', left: '23px', width: '2px', background: 'rgba(76, 201, 240, 0.4)', zIndex: 0 }}></div>
                  {result.priorityRoadmap.map((phase, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      style={{ display: 'flex', gap: '40px', position: 'relative', zIndex: 1 }}
                    >
                       <div style={{ width: '48px', height: '48px', background: BRAND_COLOR, color: BRAND_NAVY, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '20px', border: '6px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', flexShrink: 0 }}>{i + 1}</div>
                       <div style={{ flex: 1, background: '#fbfcfd', padding: '32px', borderRadius: '32px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
                          <h5 style={{ fontSize: '22px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '12px' }}>{phase.phase}</h5>
                          <div style={{ display: 'inline-block', padding: '6px 16px', background: `${BRAND_COLOR}15`, color: BRAND_NAVY, borderRadius: '100px', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '24px', letterSpacing: '1px' }}>
                             Focus: {phase.focus}
                          </div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                             {phase.items.map((item, j) => (
                               <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', background: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', fontSize: '15px', color: '#475569', fontWeight: 700 }}>
                                  <CheckCircle size={18} style={{ color: BRAND_COLOR }} /> {item}
                               </div>
                             ))}
                          </div>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </div>

            {/* Pro Tip Box */}
            <div style={{ 
              background: `linear-gradient(135deg, ${BRAND_NAVY} 0%, #1e293b 100%)`, 
              padding: '60px', borderRadius: '48px', textAlign: 'center', color: '#fff',
              position: 'relative', overflow: 'hidden'
            }}>
               <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(76, 201, 240, 0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
               
               <div style={{ width: '80px', height: '80px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fbbf24', margin: '0 auto 32px' }}>
                  <Lightbulb size={40} fill="rgba(251, 191, 36, 0.2)" />
               </div>
               <h3 style={{ fontSize: '32px', fontWeight: 900, marginBottom: '20px' }}>Enfycon Career Tip</h3>
               <p style={{ fontSize: '22px', fontStyle: 'italic', opacity: 0.9, maxWidth: '800px', margin: '0 auto 48px', lineHeight: 1.6 }}>
                 "{result.expertTip}"
               </p>
               <button 
                 onClick={() => window.location.href = '/career'}
                 style={{ background: '#fff', color: BRAND_NAVY, padding: '24px 56px', borderRadius: '100px', fontWeight: 900, fontSize: '18px', border: 'none', cursor: 'pointer', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
               >
                 Discover Career Opportunities <ArrowRight size={22} style={{ marginLeft: '12px' }} />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
