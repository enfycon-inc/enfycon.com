"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Loader2, ShieldAlert, AlertTriangle, CheckCircle, HelpCircle } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';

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

  useEffect(() => {
    if (result && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [result]);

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
        const res = await fetch("/api/tools/hiring-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to analyze risk");
      setResult(data);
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
      
      {!result && (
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
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1' }}>
          <Loader2 className="spin" size={40} color="#3b82f6" style={{ margin: '0 auto 20px' }} />
          <h4 style={{ fontSize: '20px', fontWeight: 700 }}>Calculating Turnover Probability...</h4>
        </div>
      )}

      {result && !loading && (
        <div ref={resultRef} style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', animation: 'fadeInUp 0.5s ease-out' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '120px', height: '120px', borderRadius: '50%', border: `8px solid ${getRiskColor(result.riskLevel)}`, marginBottom: '16px' }}>
              <span style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a' }}>{result.riskScore}</span>
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: getRiskColor(result.riskLevel), margin: 0 }}>{result.riskLevel}</h2>
            <p style={{ color: '#64748b', fontSize: '16px', marginTop: '12px', maxWidth: '600px', margin: '12px auto 0', lineHeight: 1.6 }}>{result.summary}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '30px' }}>
            <div style={{ background: '#fef2f2', padding: '24px', borderRadius: '16px', border: '1px solid #fecaca' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#b91c1c', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={20} /> Red Flags
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#991b1b', gap: '8px', display: 'flex', flexDirection: 'column' }}>
                {result.redFlags?.map((flag, i) => <li key={i}>{flag}</li>)}
                {!result.redFlags?.length && <li>No major red flags detected.</li>}
              </ul>
            </div>

            <div style={{ background: '#ecfdf5', padding: '24px', borderRadius: '16px', border: '1px solid #a7f3d0' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#065f46', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} /> Positive Indicators
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#064e3b', gap: '8px', display: 'flex', flexDirection: 'column' }}>
                {result.positiveIndicators?.map((ind, i) => <li key={i}>{ind}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #3b82f6' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={20} color="#3b82f6" /> Recommended Mitigation Questions
            </h4>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px' }}>Ask these during the interview to address the risks directly:</p>
            <ul style={{ margin: 0, paddingLeft: '24px', color: '#334155', gap: '12px', display: 'flex', flexDirection: 'column' }}>
              {result.mitigationQuestions?.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
          </div>

        </div>
      )}
      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
