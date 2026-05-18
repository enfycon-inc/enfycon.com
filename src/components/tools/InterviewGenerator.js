"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Loader2, PlusCircle, CheckCircle, ChevronRight, Copy } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';

export default function InterviewGenerator() {
  const resultRef = useRef(null);
  const [formData, setFormData] = useState({
    jobTitle: "",
    skills: "",
    experienceLevel: "Mid-Level"
  });
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    if (!formData.jobTitle || !formData.skills) {
      setError("Please fill in both Job Title and Key Skills.");
      return;
    }
    
    triggerLeadModal(async () => {
      setLoading(true);
      setError("");
      setResult(null);

      try {
        const res = await fetch("/api/tools/interview-generator", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || "Failed to generate questions");
        }

        setResult(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });
  };

  const handleCopy = () => {
    if (!result) return;
    const textToCopy = `
Interview Guide: ${result.jobTitle} (${result.experienceLevel})

## Technical Questions:
${result.technicalQuestions?.map(q => "- " + q).join('\n')}

## Behavioral Questions:
${result.behavioralQuestions?.map(q => "- " + q).join('\n')}

## Leadership Questions:
${result.leadershipQuestions?.map(q => "- " + q).join('\n')}

## Evaluation Guide (What to look for):
${result.evaluationGuide?.map(q => "- " + q).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (result && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [result]);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: 'Inter, sans-serif' }}>
      
      {/* Input Section */}
      {!result && (
        <div style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', marginBottom: '40px' }}>
        <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
            <PlusCircle size={20} />
          </span>
          Generate Interview Guide
        </h3>

        {error && (
          <div style={{ padding: '16px', background: '#fef2f2', border: '1px solid #f87171', borderRadius: '12px', color: '#b91c1c', marginBottom: '20px', fontSize: '14px', fontWeight: 500 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Job Title</label>
            <input 
              type="text" 
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleInputChange}
              placeholder="e.g. Senior Frontend Developer"
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', transition: 'border-color 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Experience Level</label>
            <select 
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleInputChange}
              style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', transition: 'border-color 0.3s', backgroundColor: '#fff', cursor: 'pointer' }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            >
              <option value="Entry-Level">Entry-Level</option>
              <option value="Mid-Level">Mid-Level</option>
              <option value="Senior">Senior</option>
              <option value="Lead/Manager">Lead / Manager</option>
              <option value="Executive">Executive</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#475569', marginBottom: '8px' }}>Key Skills Required</label>
          <input 
            type="text" 
            name="skills"
            value={formData.skills}
            onChange={handleInputChange}
            placeholder="e.g. React, Next.js, Tailwind CSS, API Integration"
            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', transition: 'border-color 0.3s' }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading}
          style={{ width: '100%', padding: '18px', borderRadius: '12px', background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)', color: '#fff', fontSize: '18px', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: 'transform 0.2s, boxShadow 0.2s', boxShadow: '0 10px 20px -5px rgba(59, 130, 246, 0.4)' }}
          onMouseEnter={(e) => { if(!loading) e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={(e) => { if(!loading) e.currentTarget.style.transform = 'translateY(0)' }}
        >
          {loading ? <Loader2 className="spin" size={24} /> : "Generate Questions"}
        </button>
      </div>
      )}

      {/* Results Section */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: '24px', border: '1px dashed #cbd5e1' }}>
          <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 24px' }}>
            <div style={{ position: 'absolute', inset: 0, border: '4px solid #e2e8f0', borderRadius: '50%' }}></div>
            <div style={{ position: 'absolute', inset: 0, border: '4px solid #3b82f6', borderRadius: '50%', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
          </div>
          <h4 style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a' }}>AI is crafting your questions...</h4>
          <p style={{ color: '#64748b', marginTop: '8px' }}>Analyzing role requirements and industry standards.</p>
        </div>
      )}

      {result && !loading && (
        <div ref={resultRef} style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.08)', border: '1px solid #f1f5f9', animation: 'fadeInUp 0.5s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
              <div>
                <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>{result.jobTitle}</h2>
                <span style={{ display: 'inline-block', padding: '4px 12px', background: '#f1f5f9', color: '#475569', borderRadius: '99px', fontSize: '14px', fontWeight: 600, marginTop: '8px' }}>
                  {result.experienceLevel}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '15px' }}>
                <button 
                  onClick={handleCopy}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: copied ? '#10b981' : '#f8fafc', color: copied ? '#fff' : '#475569', border: `1px solid ${copied ? '#10b981' : '#e2e8f0'}`, borderRadius: '12px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  {copied ? <CheckCircle size={18} /> : <Copy size={18} />}
                  {copied ? "Copied!" : "Copy All"}
                </button>
                <button onClick={() => setResult(null)} style={{ padding: '12px 20px', background: '#e2e8f0', color: '#0f172a', borderRadius: '12px', fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                   ✕ Close
                </button>
              </div>
            </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {/* Technical */}
            <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #4361ee' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChevronRight size={20} color="#4361ee" /> Technical & Role-Specific
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.technicalQuestions?.map((q, i) => (
                  <li key={i} style={{ lineHeight: 1.6, fontSize: '15px' }}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Behavioral */}
            <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #f72585' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChevronRight size={20} color="#f72585" /> Behavioral & Situational
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.behavioralQuestions?.map((q, i) => (
                  <li key={i} style={{ lineHeight: 1.6, fontSize: '15px' }}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Leadership */}
            <div style={{ background: '#f8fafc', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #7209b7' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChevronRight size={20} color="#7209b7" /> Leadership & Soft Skills
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.leadershipQuestions?.map((q, i) => (
                  <li key={i} style={{ lineHeight: 1.6, fontSize: '15px' }}>{q}</li>
                ))}
              </ul>
            </div>

            {/* Evaluation Guide */}
            <div style={{ background: '#ecfdf5', padding: '24px', borderRadius: '16px', border: '1px solid #a7f3d0' }}>
              <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#065f46', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} color="#059669" /> Evaluator's Guide (What to look for)
              </h4>
              <ul style={{ margin: 0, paddingLeft: '24px', color: '#064e3b', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {result.evaluationGuide?.map((q, i) => (
                  <li key={i} style={{ lineHeight: 1.6, fontSize: '15px' }}>{q}</li>
                ))}
              </ul>
            </div>
            </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
