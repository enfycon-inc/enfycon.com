"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Loader2, ShieldAlert, AlertTriangle, CheckCircle, HelpCircle } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

export default function HiringRisk() {
  const resultRef = useRef(null);

  const [formData, setFormData] = useState({
    history: "",
    jobsInFiveYears: "",
    reasonForLeaving: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!formData.history) {
      setError("Please provide the candidate's work history or profile summary.");
      return;
    }
    
    setLoading(true);
    setError("");
    setResult(null);

    triggerLeadModal(async () => {
      try {
        const res = await fetch("/api/tools/hiring-risk-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to analyze risk");
      setResult(data);
      setIsModalOpen(true);
    } catch (err) {
      setError(err.message);
    } finally {
        setLoading(false);
      }
    });
  };

  const getRiskColor = (level) => {
    if (level?.includes("High")) return "#ef4444";
    if (level?.includes("Medium")) return "#f59e0b";
    return "#10b981";
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      
      <div style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
            <ShieldAlert size={20} />
          </span>
          Assess Hiring Risk
        </h3>

        {error && (
          <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #f87171', borderRadius: '12px', color: '#b91c1c', marginBottom: '20px', fontSize: '14px', fontWeight: 500 }}>
            {error}
          </div>
        )}

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Candidate Work History / Resume Text *</label>
          <textarea 
            name="history"
            value={formData.history}
            onChange={handleInputChange}
            placeholder="Paste candidate's employment history, durations, or resume overview..."
            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', minHeight: '150px' }}
            onFocus={(e) => e.target.style.borderColor = '#ef4444'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Jobs in Last 5 Years</label>
            <input 
              type="number" 
              name="jobsInFiveYears"
              value={formData.jobsInFiveYears}
              onChange={handleInputChange}
              placeholder="e.g. 3"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Reason for Leaving (if known)</label>
            <input 
              type="text" 
              name="reasonForLeaving"
              value={formData.reasonForLeaving}
              onChange={handleInputChange}
              placeholder="e.g. Seeking growth, Laid off"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }}
            />
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading}
          style={{ width: '100%', padding: '18px', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color: '#fff', fontSize: '18px', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
        >
          {loading ? <Loader2 className="spin" size={24} /> : "Analyze Risk Profile"}
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1' }}>
          <Loader2 className="spin" size={40} color="#3b82f6" style={{ margin: '0 auto 20px' }} />
          <h4 style={{ fontSize: '20px', fontWeight: 700 }}>Calculating Turnover Probability...</h4>
        </div>
      )}

      {/* Premium Glassmorphic Results Modal using React Portal */}
      {mounted && typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isModalOpen && result && (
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
                  position: 'relative', width: '100%', maxWidth: '800px',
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
                    <div style={{ width: '40px', height: '40px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShieldAlert size={20} />
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: 0 }}>Hiring Risk Assessment</h2>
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
                  {/* Indicators */}
                  <div style={{ textAlign: 'center', background: '#f8fafc', padding: '30px', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100px', height: '100px', borderRadius: '50%', border: `6px solid ${getRiskColor(result.riskLevel)}`, marginBottom: '15px', background: '#fff' }}>
                      <span style={{ fontSize: '32px', fontWeight: 900, color: '#0f172a' }}>{result.riskScore}</span>
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 800, color: getRiskColor(result.riskLevel), margin: 0 }}>{result.riskLevel}</h2>
                    <p style={{ color: '#475569', fontSize: '15px', marginTop: '10px', lineHeight: 1.5, margin: '10px 0 0' }}>{result.summary}</p>
                  </div>

                  {/* Detail indicators */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    <div style={{ background: '#fef2f2', padding: '24px', borderRadius: '24px', border: '1px solid #fee2e2' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#b91c1c', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertTriangle size={18} /> Red Flags
                      </h4>
                      <ul style={{ margin: 0, paddingLeft: '20px', color: '#991b1b', gap: '6px', display: 'flex', flexDirection: 'column', fontSize: '14px', fontWeight: 600 }}>
                        {result.redFlags?.map((flag, i) => <li key={i}>{flag}</li>)}
                        {!result.redFlags?.length && <li>No major red flags detected.</li>}
                      </ul>
                    </div>

                    <div style={{ background: '#ecfdf5', padding: '24px', borderRadius: '24px', border: '1px solid #a7f3d0' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#065f46', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircle size={18} /> Positive Indicators
                      </h4>
                      <ul style={{ margin: 0, paddingLeft: '20px', color: '#064e3b', gap: '6px', display: 'flex', flexDirection: 'column', fontSize: '14px', fontWeight: 600 }}>
                        {result.positiveIndicators?.map((ind, i) => <li key={i}>{ind}</li>)}
                      </ul>
                    </div>
                  </div>

                  {/* Recommended Mitigation Questions */}
                  <div style={{ background: '#ffffff', padding: '24px', borderRadius: '24px', border: '1px solid #e2e8f0', borderLeft: '6px solid #3b82f6' }}>
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#1e293b', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <HelpCircle size={18} color="#3b82f6" /> Recommended Mitigation Questions
                    </h4>
                    <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>Ask these during the interview to address the risks directly:</p>
                    <ul style={{ margin: 0, paddingLeft: '20px', color: '#334155', gap: '10px', display: 'flex', flexDirection: 'column', fontSize: '14px', fontWeight: 600 }}>
                      {result.mitigationQuestions?.map((q, i) => <li key={i}>{q}</li>)}
                    </ul>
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
                      padding: '12px 40px', background: '#0f172a', color: '#fff',
                      borderRadius: '100px', fontSize: '16px', fontWeight: 800,
                      border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                      boxShadow: '0 4px 12px rgba(15,23,42,0.15)'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    Close Assessment
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
}
