"use client";

import React, { useState, useRef } from "react";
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
  Upload
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// Components are client-side only, but top-level imports of legacy browser libs can still crash SSR.
// We will import pdfjs dynamically inside the extraction function.

const BRAND_COLOR = "#7209b7"; // Use different brand color for this tool
const BRAND_NAVY = "#0f172a";

export default function FitScore() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Input, 2: Analyzing, 3: Results
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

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
      setError("The job description is too short. Please provide a few keywords or the job title.");
      return;
    }

    setLoading(true);
    setStep(2);
    setError(null);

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
  };

  const reset = () => {
    setFile(null);
    setJdText("");
    setResult(null);
    setStep(1);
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
              border: '1px solid #f1f5f9'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <div style={{ 
                width: '80px', height: '80px', background: `${BRAND_COLOR}15`, 
                borderRadius: '24px', display: 'flex', alignItems: 'center', 
                justifyContent: 'center', color: BRAND_COLOR, margin: '0 auto 24px'
              }}>
                <Users size={40} />
              </div>
              <h2 style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '12px' }}>
                Candidate Fit Score
              </h2>
              <p style={{ color: '#64748b', fontSize: '18px' }}>
                Compare your resume to any job description to see your match percentage.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '40px' }}>
              {/* Job Description Input */}
              <div>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '12px', fontSize: '14px', textTransform: 'uppercase' }}>
                  1. Paste Job Description
                </label>
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste the job requirements here..."
                  style={{
                    width: '100%', height: '200px', padding: '20px', borderRadius: '20px',
                    border: '2px solid #f1f5f9', background: '#fbfcfd', fontSize: '15px', color: '#1e293b',
                    outline: 'none', transition: 'border-color 0.2s', resize: 'none'
                  }}
                  onFocus={e => e.target.style.borderColor = BRAND_COLOR}
                  onBlur={e => e.target.style.borderColor = '#f1f5f9'}
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label style={{ display: 'block', fontWeight: 800, color: BRAND_NAVY, marginBottom: '12px', fontSize: '14px', textTransform: 'uppercase' }}>
                  2. Upload Resume
                </label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    width: '100%', height: '200px', border: '2px dashed #e2e8f0',
                    borderRadius: '20px', display: 'flex', flexDirection: 'column', 
                    alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    background: file ? `${BRAND_COLOR}05` : '#fbfcfd', transition: 'all 0.2s'
                  }}
                  onMouseEnter={e => e.target.style.borderColor = BRAND_COLOR}
                  onMouseLeave={e => e.target.style.borderColor = '#e2e8f0'}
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
                      <FileText size={48} style={{ color: BRAND_COLOR, marginBottom: '12px' }} />
                      <p style={{ fontWeight: 700, color: BRAND_NAVY }}>{file.name}</p>
                      <p style={{ fontSize: '12px', color: '#94a3b8' }}>Click to change</p>
                    </>
                  ) : (
                    <>
                      <Upload size={48} style={{ color: '#cbd5e1', marginBottom: '12px' }} />
                      <p style={{ fontWeight: 700, color: '#94a3b8' }}>Drop PDF or DOCX</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {error && (
              <div style={{ 
                marginBottom: '24px', padding: '16px', background: '#fef2f2', 
                color: '#dc2626', borderRadius: '16px', display: 'flex', itemsCenter: 'center', gap: '8px', justifyContent: 'center' 
              }}>
                <AlertCircle size={20} /> <span style={{ fontWeight: 600 }}>{error}</span>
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
              Analyze Candidate Fit <Zap size={20} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ textAlign: 'center', padding: '100px 0', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          >
            <div style={{ position: 'relative', marginBottom: '40px' }}>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ position: 'absolute', inset: -20, background: `${BRAND_COLOR}10`, borderRadius: '50%' }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                style={{ width: '100px', height: '100px', border: `4px dashed ${BRAND_COLOR}`, borderRadius: '50%' }}
              />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <Activity size={40} style={{ color: BRAND_COLOR }} />
              </div>
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '12px' }}>Analyzing Candidate Fit...</h3>
            <p style={{ color: '#64748b', fontSize: '18px', maxWidth: '400px' }}>
              Our AI is comparing 2,000+ data points between your resume and the job requirements.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '8px' }}>
              {[0, 1, 2].map(i => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                  style={{ width: '8px', height: '8px', background: BRAND_COLOR, borderRadius: '50%' }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {step === 3 && result && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            {/* Fit Score Hero */}
            <div style={{
              background: '#fff', borderRadius: '32px', padding: '48px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9', position: 'relative'
            }}>
              <button onClick={reset} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: BRAND_COLOR, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={18} /> New Analysis
              </button>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ 
                    width: '180px', height: '180px', borderRadius: '50%',
                    border: `12px solid ${BRAND_COLOR}10`, display: 'flex',
                    flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '48px', fontWeight: 900, color: BRAND_NAVY }}>{result.matchScore}%</span>
                    <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase' }}>Match</span>
                  </div>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ padding: '8px 16px', background: `${BRAND_COLOR}10`, color: BRAND_COLOR, borderRadius: '100px', display: 'inline-block', fontWeight: 800, marginBottom: '16px' }}>
                    {result.status}
                  </div>
                  <h2 style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '16px' }}>Hiring Insight</h2>
                  <p style={{ color: '#64748b', fontSize: '18px', lineHeight: 1.6 }}>{result.recommendation}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              {/* Strengths */}
              <div style={{ background: '#fff', borderRadius: '24px', padding: '32px', border: '1px solid #f1f5f9' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px' }}>
                   <CheckCircle size={22} style={{ color: '#10b981' }} /> Matching Competencies
                </h4>
                {result.strengths.map((s, i) => (
                  <div key={i} style={{ padding: '12px', background: '#f0fdf4', borderRadius: '12px', marginBottom: '10px', fontSize: '14px', fontWeight: 600, color: '#166534' }}>
                    {s}
                  </div>
                ))}
              </div>

              {/* Weaknesses */}
              <div style={{ background: '#fff', borderRadius: '24px', padding: '32px', border: '1px solid #f1f5f9' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px' }}>
                   <Target size={22} style={{ color: '#f59e0b' }} /> Areas to Improve
                </h4>
                {result.weaknesses.map((w, i) => (
                  <div key={i} style={{ padding: '12px', background: '#fff7ed', borderRadius: '12px', marginBottom: '10px', fontSize: '14px', fontWeight: 600, color: '#9a3412' }}>
                    {w}
                  </div>
                ))}
              </div>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '24px' }}>
                Overall Industry Alignment: <span style={{ fontWeight: 700, color: BRAND_NAVY }}>{result.industryAlignment}</span>
              </p>
              <button 
                onClick={() => window.location.href = '/career'}
                style={{ background: BRAND_NAVY, color: '#fff', padding: '16px 40px', borderRadius: '100px', fontWeight: 800, border: 'none', cursor: 'pointer' }}
              >
                Apply for Roles now <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
