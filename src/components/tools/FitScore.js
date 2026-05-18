"use client";

import React, { useState, useRef, useEffect } from "react";
import { triggerLeadModal } from '@/utils/leadModal';
import { 
  Users, 
  FileText, 
  AlertCircle, 
  CheckCircle,
  Zap,
  Target,
  ArrowRight,
  RefreshCw,
  Trophy,
  Activity,
  Upload,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND_COLOR = "#7209b7";
const BRAND_NAVY = "#0f172a";

export default function FitScore() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Input, 2: Analyzing, 3: Results
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (step === 3 && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [step]);

  const extractTextFromPDF = async (file) => {
    try {
      const pdfjs = await import("pdfjs-dist");
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      }
      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;
      let fullText = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map(item => item.str).join(" ") + "\n";
      }
      return fullText;
    } catch (err) {
      console.error("PDF Extraction Error:", err);
      throw new Error("Failed to process PDF resume.");
    }
  };

  const handleAnalysis = async () => {
    if (!file) {
      setError("Please upload your resume to start the analysis.");
      return;
    }
    if (jdText.trim().length < 5) {
      setError("The job description is too short. Please provide more details.");
      return;
    }
    setLoading(true);
    setStep(2);
    setError(null);

    triggerLeadModal(async () => {
      try {
        let resumeText = "";
      if (file.type === "application/pdf") {
        resumeText = await extractTextFromPDF(file);
      } else {
        const mammoth = await import("mammoth");
        const arrayBuffer = await file.arrayBuffer();
        const res = await mammoth.extractRawText({ arrayBuffer });
        resumeText = res.value;
      }

      const response = await fetch("/api/fit-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jdText }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Analysis failed.");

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
    setFile(null);
    setJdText("");
    setResult(null);
    setStep(1);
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
            <div style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at top right, rgba(114, 9, 183, 0.03) 0%, transparent 50%)', pointerEvents: 'none' }} />
            
            <div style={{ marginBottom: '48px' }}>
              <div style={{ 
                display: 'inline-flex', alignItems: 'center', gap: 10, 
                color: BRAND_COLOR, fontWeight: 900, fontSize: '13px', 
                textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '32px',
                background: `${BRAND_COLOR}10`, padding: '10px 28px', borderRadius: '100px',
                border: `1px solid ${BRAND_COLOR}20`
              }}>
                <Sparkles size={14} fill={BRAND_COLOR} /> AI Neural Matching Engine
              </div>
              <h2 style={{ fontSize: '56px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '24px', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                Compare Your Fit
              </h2>
              <p style={{ color: '#64748b', fontSize: '22px', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Paste the job description and upload your resume to get your instant match score.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', marginBottom: '48px', maxWidth: '1000px', margin: '0 auto 48px auto' }}>
              {/* Job Description Input */}
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  1. Paste Job Description
                </label>
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste roles, responsibilities, and skills here..."
                  style={{
                    width: '100%', height: '240px', padding: '24px', borderRadius: '32px',
                    border: '2px solid #f1f5f9', background: '#fbfcfd', fontSize: '16px', color: '#1e293b',
                    outline: 'none', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', resize: 'none',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = BRAND_COLOR;
                    e.target.style.background = '#fff';
                    e.target.style.boxShadow = `0 10px 30px ${BRAND_COLOR}10`;
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = '#f1f5f9';
                    e.target.style.background = '#fbfcfd';
                    e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.02)';
                  }}
                />
              </div>

              {/* Resume Upload */}
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '16px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  2. Upload Your Resume
                </label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    width: '100%', height: '240px', border: `2px dashed ${BRAND_COLOR}30`,
                    borderRadius: '32px', display: 'flex', flexDirection: 'column', 
                    alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    background: file ? `${BRAND_COLOR}05` : `linear-gradient(135deg, #ffffff 0%, #fbfdff 100%)`, 
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative', overflow: 'hidden'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = BRAND_COLOR;
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = `0 20px 40px ${BRAND_COLOR}10`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = `${BRAND_COLOR}30`;
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => setFile(e.target.files[0])}
                    accept=".pdf,.docx"
                    style={{ display: 'none' }}
                  />
                  {file ? (
                    <>
                      <div style={{ width: '64px', height: '64px', background: `${BRAND_COLOR}10`, borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND_COLOR, marginBottom: '20px' }}>
                        <FileText size={32} />
                      </div>
                      <p style={{ fontWeight: 800, color: BRAND_NAVY, fontSize: '18px', margin: 0 }}>{file.name}</p>
                      <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '8px' }}>Click to replace file</p>
                    </>
                  ) : (
                    <>
                      <div style={{ width: '64px', height: '64px', background: '#f1f5f9', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', marginBottom: '20px' }}>
                        <Upload size={32} />
                      </div>
                      <p style={{ fontWeight: 800, color: BRAND_NAVY, fontSize: '18px', margin: 0 }}>Drop PDF or DOCX</p>
                      <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '8px' }}>Max file size: 2MB</p>
                    </>
                  )}
                </div>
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
                width: '100%', maxWidth: '400px', padding: '24px', background: BRAND_COLOR, color: '#fff',
                borderRadius: '24px', fontWeight: 900, fontSize: '20px', border: 'none',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                boxShadow: `0 20px 40px ${BRAND_COLOR}30`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Analyze Candidate Fit <ArrowRight size={20} />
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
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{ position: 'absolute', inset: -40, background: `${BRAND_COLOR}20`, borderRadius: '50%', filter: 'blur(40px)' }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                style={{ width: '120px', height: '120px', border: `4px dashed ${BRAND_COLOR}`, borderRadius: '50%' }}
              />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <Activity size={48} style={{ color: BRAND_COLOR }} />
              </div>
            </div>
            <h3 style={{ fontSize: '36px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '16px' }}>Calculating Alignment...</h3>
            <p style={{ color: '#64748b', fontSize: '20px', maxWidth: '500px', lineHeight: 1.6 }}>
              Our AI is cross-referencing your skills and experience against the job description.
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
            {/* Results Header */}
            <div style={{
              background: '#fff', borderRadius: '48px', padding: '60px',
              boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9', position: 'relative', overflow: 'hidden'
            }}>
               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '8px', background: BRAND_COLOR }} />
               
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
                  <div style={{ padding: '10px 24px', background: `${BRAND_COLOR}10`, color: BRAND_COLOR, borderRadius: '100px', fontWeight: 900, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                    Match Analysis Report
                  </div>
                  <button onClick={reset} style={{ background: 'none', border: 'none', color: '#64748b', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '15px' }}>
                    <RefreshCw size={18} /> Run New Analysis
                  </button>
               </div>

               <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '60px' }}>
                  <div style={{ position: 'relative' }}>
                    <svg width="200" height="200" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                      <motion.circle 
                        cx="50" cy="50" r="45" fill="none" stroke={BRAND_COLOR} strokeWidth="8" 
                        strokeDasharray="283" 
                        initial={{ strokeDashoffset: 283 }}
                        animate={{ strokeDashoffset: 283 - (283 * result.matchScore) / 100 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                      />
                      <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" style={{ fontSize: '24px', fontWeight: 900, fill: BRAND_NAVY }}>
                        {result.matchScore}%
                      </text>
                    </svg>
                  </div>

                  <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '40px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '24px', lineHeight: 1.1 }}>
                      {result.status}
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '20px', lineHeight: 1.6, marginBottom: '32px' }}>
                      {result.recommendation}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '16px', fontWeight: 800, color: BRAND_NAVY }}>
                       <Target size={20} style={{ color: BRAND_COLOR }} /> Industry Alignment: <span style={{ color: BRAND_COLOR }}>{result.industryAlignment}</span>
                    </div>
                  </div>
               </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px' }}>
              {/* Matching Competencies */}
              <div style={{ background: '#fff', borderRadius: '32px', padding: '40px', border: '1px solid #f1f5f9', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.05)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '32px' }}>
                   <div style={{ width: '40px', height: '40px', background: '#f0fdf4', color: '#10b981', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CheckCircle size={24} />
                   </div>
                   Matching Competencies
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {result.strengths.map((s, i) => (
                    <div key={i} style={{ padding: '12px 20px', background: '#f0fdf4', border: '1px solid #dcfce7', borderRadius: '16px', fontSize: '15px', fontWeight: 700, color: '#166534' }}>
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              {/* Development Areas */}
              <div style={{ background: '#fff', borderRadius: '32px', padding: '40px', border: '1px solid #f1f5f9', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.05)' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '24px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '32px' }}>
                   <div style={{ width: '40px', height: '40px', background: '#fff7ed', color: '#f59e0b', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Target size={24} />
                   </div>
                   Strategic Gaps
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {result.weaknesses.map((w, i) => (
                    <div key={i} style={{ padding: '16px', background: '#fff7ed', border: '1px solid #ffedd5', borderRadius: '16px', fontSize: '15px', fontWeight: 600, color: '#9a3412', display: 'flex', gap: '12px' }}>
                      <div style={{ width: '6px', height: '6px', background: '#f59e0b', borderRadius: '50%', marginTop: '8px', flexShrink: 0 }} />
                      {w}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <button 
                onClick={() => window.location.href = '/career'}
                style={{ background: BRAND_NAVY, color: '#fff', padding: '20px 48px', borderRadius: '100px', fontWeight: 900, fontSize: '18px', border: 'none', cursor: 'pointer', boxShadow: '0 20px 40px rgba(15, 23, 42, 0.2)' }}
              >
                Apply for Recommended Roles <ArrowRight size={20} style={{ marginLeft: '12px' }} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
