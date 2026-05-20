"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Upload, FileText, CheckCircle, AlertCircle, Zap, Target, Briefcase, ChevronRight, RefreshCw, Star, Type } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { triggerLeadModal } from "@/utils/leadModal";

export default function JdMatch() {
  const resultRef = useRef(null);
  const [file, setFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [jdUrl, setJdUrl] = useState("");
  const [fetching, setFetching] = useState(false);
  const [jdInputMethod, setJdInputMethod] = useState("text"); // 'text' or 'file'
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);
  const jdFileInputRef = useRef(null);

  const handleFetchJd = async () => {
    if (!jdUrl || !jdUrl.startsWith("http")) {
      setError("Please enter a valid URL (starting with http:// or https://)");
      return;
    }
    setFetching(true);
    setError(null);
    try {
      const response = await fetch("/api/tools/fetch-jd", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: jdUrl }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      setJdText(data.text);
      setJdInputMethod("text"); // Switch to text mode to show results
      Swal.fire({
        icon: 'success',
        title: 'JD Fetched!',
        text: 'The job description has been automatically extracted from the link.',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setFetching(false);
    }
  };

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
        fullText += textContent.items.map((item) => item.str).join(" ") + "\n";
      }
      return fullText;
    } catch (err) {
      throw new Error("Failed to extract PDF text. Ensure the PDF is not an image.");
    }
  };

  const extractTextFromDocx = async (file) => {
    try {
      const mammoth = await import("mammoth");
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    } catch (err) {
      throw new Error("Failed to extract DOCX text.");
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    if (!selectedFile.type.includes("pdf") && !selectedFile.name.endsWith(".docx")) {
      setError("Please upload a PDF or DOCX file.");
      return;
    }
    setFile(selectedFile);
    setError(null);
  };

  const handleJdFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    if (!selectedFile.type.includes("pdf") && !selectedFile.name.endsWith(".docx")) {
      setError("Please upload a PDF or DOCX file for the JD.");
      return;
    }
    setJdFile(selectedFile);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload your resume.");
      return;
    }

    if (jdInputMethod === "text" && (!jdText || jdText.trim().length < 50)) {
      setError("Please provide a valid Job Description (at least 50 characters). You can paste it or use the Auto-Fetch button.");
      return;
    }

    if (jdInputMethod === "file" && !jdFile) {
      setError("Please upload a Job Description file.");
      return;
    }

    setLoading(true);
    setStep(2);
    setError(null);

    triggerLeadModal(async () => {
      try {
        // Extract Resume Text
        let resumeExtracted = "";
        if (file.type === "application/pdf") {
          resumeExtracted = await extractTextFromPDF(file);
        } else {
          resumeExtracted = await extractTextFromDocx(file);
        }

        // Extract JD Text if needed
        let finalJdText = jdText;
        if (jdInputMethod === "file") {
          if (jdFile.type === "application/pdf") {
            finalJdText = await extractTextFromPDF(jdFile);
          } else {
            finalJdText = await extractTextFromDocx(jdFile);
          }
        }

        if (!resumeExtracted || resumeExtracted.trim().length < 50) {
          throw new Error("Could not extract enough text from the resume.");
        }

        if (!finalJdText || finalJdText.trim().length < 50) {
          throw new Error("Could not extract enough text from the job description.");
        }

        const response = await fetch("/api/tools/resume-vs-jd-match", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resumeText: resumeExtracted,
            jdText: finalJdText,
            jobUrl: jdUrl
          }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Analysis failed.");

        setResult(data);
        setStep(1);
        setIsModalOpen(true);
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
    setJdFile(null);
    setJdText("");
    setJdUrl("");
    setResult(null);
    setError(null);
    setStep(1);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (jdFileInputRef.current) jdFileInputRef.current.value = "";
  };



  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 15px' }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))',
              gap: '30px'
            }}
          >
            {/* Step 1: Upload Resume */}
            <div style={{ background: '#fff', borderRadius: '40px', padding: '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', minHeight: '520px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
                <div style={{ background: '#eff6ff', color: '#3b82f6', width: '50px', height: '50px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={24} />
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Step 1: Resume</h3>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                  flex: 1, padding: '60px 20px', textAlign: 'center', borderRadius: '24px',
                  border: `2px dashed ${file ? '#10b981' : '#cbd5e1'}`,
                  background: file ? '#f0fdf4' : '#f8fafc', cursor: 'pointer',
                  transition: 'all 0.3s', display: 'flex', flexDirection: 'column', justifyContent: 'center'
                }}
              >
                {file ? (
                  <>
                    <CheckCircle size={54} color="#10b981" style={{ margin: '0 auto 15px' }} />
                    <p style={{ color: '#0f172a', fontWeight: 700, fontSize: '18px' }}>{file.name}</p>
                    <p style={{ color: '#64748b', fontSize: '14px', marginTop: '5px' }}>Click to change</p>
                  </>
                ) : (
                  <>
                    <Upload size={54} color="#94a3b8" style={{ margin: '0 auto 15px' }} />
                    <p style={{ color: '#0f172a', fontWeight: 700, fontSize: '20px' }}>Upload Resume (PDF/DOCX)</p>
                  </>
                )}
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".pdf,.docx" style={{ display: 'none' }} />
            </div>

            {/* Step 2: Job Description */}
            <div style={{ background: '#fff', borderRadius: '40px', padding: '40px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', minHeight: '520px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ background: '#fdf4ff', color: '#d946ef', width: '50px', height: '50px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Briefcase size={24} />
                  </div>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Step 2: JD</h3>
                </div>

                {/* Method Toggle */}
                <div style={{ display: 'flex', background: '#f1f5f9', padding: '5px', borderRadius: '12px' }}>
                  <button
                    onClick={() => setJdInputMethod("text")}
                    style={{
                      padding: '8px 15px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 700,
                      background: jdInputMethod === "text" ? '#fff' : 'transparent',
                      color: jdInputMethod === "text" ? '#d946ef' : '#64748b',
                      boxShadow: jdInputMethod === "text" ? '0 2px 5px rgba(0,0,0,0.05)' : 'none'
                    }}
                  >
                    Paste
                  </button>
                  <button
                    onClick={() => setJdInputMethod("file")}
                    style={{
                      padding: '8px 15px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 700,
                      background: jdInputMethod === "file" ? '#fff' : 'transparent',
                      color: jdInputMethod === "file" ? '#d946ef' : '#64748b',
                      boxShadow: jdInputMethod === "file" ? '0 2px 5px rgba(0,0,0,0.05)' : 'none'
                    }}
                  >
                    File
                  </button>
                </div>
              </div>

              {/* Job URL (Optional) */}
              <div style={{ marginBottom: '25px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: '#64748b', marginBottom: '10px' }}>Job Posting URL</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    value={jdUrl}
                    onChange={(e) => setJdUrl(e.target.value)}
                    placeholder="https://..."
                    style={{
                      flex: 1, padding: '12px 20px', borderRadius: '12px',
                      border: '1px solid #cbd5e1', background: '#f8fafc',
                      fontSize: '15px', color: '#334155', outline: 'none'
                    }}
                  />
                  <button
                    onClick={handleFetchJd}
                    disabled={fetching || !jdUrl}
                    style={{
                      background: '#0f172a', color: '#fff', border: 'none', padding: '0 20px', borderRadius: '12px',
                      fontSize: '14px', fontWeight: 700, cursor: fetching ? 'wait' : 'pointer', opacity: (!jdUrl || fetching) ? 0.5 : 1
                    }}
                  >
                    {fetching ? <RefreshCw className="animate-spin" size={18} /> : 'Auto-Fetch'}
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '6px' }}>Paste a link and click Auto-Fetch to extract details instantly.</p>
              </div>

              {jdInputMethod === "text" ? (
                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder={fetching ? "Extracting content from URL..." : "Paste the job description here..."}
                  style={{
                    width: '100%', flex: 1, padding: '20px', borderRadius: '24px',
                    border: '1px solid #cbd5e1', background: '#f8fafc',
                    fontSize: '16px', color: '#334155', resize: 'none',
                    outline: 'none', transition: 'border-color 0.3s', minHeight: '200px'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#d946ef'}
                  onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                />
              ) : (
                <div
                  onClick={() => jdFileInputRef.current?.click()}
                  style={{
                    flex: 1, padding: '60px 20px', textAlign: 'center', borderRadius: '24px',
                    border: `2px dashed ${jdFile ? '#d946ef' : '#cbd5e1'}`,
                    background: jdFile ? '#fdf4ff' : '#f8fafc', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', justifyContent: 'center',
                    transition: 'all 0.3s', minHeight: '200px'
                  }}
                >
                  {jdFile ? (
                    <>
                      <CheckCircle size={54} color="#d946ef" style={{ margin: '0 auto 15px' }} />
                      <p style={{ color: '#0f172a', fontWeight: 700, fontSize: '18px' }}>{jdFile.name}</p>
                    </>
                  ) : (
                    <>
                      <Upload size={54} color="#94a3b8" style={{ margin: '0 auto 15px' }} />
                      <p style={{ color: '#0f172a', fontWeight: 700, fontSize: '20px' }}>Upload JD File</p>
                    </>
                  )}
                  <input type="file" ref={jdFileInputRef} onChange={handleJdFileChange} accept=".pdf,.docx" style={{ display: 'none' }} />
                </div>
              )}
            </div>

            <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '20px' }}>
              {error && (
                <div style={{ color: '#ef4444', background: '#fef2f2', padding: '15px', borderRadius: '15px', marginBottom: '25px', display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: 600 }}>
                  <AlertCircle size={20} /> {error}
                </div>
              )}
              <br />
              <button
                onClick={handleAnalyze}
                disabled={loading || !file || (jdInputMethod === 'text' ? !jdText.trim() : !jdFile)}
                style={{
                  padding: '20px 60px', background: (loading || !file || (jdInputMethod === 'text' ? !jdText.trim() : !jdFile)) ? '#cbd5e1' : '#0f172a',
                  color: '#fff', borderRadius: '100px', fontSize: '20px', fontWeight: 800,
                  border: 'none', cursor: (loading || !file || (jdInputMethod === 'text' ? !jdText.trim() : !jdFile)) ? 'not-allowed' : 'pointer',
                  display: 'inline-flex', alignItems: 'center', gap: '15px',
                  boxShadow: '0 20px 40px -10px rgba(15,23,42,0.4)', transition: 'all 0.3s'
                }}
              >
                {loading ? 'Analyzing...' : 'Analyze Match'} <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', padding: '100px 20px' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} style={{ display: 'inline-block', marginBottom: '30px' }}>
              <RefreshCw size={64} color="#3b82f6" />
            </motion.div>
            <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0f172a' }}>AI Analysis in Progress...</h2>
            <p style={{ color: '#64748b', fontSize: '18px' }}>Evaluating skill alignment and extracting key insights from your resume.</p>
          </motion.div>
        )}

      </AnimatePresence>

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
                  position: 'relative', width: '100%', maxWidth: '1000px',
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
                    <div style={{ width: '40px', height: '40px', background: '#eff6ff', color: '#3b82f6', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Zap size={20} fill="#3b82f6" />
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: 0 }}>AI Precision Match Report</h2>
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
                  {/* Header Score */}
                  <div style={{ background: '#f8fafc', borderRadius: '24px', padding: '40px', display: 'flex', alignItems: 'center', gap: '50px', border: '1px solid #e2e8f0', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div style={{ position: 'relative', width: '160px', height: '160px', flexShrink: 0 }}>
                      <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
                        <circle cx="80" cy="80" r="70" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                        <motion.circle
                          cx="80" cy="80" r="70" fill="none" strokeWidth="12" strokeLinecap="round"
                          stroke={result.score > 75 ? "#10b981" : result.score > 50 ? "#f59e0b" : "#ef4444"}
                          strokeDasharray="439.82"
                          initial={{ strokeDashoffset: 439.82 }}
                          animate={{ strokeDashoffset: 439.82 - (439.82 * result.score) / 100 }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </svg>
                      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '44px', fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>{result.score}</span>
                        <span style={{ fontSize: '12px', fontWeight: 700, color: '#94a3b8' }}>MATCH</span>
                      </div>
                    </div>
                    <div style={{ flex: 1, minWidth: '250px', textAlign: 'left' }}>
                      <h3 style={{ fontSize: '28px', fontWeight: 900, color: '#0f172a', marginBottom: '10px' }}>{result.matchLevel}</h3>
                      <p style={{ fontSize: '16px', color: '#475569', lineHeight: 1.6, margin: 0 }}>{result.summary}</p>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
                    {/* Strengths */}
                    <div style={{ background: '#f0fdf4', borderRadius: '24px', padding: '30px', border: '1px solid #bbf7d0' }}>
                      <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#166534', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <CheckCircle size={24} /> Aligned Strengths
                      </h3>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {result.strengths.map((str, idx) => (
                          <li key={idx} style={{ display: 'flex', gap: '10px', color: '#15803d', fontSize: '15px', fontWeight: 600 }}>
                            <Star size={18} style={{ flexShrink: 0, marginTop: '2px' }} fill="#16a34a" color="#16a34a" /> {str}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Missing Keywords */}
                    <div style={{ background: '#fef2f2', borderRadius: '24px', padding: '30px', border: '1px solid #fecaca' }}>
                      <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#991b1b', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Target size={24} /> Missing Keywords
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {result.missingKeywords.map((kw, idx) => (
                          <span key={idx} style={{ background: '#fee2e2', color: '#b91c1c', padding: '8px 16px', borderRadius: '100px', fontWeight: 700, fontSize: '14px' }}>
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Extracted Comparison Data */}
                  {result.extractedInfo && (
                    <div style={{ background: '#f8fafc', borderRadius: '24px', padding: '30px', border: '1px solid #e2e8f0' }}>
                      <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#334155', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap size={24} color="#f59e0b" /> Important Items Collected
                      </h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        {/* Skills Comparison */}
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                          <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '12px' }}>Top Skills Detected</h4>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {result.extractedInfo.resumeSkills.map((skill, i) => (
                              <span key={i} style={{ background: '#eff6ff', color: '#2563eb', padding: '5px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: 700 }}>{skill}</span>
                            ))}
                          </div>
                        </div>
                        {/* Experience Comparison */}
                        <div style={{ background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #f1f5f9' }}>
                          <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '12px' }}>Experience Alignment</h4>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div>
                              <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Candidate</p>
                              <p style={{ fontSize: '20px', fontWeight: 900, color: '#0f172a', margin: 0 }}>{result.extractedInfo.resumeExp} yrs</p>
                            </div>
                            <div style={{ height: '24px', width: '1px', background: '#e2e8f0' }}></div>
                            <div>
                              <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Required</p>
                              <p style={{ fontSize: '20px', fontWeight: 900, color: '#0f172a', margin: 0 }}>{result.extractedInfo.jdMinExp}+ yrs</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ATS Tailoring Tips */}
                  {result.tailoringTips && (
                    <div style={{ background: '#eff6ff', borderRadius: '24px', padding: '30px', border: '1px solid #bfdbfe' }}>
                      <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#1e40af', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Zap size={24} /> ATS Resume Tailoring Tips
                      </h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '15px' }}>
                        {result.tailoringTips.map((tip, idx) => (
                          <div key={idx} style={{ background: '#fff', padding: '15px 20px', borderRadius: '16px', border: '1px solid #dbeafe', color: '#1e3a8a', fontSize: '14px', fontWeight: 600, lineHeight: 1.4 }}>
                            <span style={{ display: 'inline-block', width: '20px', height: '20px', background: '#3b82f6', color: '#fff', borderRadius: '50%', textAlign: 'center', fontSize: '12px', lineHeight: '20px', marginRight: '8px' }}>{idx + 1}</span>
                            {tip}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
                    Close Report
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
