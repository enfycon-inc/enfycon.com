"use client";
import React, { useState, useRef, useEffect } from 'react';
import { Loader2, Search, Building2, Code, Mail, Copy, CheckCircle } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';

export default function PassiveCandidate() {
  const [requirements, setRequirements] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copiedIndex, setCopiedIndex] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (result && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [result]);

  const handleGenerate = async () => {
    if (!requirements || requirements.length < 10) {
      setError("Please paste a detailed job description or key requirements.");
      return;
    }
    
    setLoading(true);
    setError("");
    setResult(null);

    triggerLeadModal(async () => {
      try {
        const res = await fetch("/api/tools/passive-candidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requirements }),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to generate strategy");
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
        setLoading(false);
      }
    });
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      
      {!result && (
        <div style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', marginBottom: '40px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
            <Search size={20} />
          </span>
          Passive Candidate Sourcing Strategy
        </h3>

        {error && <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #f87171', borderRadius: '12px', color: '#b91c1c', marginBottom: '20px' }}>{error}</div>}

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Job Description or Key Requirements *</label>
          <textarea 
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Paste the JD, or list required skills, location, and seniority..."
            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', minHeight: '150px' }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            style={{ width: '100%', padding: '18px', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color: '#fff', fontSize: '18px', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
          >
            {loading ? <Loader2 className="spin" size={24} /> : "Generate Sourcing Strategy"}
          </button>
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1' }}>
          <Loader2 className="spin" size={40} color="#3b82f6" style={{ margin: '0 auto 20px' }} />
          <h4 style={{ fontSize: '20px', fontWeight: 700 }}>Building Boolean Strings & Strategy...</h4>
        </div>
      )}

      {result && !loading && (
        <div ref={resultRef} style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', animation: 'fadeInUp 0.5s ease-out' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '30px' }}>
            <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Search size={18} color="#3b82f6" /> Target Alternative Titles
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {result.targetTitles?.map((title, i) => (
                  <span key={i} style={{ background: '#fff', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: '99px', fontSize: '13px', color: '#475569', fontWeight: 500 }}>{title}</span>
                ))}
              </div>
            </div>

            <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={18} color="#3b82f6" /> Target Companies / Sectors
              </h4>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {result.targetCompanies?.map((comp, i) => <li key={i}>{comp}</li>)}
              </ul>
            </div>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={20} color="#3b82f6" /> Advanced Boolean Search Strings
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {result.booleanStrings?.map((str, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#f1f5f9', padding: '16px', borderRadius: '12px' }}>
                  <code style={{ flex: 1, color: '#0f172a', fontSize: '14px', fontFamily: 'monospace', wordBreak: 'break-all' }}>{str}</code>
                  <button onClick={() => copyToClipboard(str, i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: copiedIndex === i ? '#10b981' : '#64748b' }}>
                    {copiedIndex === i ? <CheckCircle size={20} /> : <Copy size={20} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#eff6ff', padding: '24px', borderRadius: '16px', border: '1px solid #bfdbfe' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#6b21a8', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={20} color="#3b82f6" /> Cold Outreach Template
            </h4>
            <div style={{ position: 'relative' }}>
              <p style={{ margin: 0, color: '#1e40af', fontSize: '15px', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{result.outreachTemplate}</p>
              <button 
                onClick={() => copyToClipboard(result.outreachTemplate, 'email')} 
                style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#fff', border: '1px solid #bfdbfe', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: copiedIndex === 'email' ? '#10b981' : '#3b82f6', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
              >
                {copiedIndex === 'email' ? <CheckCircle size={18} /> : <Copy size={18} />}
              </button>
            </div>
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
