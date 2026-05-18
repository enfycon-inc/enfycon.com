"use client";

import React, { useState, useRef, useEffect } from "react";
import { triggerLeadModal } from '@/utils/leadModal';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Trophy, 
  Target, 
  Zap, 
  ArrowRight,
  RefreshCw,
  Star,
  ShieldCheck,
  FileSearch
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); 
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (step === 4 && resultRef.current) {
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
        const pageText = textContent.items.map((item) => item.str).join(" ");
        fullText += pageText + "\n";
      }
      return fullText;
    } catch (err) {
      console.error("PDF Extraction Error:", err);
      throw new Error("Failed to load PDF library. Please refresh and try again.");
    }
  };

  const extractTextFromDocx = async (file) => {
    try {
      const mammoth = await import("mammoth");
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    } catch (err) {
      console.error("DOCX Extraction Error:", err);
      throw new Error("Failed to load DOCX library.");
    }
  };

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    if (selectedFile.type !== "application/pdf" && selectedFile.type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      setError("Please upload a PDF or DOCX file.");
      return;
    }
    setFile(selectedFile);
    setError(null);
    analyzeResume(selectedFile);
  };

  const analyzeResume = async (selectedFile) => {
    setLoading(true);
    setStep(2);
    setError(null);
    triggerLeadModal(async () => {
      try {
        let extractedText = "";
      if (selectedFile.type === "application/pdf") {
        extractedText = await extractTextFromPDF(selectedFile);
      } else {
        extractedText = await extractTextFromDocx(selectedFile);
      }
      if (!extractedText || extractedText.trim().length < 50) {
        throw new Error("Could not extract enough text from the resume.");
      }
      setStep(3);
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: extractedText }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Analysis failed.");
      setResult(data);
      setStep(4);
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
    setResult(null);
    setError(null);
    setStep(1);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div style={{ 
      width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '10px', 
      background: 'transparent',
      minHeight: '600px'
    }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="upload"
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
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.03) 0%, transparent 50%)', pointerEvents: 'none' }} />
            <div style={{ marginBottom: '48px' }}>
              <div style={{ 
                display: 'inline-flex', alignItems: 'center', gap: 10, 
                color: '#3b82f6', fontWeight: 900, fontSize: '13px', 
                textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '32px',
                background: 'rgba(59, 130, 246, 0.1)', padding: '10px 28px', borderRadius: '100px',
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}>
                <Zap size={14} fill="#3b82f6" /> Intelligence Dossier Audit
              </div>
              <h2 style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                Upload Your Resume
              </h2>
              <p style={{ color: '#64748b', fontSize: '22px', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                Drop your resume here or upload a file to get started with enfycon's AI Resume Analyzer.
              </p>
            </div>

            {/* Glass Drop-Zone */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              style={{
                maxWidth: '800px', margin: '0 auto', padding: '100px 40px',
                borderRadius: '60px', border: `2px dashed rgba(59, 130, 246, 0.2)`,
                background: `linear-gradient(135deg, #ffffff 0%, #f8faff 100%)`, cursor: 'pointer',
                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                position: 'relative', overflow: 'hidden',
                boxShadow: 'inset 0 2px 10px rgba(59, 130, 246, 0.02)'
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.borderColor = '#3b82f6'; 
                e.currentTarget.style.background = `#ffffff`;
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.01)';
                e.currentTarget.style.boxShadow = '0 30px 60px -15px rgba(59, 130, 246, 0.1)';
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.borderColor = `rgba(59, 130, 246, 0.2)`; 
                e.currentTarget.style.background = `linear-gradient(135deg, #ffffff 0%, #f8faff 100%)`;
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'inset 0 2px 10px rgba(59, 130, 246, 0.02)';
              }}
            >
              <div style={{ 
                width: '100px', height: '100px', background: 'rgba(59, 130, 246, 0.1)', 
                borderRadius: '32px', display: 'flex', alignItems: 'center', 
                justifyContent: 'center', color: '#3b82f6', marginBottom: '32px',
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}>
                <Upload size={48} />
              </div>
              <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
                Drop Resume Here
              </h3>
              <p style={{ color: '#64748b', fontSize: '18px', marginBottom: '40px' }}>
                Supported formats: <span style={{ color: '#0f172a', fontWeight: 800 }}>PDF & DOCX</span> (Max 2MB)
              </p>
              
              <button
                style={{
                  padding: '18px 50px', background: '#3b82f6', color: '#fff', 
                  borderRadius: '100px', fontWeight: 900, fontSize: '18px', border: 'none',
                  boxShadow: `0 20px 40px rgba(59, 130, 246, 0.3)`, cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                Launch Scanner
              </button>
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ 
                marginTop: '40px', padding: '20px 32px', background: 'rgba(239, 68, 68, 0.1)', 
                color: '#ef4444', borderRadius: '24px', display: 'inline-flex', 
                alignItems: 'center', gap: '14px', fontWeight: 700, border: '1px solid rgba(239, 68, 68, 0.2)'
              }}>
                <AlertCircle size={22} />
                <p>{error}</p>
              </motion.div>
            )}

            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.docx" style={{ display: 'none' }} />
            
            <p style={{ marginTop: '48px', fontSize: '15px', color: '#94a3b8', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
              <ShieldCheck size={20} /> 100% Secure & Confidential
            </p>
          </motion.div>
        )}

        {(step === 2 || step === 3) && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              padding: '120px 40px', textAlign: 'center', 
              background: '#f8fafc',
              borderRadius: '60px', border: '1px solid #e2e8f0',
              minHeight: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <div style={{ position: 'relative', width: '200px', height: '200px', marginBottom: '48px' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                style={{ 
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  border: `8px solid rgba(59, 130, 246, 0.1)`, borderTopColor: '#3b82f6',
                  filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.2))'
                }}
              />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                  {step === 2 ? <FileSearch size={80} /> : <Zap size={80} />}
                </motion.div>
              </div>
            </div>
            <h3 style={{ fontSize: '30px', fontWeight: 800, color: '#0f172a', marginBottom: '16px' }}>
              {step === 2 ? "Extracting Data..." : "Neural Scan Active"}
            </h3>
            <p style={{ color: '#64748b', fontSize: '20px' }}>
              {step === 2 ? "Auditing document architecture..." : "Auditing skill-gap industry metrics..."}
            </p>
          </motion.div>
        )}

        {step === 4 && result && (
          <motion.div
            ref={resultRef}
            key="results"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
          >
            <div style={{
              background: '#f8fafc',
              borderRadius: '60px', padding: '60px',
              border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: `linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.05))`, pointerEvents: 'none' }} />
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <svg width="260" height="260" style={{ transform: 'rotate(-90deg)', filter: 'drop-shadow(0 0 15px rgba(59, 130, 246, 0.1))' }}>
                    <circle cx="130" cy="130" r="120" fill="none" stroke="#e2e8f0" strokeWidth="18" />
                    <motion.circle
                      cx="130"
                      cy="130"
                      r="120"
                      fill="none"
                      stroke={result.score > 70 ? "#10b981" : result.score > 40 ? "#fbbf24" : "#ef4444"}
                      strokeWidth="18"
                      strokeDasharray="753.98"
                      initial={{ strokeDashoffset: 753.98 }}
                      animate={{ strokeDashoffset: 753.98 - (753.98 * result.score) / 100 }}
                      transition={{ duration: 3, ease: "easeOut" }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div style={{ position: 'absolute', textAlign: 'center' }}>
                    <div style={{ fontSize: '80px', fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>{result.score}</div>
                    <div style={{ fontSize: '13px', fontWeight: 900, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '4px', marginTop: '8px' }}>Neural Index</div>
                  </div>
                </div>

                <div style={{ flex: 1, minWidth: '340px' }}>
                  <div style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: '12px',
                    padding: '12px 28px', background: 'rgba(59, 130, 246, 0.1)',
                    color: '#3b82f6', borderRadius: '100px', fontSize: '16px',
                    fontWeight: 900, marginBottom: '28px', border: '1px solid rgba(59, 130, 246, 0.2)'
                  }}>
                    <Trophy size={20} /> Advanced Career Match
                  </div>
                  <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a', marginBottom: '24px', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                    {result.atsStatus}
                  </h2>
                  <p style={{ color: '#475569', fontSize: '20px', lineHeight: 1.6 }}>{result.summary}</p>
                  
                  <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                     <button onClick={reset} style={{ padding: '16px 32px', border: '1px solid #cbd5e1', borderRadius: '100px', fontWeight: 900, color: '#0f172a', background: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                      <RefreshCw size={20} /> Re-Scan Dossier
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '40px' }}>
              {/* Strategic Assets */}
              <div style={{ background: '#f8fafc', borderRadius: '48px', padding: '48px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '32px' }}>
                  <div style={{ width: '60px', height: '60px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <CheckCircle size={32} />
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a' }}>Strategic Assets</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {result.strengths.map((s, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px', padding: '24px', background: '#ffffff', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                      <Star size={22} style={{ color: '#fbbf24', shrink: 0, marginTop: '2px' }} />
                      <span style={{ fontWeight: 800, color: '#334155', fontSize: '18px' }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Keyword Intelligence */}
              <div style={{ background: '#f8fafc', borderRadius: '48px', padding: '48px', border: '1px solid #e2e8f0' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '32px' }}>
                  <div style={{ width: '60px', height: '60px', background: 'rgba(245, 158, 11, 0.1)', color: '#fbbf24', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    <Target size={32} />
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a' }}>Gap Intelligence</h3>
                </div>
                <p style={{ color: '#64748b', fontSize: '17px', marginBottom: '32px' }}>Critical keywords absent from your document architecture:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  {result.missingKeywords.map((kw, i) => (
                    <span key={i} style={{ padding: '14px 24px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '18px', fontSize: '16px', fontWeight: 900, color: '#2563eb', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Optimization Roadmap */}
            <div style={{ 
              background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`, 
              borderRadius: '60px', padding: '80px', color: '#fff',
              position: 'relative', overflow: 'hidden',
              boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.2)',
            }}>
              <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: '60%', height: '60%', background: `radial-gradient(circle, rgba(96, 165, 250, 0.1) 0%, transparent 70%)` }} />
              
              <h3 style={{ color: '#ffffff', fontSize: '30px', fontWeight: 800, marginBottom: '60px', display: 'flex', alignItems: 'center', gap: '20px', position: 'relative' }}>
                <Zap size={40} style={{ color: '#fbbf24' }} /> Neural Optimization Strategy
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', position: 'relative' }}>
                {result.suggestions.map((sug, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05, y: -5 }}
                    style={{ background: 'rgba(255,255,255,0.05)', padding: '40px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(96, 165, 250, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', fontSize: '20px', fontWeight: 900, color: '#60a5fa', border: '1px solid rgba(96, 165, 250, 0.2)' }}>
                      {i + 1}
                    </div>
                    <p style={{ fontSize: '20px', fontWeight: 800, lineHeight: 1.6, color: '#f8fafc' }}>{sug}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
