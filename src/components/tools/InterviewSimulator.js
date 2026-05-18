"use client";

import React, { useState, useEffect, useRef } from "react";
import { triggerLeadModal } from '@/utils/leadModal';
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
  const resultRef = useRef(null);

  useEffect(() => {
    if (step === 3 && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [step]);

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
      setStep(3);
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

        {step === 3 && results && (
          <motion.div
            ref={resultRef}
            key="feedback"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
          >
             {/* Feedback Header */}
             <div style={{ background: '#fff', borderRadius: '48px', padding: '60px', boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                  <div style={{ padding: '10px 24px', background: `${BRAND_COLOR}10`, color: BRAND_COLOR, borderRadius: '100px', fontWeight: 900, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Performance Report Generated
                  </div>
                  <button onClick={reset} style={{ background: 'none', border: 'none', color: '#64748b', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
                    <RefreshCw size={18} /> New Session
                  </button>
                </div>

                <div className="row align-items-center">
                   <div className="col-lg-7">
                      <h2 style={{ fontSize: '32px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px' }}>Great Job, Candidate!</h2>
                      <p style={{ fontSize: '20px', color: '#64748b', lineHeight: 1.6, marginBottom: '32px' }}>{results.summary}</p>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
                         <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                            <div style={{ color: BRAND_COLOR, fontSize: '32px', fontWeight: 900 }}>{results.confidence}%</div>
                            <div style={{ fontSize: '13px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Confidence</div>
                         </div>
                         <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                            <div style={{ color: '#3b82f6', fontSize: '32px', fontWeight: 900 }}>{results.clarity}%</div>
                            <div style={{ fontSize: '13px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Clarity</div>
                         </div>
                         <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '24px', textAlign: 'center' }}>
                            <div style={{ color: '#10b981', fontSize: '32px', fontWeight: 900 }}>{results.technicalScore}%</div>
                            <div style={{ fontSize: '13px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Expertise</div>
                         </div>
                      </div>
                   </div>
                   <div className="col-lg-5 text-center mt-5 mt-lg-0">
                      <div style={{ width: '200px', height: '200px', background: `${BRAND_COLOR}10`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: `10px solid ${BRAND_COLOR}20` }}>
                         <Award size={80} style={{ color: BRAND_COLOR }} />
                      </div>
                      <h4 style={{ marginTop: '24px', fontWeight: 800, color: BRAND_NAVY }}>Certified Performance</h4>
                   </div>
                </div>
             </div>

             {/* Detail Grid */}
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
                <div style={{ background: '#fff', borderRadius: '40px', padding: '40px', border: '1px solid #f1f5f9' }}>
                   <h4 style={{ fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', background: '#f0fdf4', color: '#10b981', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Zap size={20} />
                      </div>
                      Highlights
                   </h4>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {results.strengths.map((s, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#f0fdf4', borderRadius: '16px', color: '#166534', fontWeight: 700, fontSize: '18px' }}>
                           <CheckCircle size={20} /> {s}
                        </div>
                      ))}
                   </div>
                </div>
                <div style={{ background: '#fff', borderRadius: '40px', padding: '40px', border: '1px solid #f1f5f9' }}>
                   <h4 style={{ fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', background: '#fef2f2', color: '#ef4444', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <AlertCircle size={20} />
                      </div>
                      Growth Areas
                   </h4>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {results.weaknesses.map((w, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: '#fef2f2', borderRadius: '16px', color: '#991b1b', fontWeight: 700, fontSize: '18px' }}>
                           <TrendingUp size={20} style={{ transform: 'rotate(180deg)' }} /> {w}
                        </div>
                      ))}
                   </div>
                </div>
             </div>

             {/* Final CTA */}
             <div style={{ background: `linear-gradient(135deg, ${BRAND_NAVY} 0%, #1e293b 100%)`, padding: '60px', borderRadius: '48px', textAlign: 'center', color: '#fff' }}>
                <h3 style={{ fontSize: '30px', fontWeight: 800, marginBottom: '20px' }}>Ready for the real thing?</h3>
                <p style={{ fontSize: '22px', opacity: 0.8, marginBottom: '40px' }}>Use your performance report to fine-tune your actual interview strategy.</p>
                <button onClick={reset} style={{ background: BRAND_COLOR, color: '#fff', padding: '24px 56px', borderRadius: '100px', fontWeight: 900, fontSize: '18px', border: 'none', cursor: 'pointer' }}>
                   Book a Consultation <ArrowRight size={22} style={{ marginLeft: '12px' }} />
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
