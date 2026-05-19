"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const resultRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
      setStep(1);
      setIsModalOpen(true);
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

      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isModalOpen && result && (
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '20px', boxSizing: 'border-box'
            }}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                style={{
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                  background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)'
                }}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                style={{
                  position: 'relative', width: '100%', maxWidth: '1000px',
                  maxHeight: '90vh', background: '#ffffff', borderRadius: '32px',
                  boxShadow: '0 25px 70px rgba(0,0,0,0.3)', border: '1px solid rgba(0,0,0,0.05)',
                  display: 'flex', flexDirection: 'column', zIndex: 100000, overflow: 'hidden'
                }}
              >
                <div style={{
                  padding: '25px 40px', borderBottom: '1px solid #f1f5f9',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: '#ffffff', flexShrink: 0
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: `${BRAND_COLOR}15`, color: BRAND_COLOR, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Sparkles size={20} fill={BRAND_COLOR} style={{ color: BRAND_NAVY }} />
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, margin: 0 }}>Career Gap & Roadmap Analysis</h2>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    style={{
                      width: '40px', height: '40px', background: '#f1f5f9', border: 'none',
                      borderRadius: '50%', color: '#64748b', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '18px', fontWeight: 'bold', transition: 'all 0.2s', outline: 'none'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#e2e8f0'}
                    onMouseLeave={e => e.currentTarget.style.background = '#f1f5f9'}
                  >
                    ✕
                  </button>
                </div>

                <div style={{
                  padding: '40px', overflowY: 'auto', flex: 1,
                  display: 'flex', flexDirection: 'column', gap: '30px'
                }}>
                  <div style={{ background: '#f8fafc', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
                      <span style={{ padding: '10px 20px', border: `2px solid ${BRAND_COLOR}`, color: BRAND_NAVY, borderRadius: '16px', fontWeight: 800, fontSize: '15px' }}>
                        {currentRole}
                      </span>
                      <ArrowRight size={24} style={{ color: BRAND_COLOR }} />
                      <span style={{ padding: '10px 20px', background: BRAND_COLOR, color: BRAND_NAVY, borderRadius: '16px', fontWeight: 800, fontSize: '15px' }}>
                        {targetRole}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginTop: '20px' }}>
                      <div>
                        <h4 style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Expert Role Overview</h4>
                        <p style={{ fontSize: '16px', color: BRAND_NAVY, fontWeight: 700, lineHeight: 1.5, margin: 0 }}>{result.targetRoleOverview}</p>
                      </div>
                      <div style={{ background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: BRAND_NAVY, fontWeight: 800, fontSize: '13px', marginBottom: '6px' }}>
                          <Calendar size={16} style={{ color: BRAND_COLOR }} /> ESTIMATED TIMELINE
                        </div>
                        <p style={{ fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, margin: 0 }}>{result.estimatedTimeline}</p>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
                    <div style={{ background: '#fef2f2', borderRadius: '24px', padding: '30px', border: '1px solid #fee2e2' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#991b1b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Target size={24} style={{ color: '#ef4444' }} /> Hard Skills Gaps
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {result.missingHardSkills.map((s, i) => (
                          <span key={i} style={{ padding: '8px 16px', background: '#fee2e2', border: '1px solid #fecaca', borderRadius: '100px', fontSize: '14px', fontWeight: 700, color: '#991b1b' }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ background: '#fffbeb', borderRadius: '24px', padding: '30px', border: '1px solid #fef3c7' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#92400e', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap size={24} style={{ color: '#f59e0b' }} /> Essential Soft Skills
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {result.missingSoftSkills.map((s, i) => (
                          <span key={i} style={{ padding: '8px 16px', background: '#fef3c7', border: '1px solid #fde68a', borderRadius: '100px', fontSize: '14px', fontWeight: 700, color: '#92400e' }}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: '#ffffff', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ fontSize: '22px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '30px', textAlign: 'center' }}>Strategic Learning Roadmap</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', position: 'relative', maxWidth: '700px', margin: '0 auto' }}>
                      <div style={{ position: 'absolute', top: '0', bottom: '0', left: '19px', width: '2px', background: 'rgba(76, 201, 240, 0.4)', zIndex: 0 }}></div>
                      {result.priorityRoadmap.map((phase, i) => (
                        <div key={i} style={{ display: 'flex', gap: '20px', position: 'relative', zIndex: 1 }}>
                          <div style={{ width: '40px', height: '40px', background: BRAND_COLOR, color: BRAND_NAVY, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '16px', border: '4px solid #fff', boxShadow: '0 2px 6px rgba(0,0,0,0.1)', flexShrink: 0 }}>
                            {i + 1}
                          </div>
                          <div style={{ flex: 1, background: '#f8fafc', padding: '24px', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                            <h4 style={{ fontSize: '18px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '8px' }}>{phase.phase}</h4>
                            <div style={{ display: 'inline-block', padding: '4px 12px', background: `${BRAND_COLOR}20`, color: BRAND_NAVY, borderRadius: '100px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '16px' }}>
                              Focus: {phase.focus}
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                              {phase.items.map((item, j) => (
                                <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', background: '#fff', border: '1px solid #f1f5f9', borderRadius: '8px', fontSize: '13px', color: '#475569', fontWeight: 700 }}>
                                  <CheckCircle size={14} style={{ color: BRAND_COLOR }} /> {item}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    background: `linear-gradient(135deg, ${BRAND_NAVY} 0%, #1e293b 100%)`,
                    borderRadius: '24px', padding: '40px', color: '#fff', textAlign: 'center',
                    position: 'relative', overflow: 'hidden'
                  }}>
                    <div style={{ width: '48px', height: '48px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fbbf24', margin: '0 auto 20px' }}>
                      <Lightbulb size={24} fill="rgba(251, 191, 36, 0.2)" />
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '10px' }}>Enfycon Career Tip</h3>
                    <p style={{ fontSize: '16px', fontStyle: 'italic', opacity: 0.9, maxWidth: '600px', margin: '0 auto', lineHeight: 1.5 }}>
                      "{result.expertTip}"
                    </p>
                  </div>
                </div>

                <div style={{
                  padding: '20px 40px', borderTop: '1px solid #f1f5f9',
                  display: 'flex', justifyContent: 'center', background: '#ffffff', flexShrink: 0
                }}>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    style={{
                      padding: '12px 40px', background: BRAND_NAVY, color: '#fff',
                      borderRadius: '100px', fontSize: '16px', fontWeight: 800,
                      border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                      boxShadow: '0 4px 12px rgba(15,23,42,0.15)'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    Close Roadmap
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
      </AnimatePresence>
    </div>
  );
}
