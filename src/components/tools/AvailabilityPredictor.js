"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Loader2, CalendarClock, Target, MessageSquare } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';

export default function AvailabilityPredictor() {
  const resultRef = useRef(null);

  const [formData, setFormData] = useState({
    jobTitle: "",
    industry: "",
    tenureMonths: ""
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
    if (!formData.jobTitle || !formData.tenureMonths) {
      setError("Please fill in Job Title and Tenure.");
      return;
    }
    
    setLoading(true);
    setError("");
    setResult(null);

    triggerLeadModal(async () => {
      try {
        const res = await fetch("/api/tools/availability-predictor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to predict availability");
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
        setLoading(false);
      }
    });
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      
      {!result && (
        <div style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', marginBottom: '40px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
            <CalendarClock size={20} />
          </span>
          Predict Candidate Availability
        </h3>

        {error && (
          <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #f87171', borderRadius: '12px', color: '#b91c1c', marginBottom: '20px' }}>{error}</div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Candidate Job Title *</label>
            <input 
              type="text" 
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              placeholder="e.g. Data Engineer"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Industry</label>
            <input 
              type="text" 
              name="industry"
              value={formData.industry}
              onChange={handleInputChange}
              placeholder="e.g. Fintech, Healthcare"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Current Tenure (in months) *</label>
          <input 
            type="number" 
            name="tenureMonths"
            value={formData.tenureMonths}
            onChange={handleInputChange}
            placeholder="e.g. 18"
            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }}
          />
        </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            style={{ width: '100%', padding: '18px', borderRadius: '12px', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: '#fff', fontSize: '18px', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            {loading ? <Loader2 className="spin" size={24} /> : "Forecast Availability"}
          </button>
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1' }}>
          <Loader2 className="spin" size={40} color="#f59e0b" style={{ margin: '0 auto 20px' }} />
          <h4 style={{ fontSize: '20px', fontWeight: 700 }}>Analyzing Market Trends...</h4>
        </div>
      )}

      {result && !loading && (
        <div ref={resultRef} style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', animation: 'fadeInUp 0.5s ease-out' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '30px', borderBottom: '1px solid #e2e8f0', marginBottom: '30px' }}>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', margin: 0 }}>{result.readinessScore}%</h2>
              <p style={{ color: '#64748b', margin: '4px 0 0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Readiness Score</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#f59e0b' }}>{result.estimatedOutreachWindow}</div>
              <p style={{ color: '#64748b', margin: '4px 0 0' }}>Optimal Outreach Window</p>
            </div>
          </div>

          <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#334155', marginBottom: '30px' }}>{result.analysis}</p>

          <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #f59e0b' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={20} color="#f59e0b" /> Recommended Outreach Strategy
            </h4>
            <ul style={{ margin: 0, paddingLeft: '24px', color: '#334155', gap: '12px', display: 'flex', flexDirection: 'column' }}>
              {result.outreachStrategy?.map((strat, i) => <li key={i} style={{ lineHeight: 1.5 }}>{strat}</li>)}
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
