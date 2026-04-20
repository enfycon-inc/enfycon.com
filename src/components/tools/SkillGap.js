"use client";

import React, { useState } from "react";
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
  Lightbulb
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

  const handleAnalysis = async () => {
    if (!currentRole.trim() || !targetRole.trim()) {
      setError("Please enter both your current and target roles.");
      return;
    }

    setLoading(true);
    setStep(2);
    setError(null);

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
  };

  const reset = () => {
    setStep(1);
    setResult(null);
    setError(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              background: '#fff', borderRadius: '32px', padding: '48px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9', textAlign: 'center'
            }}
          >
            <div style={{ marginBottom: '40px' }}>
              <div style={{ width: '80px', height: '80px', background: `${BRAND_COLOR}15`, borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND_COLOR, margin: '0 auto 24px' }}>
                <LineChart size={40} />
              </div>
              <h2 style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '12px' }}>Skill Gap Analyzer</h2>
              <p style={{ color: '#64748b', fontSize: '18px' }}>
                Bridge the gap between where you are and where you want to be.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '40px' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '8px', fontSize: '13px', textTransform: 'uppercase' }}>Current Role</label>
                <input 
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="e.g. Junior Developer"
                  style={{ width: '100%', padding: '20px', borderRadius: '16px', border: '2px solid #f1f5f9', background: '#fbfcfd', fontSize: '16px', fontWeight: 600, color: BRAND_NAVY, outline: 'none' }}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '8px', fontSize: '13px', textTransform: 'uppercase' }}>Target Role</label>
                <input 
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. US IT Recruiter"
                  style={{ width: '100%', padding: '20px', borderRadius: '16px', border: '2px solid #f1f5f9', background: '#fbfcfd', fontSize: '16px', fontWeight: 600, color: BRAND_NAVY, outline: 'none' }}
                />
              </div>
            </div>

            {error && (
              <div style={{ marginBottom: '24px', padding: '16px', background: '#fef2f2', color: '#dc2626', borderRadius: '16px', display: 'flex', itemsCenter: 'center', gap: '8px', justifyContent: 'center' }}>
                <span style={{ fontWeight: 600 }}>{error}</span>
              </div>
            )}

            <button
              onClick={handleAnalysis}
              style={{
                width: '100%', padding: '20px', background: BRAND_COLOR, color: '#fff',
                borderRadius: '16px', fontWeight: 800, fontSize: '18px', border: 'none',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                boxShadow: `0 10px 20px ${BRAND_COLOR}25`
              }}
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
            style={{ textAlign: 'center', padding: '100px 0' }}
          >
            <BookOpen size={64} style={{ color: BRAND_COLOR, marginBottom: '24px' }} className="animate-bounce" />
            <h3 style={{ fontSize: '24px', fontWeight: 800, color: BRAND_NAVY }}>Mapping your Future...</h3>
            <p style={{ color: '#64748b' }}>Calculating skill overlaps and industry requirements.</p>
          </motion.div>
        )}

        {step === 3 && result && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            {/* Summary Card */}
            <div style={{ background: '#fff', borderRadius: '32px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', position: 'relative' }}>
              <button onClick={reset} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: BRAND_COLOR, fontWeight: 800, cursor: 'pointer', display: 'flex', itemsCenter: 'center', gap: '8px' }}>
                <RefreshCw size={18} /> New Analyzer
              </button>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
                 <div style={{ padding: '8px 20px', border: `1px solid ${BRAND_COLOR}`, color: BRAND_COLOR, borderRadius: '100px', fontWeight: 800, fontSize: '14px' }}>
                    FROM: {currentRole}
                 </div>
                 <ArrowRight style={{ color: '#cbd5e1', alignSelf: 'center' }} />
                 <div style={{ padding: '8px 20px', background: BRAND_COLOR, color: '#fff', borderRadius: '100px', fontWeight: 800, fontSize: '14px' }}>
                    TO: {targetRole}
                 </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                <div>
                   <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>Expert Overview</h4>
                   <p style={{ fontSize: '17px', color: BRAND_NAVY, fontWeight: 700, lineHeight: 1.5 }}>{result.targetRoleOverview}</p>
                </div>
                <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: BRAND_COLOR, fontWeight: 800, fontSize: '14px', marginBottom: '10px' }}>
                      <Calendar size={18} /> Estimated Timeline
                   </div>
                   <p style={{ fontSize: '20px', fontWeight: 900, color: BRAND_NAVY }}>{result.estimatedTimeline}</p>
                </div>
              </div>
            </div>

            {/* Gap Analysis */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
               <div style={{ background: '#fff', borderRadius: '32px', padding: '32px', border: '1px solid #f1f5f9' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px' }}>
                     <Target size={22} style={{ color: '#ef4444' }} /> Hard Skills Missing
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {result.missingHardSkills.map((s, i) => (
                      <span key={i} style={{ padding: '8px 16px', background: '#fef2f2', color: '#dc2626', borderRadius: '12px', fontSize: '14px', fontWeight: 700 }}>
                        {s}
                      </span>
                    ))}
                  </div>
               </div>
               <div style={{ background: '#fff', borderRadius: '32px', padding: '32px', border: '1px solid #f1f5f9' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px' }}>
                     <Zap size={22} style={{ color: '#f59e0b' }} /> Soft Skills Missing
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {result.missingSoftSkills.map((s, i) => (
                      <span key={i} style={{ padding: '8px 16px', background: '#fffbeb', color: '#d97706', borderRadius: '12px', fontSize: '14px', fontWeight: 700 }}>
                        {s}
                      </span>
                    ))}
                  </div>
               </div>
            </div>

            {/* Learning Roadmap */}
            <div style={{ background: '#fff', borderRadius: '32px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
               <h4 style={{ fontSize: '28px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '40px', textAlign: 'center' }}>Dynamic Learning Roadmap</h4>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '0', bottom: '0', left: '20px', width: '2px', background: '#f1f5f9', zIndex: 0 }}></div>
                  {result.priorityRoadmap.map((phase, i) => (
                    <div key={i} style={{ display: 'flex', gap: '30px', position: 'relative', zIndex: 1 }}>
                       <div style={{ width: '42px', height: '42px', background: BRAND_COLOR, color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '18px', border: '4px solid #fff' }}>{i + 1}</div>
                       <div style={{ flex: 1, background: '#fbfcfd', padding: '24px', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                          <h5 style={{ fontSize: '18px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '8px' }}>{phase.phase}</h5>
                          <p style={{ fontSize: '14px', fontWeight: 600, color: BRAND_COLOR, marginBottom: '16px' }}>CORE FOCUS: {phase.focus}</p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                             {phase.items.map((item, j) => (
                               <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', color: '#475569', fontWeight: 600 }}>
                                  <CheckCircle size={14} style={{ color: BRAND_COLOR }} /> {item}
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Expert Tip Footer */}
            <div style={{ background: `linear-gradient(135deg, ${BRAND_NAVY} 0%, #1e293b 100%)`, padding: '40px', borderRadius: '32px', textAlign: 'center', color: '#fff' }}>
               <Lightbulb size={48} style={{ color: '#fbbf24', marginBottom: '20px', margin: '0 auto 20px' }} />
               <h3 style={{ fontSize: '24px', fontWeight: 900, marginBottom: '12px' }}>Pro Tip from Enfycon Team</h3>
               <p style={{ fontSize: '18px', fontStyle: 'italic', opacity: 0.9 }}>"{result.expertTip}"</p>
               <button 
                 onClick={() => window.location.href = 'https://www.enfycon.com/career'}
                 style={{ marginTop: '30px', background: '#fff', color: BRAND_NAVY, padding: '16px 40px', borderRadius: '100px', fontWeight: 800, border: 'none', cursor: 'pointer' }}
               >
                 Explore Skill-Building Careers <ArrowRight size={18} style={{ marginLeft: '8px' }} />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
