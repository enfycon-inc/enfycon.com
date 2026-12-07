"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { triggerLeadModal } from '@/utils/leadModal';
import { SHOW_CAREERS } from '@/config/siteConfig';
import { 
  Mic, 
  Video, 
  Play, 
  StopCircle, 
  RefreshCw, 
  CheckCircle,
  MessageSquare,
  Award,
  Zap,
  ArrowRight,
  Sparkles,
  User,
  AlertCircle,
  Volume2,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND_COLOR = "#f72585";
const BRAND_NAVY = "#0f172a";

export default function InterviewSimulator() {
  const [step, setStep] = useState(1); // 1: Setup, 2: Interviewing, 3: Feedback
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("Junior");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [results, setResults] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const resultRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mockQuestions = [
    "Tell me about a time you handled a difficult situation at work.",
    "Why do you want to work for enfycon specifically?",
    "Where do you see your career heading in the next 5 years?",
    "Describe a complex project you led and the outcomes.",
    "How do you handle disagreement within a technical team?"
  ];

  const handleStart = () => {
    if (!role.trim()) return;
    setLoading(true);
    triggerLeadModal(() => {
      setTimeout(() => {
        setStep(2);
        setLoading(false);
      }, 1500);
    });
  };

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setResults({
        confidence: 88,
        clarity: 92,
        technicalScore: 85,
        summary: "Excellent articulation and structure. Your STAR method usage was consistent, though you could improve your eye contact simulation.",
        strengths: ["Clear tone", "Strong leadership examples", "Professional vocabulary"],
        weaknesses: ["Occasional filler words", "Could be more concise in technical explanations"]
      });
      setStep(1);
      setIsModalOpen(true);
      setLoading(false);
    }, 2000);
  };

  const reset = () => {
    setStep(1);
    setCurrentQuestion(0);
    setResults(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '10px' }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              padding: '100px 40px', textAlign: 'center', 
              background: '#ffffff',
              borderRadius: '64px', border: '1px solid #e2e8f0',
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.08)',
              position: 'relative', overflow: 'hidden'
            }}
          >
             <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top left, rgba(247, 37, 133, 0.05) 0%, transparent 50%)', pointerEvents: 'none' }} />
             <div style={{ position: 'absolute', bottom: 0, right: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.03) 0%, transparent 50%)', pointerEvents: 'none' }} />
            
            <div style={{ marginBottom: '48px', position: 'relative', zIndex: 1 }}>
              <div style={{ 
                display: 'inline-flex', alignItems: 'center', gap: 10, 
                color: BRAND_COLOR, fontWeight: 900, fontSize: '13px', 
                textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '32px',
                background: `${BRAND_COLOR}15`, padding: '10px 28px', borderRadius: '100px',
                border: `1px solid ${BRAND_COLOR}20`
              }}>
                <Sparkles size={14} fill={BRAND_COLOR} /> AI Coaching Suite
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                Start Your Mock Interview
              </h2>
              <p style={{ color: '#64748b', fontSize: '20px', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Select your role, experience level, and interview type to begin your personalized AI-driven simulation.
              </p>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px', textAlign: 'left' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Select Role</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text"
                      placeholder="e.g. IT Recruiter"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      style={{ 
                        width: '100%', padding: '24px', borderRadius: '24px', border: '2px solid #f1f5f9', 
                        background: '#fbfcfd', fontSize: '18px', fontWeight: 600, color: BRAND_NAVY, outline: 'none',
                        transition: 'all 0.3s ease'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = BRAND_COLOR;
                        e.target.style.boxShadow = `0 0 0 4px ${BRAND_COLOR}10`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#f1f5f9';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                    <User size={20} style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Experience Level</label>
                  <select 
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    style={{ 
                      width: '100%', padding: '24px', borderRadius: '24px', border: '2px solid #f1f5f9', 
                      background: '#fbfcfd', fontSize: '18px', fontWeight: 600, color: BRAND_NAVY, outline: 'none',
                      appearance: 'none', transition: 'all 0.3s ease', cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = BRAND_COLOR;
                      e.target.style.boxShadow = `0 0 0 4px ${BRAND_COLOR}10`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f1f5f9';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option>Fresher</option>
                    <option>Mid-Level</option>
                    <option>Experienced</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>Interview Type</label>
                  <select 
                    style={{ 
                      width: '100%', padding: '24px', borderRadius: '24px', border: '2px solid #f1f5f9', 
                      background: '#fbfcfd', fontSize: '18px', fontWeight: 600, color: BRAND_NAVY, outline: 'none',
                      appearance: 'none', transition: 'all 0.3s ease', cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = BRAND_COLOR;
                      e.target.style.boxShadow = `0 0 0 4px ${BRAND_COLOR}10`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = '#f1f5f9';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option>Technical</option>
                    <option>HR</option>
                    <option>Behavioral</option>
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStart}
                disabled={loading || !role.trim()}
                style={{
                  width: '100%', padding: '24px', background: BRAND_COLOR, color: '#fff',
                  borderRadius: '24px', fontWeight: 900, fontSize: '20px', border: 'none',
                  cursor: (loading || !role.trim()) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                  boxShadow: `0 20px 40px ${BRAND_COLOR}40`, opacity: (loading || !role.trim()) ? 0.6 : 1,
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? "Initializing..." : "Start Simulation"} <ArrowRight size={20} />
              </motion.button>
              
              <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', color: '#94a3b8', fontSize: '14px', fontWeight: 700 }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Video size={16} /> Optional Camera</div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mic size={16} /> Microphone Required</div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldCheck size={16} /> Privacy Guaranteed</div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="interview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ 
              background: BRAND_NAVY, borderRadius: '80px', padding: '60px', 
              color: '#fff', minHeight: '700px', display: 'flex', flexDirection: 'column', 
              boxShadow: '0 40px 100px -20px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden'
            }}
          >
             <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(247, 37, 133, 0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
             
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} className="animate-pulse" />
                   <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '14px', color: '#94a3b8' }}>Session Live</span>
                </div>
                <div style={{ padding: '8px 20px', background: 'rgba(255,255,255,0.1)', borderRadius: '100px', fontWeight: 700, fontSize: '14px' }}>
                   Question {currentQuestion + 1} of {mockQuestions.length}
                </div>
             </div>

             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '48px', position: 'relative', zIndex: 1 }}>
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ maxWidth: '800px' }}
                >
                   <div style={{ color: BRAND_COLOR, marginBottom: '24px' }}>
                      <MessageSquare size={48} />
                   </div>
                   <h3 style={{ fontSize: '30px', fontWeight: 800, lineHeight: 1.2 }}>{mockQuestions[currentQuestion]}</h3>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px' }}>
                   <motion.button 
                     whileTap={{ scale: 0.9 }}
                     onClick={() => setIsRecording(!isRecording)}
                     style={{ 
                       width: '120px', height: '120px', borderRadius: '50%', 
                       background: isRecording ? '#ef4444' : BRAND_COLOR, 
                       color: '#fff', border: '8px solid rgba(255,255,255,0.1)',
                       display: 'flex', alignItems: 'center', justifyContent: 'center',
                       cursor: 'pointer', boxShadow: isRecording ? '0 0 30px #ef444460' : '0 0 30px #f7258560'
                     }}
                   >
                      {isRecording ? <StopCircle size={48} /> : <Mic size={48} />}
                   </motion.button>
                   <p style={{ color: '#94a3b8', fontSize: '18px', fontWeight: 600 }}>
                      {isRecording ? "Recording your response..." : "Click to speak your answer"}
                   </p>
                </div>
             </div>

             <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                <button 
                  onClick={handleNext}
                  style={{ padding: '20px 60px', background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '100px', fontWeight: 900, border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  {currentQuestion === mockQuestions.length - 1 ? "Finish Interview" : "Next Question"} <ArrowRight size={20} />
                </button>
             </div>
          </motion.div>
        )}

      {/* Premium Glassmorphic Results Modal using React Portal */}
      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isModalOpen && results && (
            <div style={{
              position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
              zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '20px', boxSizing: 'border-box'
            }}>
              {/* Backdrop */}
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

              {/* Modal Card */}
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
                {/* Sticky Modal Header */}
                <div style={{
                  padding: '25px 40px', borderBottom: '1px solid #f1f5f9',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: '#ffffff', flexShrink: 0
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: `${BRAND_COLOR}15`, color: BRAND_COLOR, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Award size={20} fill={BRAND_COLOR} style={{ color: BRAND_NAVY }} />
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, margin: 0 }}>Interview Simulator Report</h2>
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

                {/* Scrollable Modal Content */}
                <div style={{
                  padding: '40px', overflowY: 'auto', flex: 1,
                  display: 'flex', flexDirection: 'column', gap: '30px'
                }}>
                  {/* Summary & Certification */}
                  <div style={{ background: '#f8fafc', borderRadius: '24px', padding: '40px', display: 'flex', alignItems: 'center', gap: '50px', border: '1px solid #e2e8f0', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div style={{ flex: 1, minWidth: '280px', textAlign: 'left' }}>
                      <h3 style={{ fontSize: '28px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '10px' }}>Great Job, Candidate!</h3>
                      <p style={{ fontSize: '16px', color: '#475569', lineHeight: 1.6, margin: 0 }}>{results.summary}</p>
                    </div>
                    <div style={{ width: '140px', height: '140px', background: `${BRAND_COLOR}10`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `6px solid ${BRAND_COLOR}20`, flexShrink: 0 }}>
                      <Award size={64} style={{ color: BRAND_COLOR }} />
                    </div>
                  </div>

                  {/* Performance Indicators */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: BRAND_COLOR, fontSize: '32px', fontWeight: 900 }}>{results.confidence}%</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginTop: '4px' }}>Confidence</div>
                    </div>
                    <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: '#3b82f6', fontSize: '32px', fontWeight: 900 }}>{results.clarity}%</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginTop: '4px' }}>Clarity</div>
                    </div>
                    <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '20px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                      <div style={{ color: '#10b981', fontSize: '32px', fontWeight: 900 }}>{results.technicalScore}%</div>
                      <div style={{ fontSize: '12px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginTop: '4px' }}>Expertise</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
                    {/* Strengths */}
                    <div style={{ background: '#f0fdf4', borderRadius: '24px', padding: '30px', border: '1px solid #bbf7d0' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#166534', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <CheckCircle size={24} style={{ color: '#16a34a' }} /> Key Strengths
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {results.strengths.map((s, i) => (
                          <div key={i} style={{ display: 'flex', gap: '10px', color: '#15803d', fontSize: '15px', fontWeight: 600 }}>
                            <CheckCircle size={18} style={{ color: '#16a34a', flexShrink: 0, marginTop: '2px' }} />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Growth Areas */}
                    <div style={{ background: '#fef2f2', borderRadius: '24px', padding: '30px', border: '1px solid #fee2e2' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#991b1b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <AlertCircle size={24} style={{ color: '#ef4444' }} /> Growth Areas
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {results.weaknesses.map((w, i) => (
                          <div key={i} style={{ display: 'flex', gap: '10px', color: '#991b1b', fontSize: '15px', fontWeight: 600 }}>
                            <TrendingUp size={18} style={{ color: '#ef4444', flexShrink: 0, marginTop: '2px', transform: 'rotate(180deg)' }} />
                            {w}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Ready for actual thing? */}
                  <div style={{
                    background: `linear-gradient(135deg, ${BRAND_NAVY} 0%, #1e293b 100%)`,
                    borderRadius: '24px', padding: '40px', color: '#fff', textAlign: 'center',
                    position: 'relative', overflow: 'hidden'
                  }}>
                    <h3 style={{ fontSize: '22px', fontWeight: 900, marginBottom: '10px' }}>Ready for the real thing?</h3>
                    <p style={{ fontSize: '16px', opacity: 0.9, maxWidth: '600px', margin: '0 auto 20px', lineHeight: 1.5 }}>
                      Use your performance report to fine-tune your actual interview strategy and stand out.
                    </p>
                    <button 
                      onClick={() => window.location.href = SHOW_CAREERS ? '/career' : '/contact-us'}
                      style={{ background: BRAND_COLOR, color: '#fff', padding: '12px 36px', borderRadius: '100px', fontWeight: 900, fontSize: '15px', border: 'none', cursor: 'pointer', boxShadow: '0 4px 12px rgba(247,37,133,0.3)' }}
                    >
                      Book a Consultation <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                    </button>
                  </div>
                </div>

                {/* Sticky Modal Footer */}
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
                    Close Feedback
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
