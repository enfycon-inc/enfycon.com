"use client";

import React, { useState, useRef } from "react";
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
  const fileInputRef = useRef(null);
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

        const response = await fetch("/api/tools/jd-match", {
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
    setJdFile(null);
    setJdText("");
    setJdUrl("");
    setResult(null);
    setError(null);
    setStep(1);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (jdFileInputRef.current) jdFileInputRef.current.value = "";
  };

  React.useEffect(() => {
    if (step === 3 && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [step]);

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

        {step === 3 && result && (
          <motion.div ref={resultRef} key="results" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#0f172a', margin: 0 }}>Analysis Complete</h2>
              <button onClick={reset} style={{ padding: '10px 25px', background: '#cbd5e1', color: '#0f172a', borderRadius: '100px', fontSize: '16px', fontWeight: 800, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }}>
                ✕ Close Report
              </button>
            </div>

            {/* Header Score */}
            <div style={{ background: '#fff', borderRadius: '40px', padding: '50px', display: 'flex', alignItems: 'center', gap: '50px', border: '1px solid #e2e8f0', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                <svg width="200" height="200" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="100" cy="100" r="90" fill="none" stroke="#f1f5f9" strokeWidth="16" />
                  <motion.circle
                    cx="100" cy="100" r="90" fill="none" strokeWidth="16" strokeLinecap="round"
                    stroke={result.score > 75 ? "#10b981" : result.score > 50 ? "#f59e0b" : "#ef4444"}
                    strokeDasharray="565.48"
                    initial={{ strokeDashoffset: 565.48 }}
                    animate={{ strokeDashoffset: 565.48 - (565.48 * result.score) / 100 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '54px', fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>{result.score}</span>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#94a3b8' }}>MATCH</span>
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a', marginBottom: '15px' }}>{result.matchLevel}</h2>
                <p style={{ fontSize: '20px', color: '#475569', lineHeight: 1.6 }}>{result.summary}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
              {/* Strengths */}
              <div style={{ background: '#f0fdf4', borderRadius: '40px', padding: '40px', border: '1px solid #bbf7d0' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#166534', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CheckCircle size={28} /> Aligned Strengths
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {result.strengths.map((str, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '12px', color: '#15803d', fontSize: '18px', fontWeight: 600 }}>
                      <Star size={20} style={{ shrink: 0, marginTop: '3px' }} fill="#16a34a" color="#16a34a" /> {str}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing Keywords */}
              <div style={{ background: '#fef2f2', borderRadius: '40px', padding: '40px', border: '1px solid #fecaca' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#991b1b', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Target size={28} /> Missing Keywords
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {result.missingKeywords.map((kw, idx) => (
                    <span key={idx} style={{ background: '#fee2e2', color: '#b91c1c', padding: '10px 20px', borderRadius: '100px', fontWeight: 700, fontSize: '16px' }}>
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* NEW: Extracted Comparison Data */}
            {result.extractedInfo && (
              <div style={{ background: '#f8fafc', borderRadius: '40px', padding: '40px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#334155', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Zap size={28} color="#f59e0b" /> Important Items Collected
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                  {/* Skills Comparison */}
                  <div style={{ background: '#fff', padding: '25px', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '15px' }}>Top Skills Detected</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {result.extractedInfo.resumeSkills.map((skill, i) => (
                        <span key={i} style={{ background: '#eff6ff', color: '#2563eb', padding: '6px 12px', borderRadius: '8px', fontSize: '14px', fontWeight: 700 }}>{skill}</span>
                      ))}
                    </div>
                  </div>
                  {/* Experience Comparison */}
                  <div style={{ background: '#fff', padding: '25px', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '15px' }}>Experience Alignment</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div>
                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Candidate</p>
                        <p style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: 0 }}>{result.extractedInfo.resumeExp} yrs</p>
                      </div>
                      <div style={{ height: '30px', width: '1px', background: '#e2e8f0' }}></div>
                      <div>
                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Required</p>
                        <p style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: 0 }}>{result.extractedInfo.jdMinExp}+ yrs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ATS Tailoring Tips */}
            {result.tailoringTips && (
              <div style={{ background: '#eff6ff', borderRadius: '40px', padding: '40px', border: '1px solid #bfdbfe' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#1e40af', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Zap size={28} /> ATS Resume Tailoring Tips
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                  {result.tailoringTips.map((tip, idx) => (
                    <div key={idx} style={{ background: '#fff', padding: '20px', borderRadius: '20px', border: '1px solid #dbeafe', color: '#1e3a8a', fontSize: '16px', fontWeight: 600, lineHeight: 1.5 }}>
                      <span style={{ display: 'inline-block', width: '24px', height: '24px', background: '#3b82f6', color: '#fff', borderRadius: '50%', textAlign: 'center', fontSize: '14px', lineHeight: '24px', marginRight: '10px' }}>{idx + 1}</span>
                      {tip}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <button onClick={reset} style={{ padding: '15px 40px', background: '#fff', color: '#0f172a', borderRadius: '100px', fontSize: '18px', fontWeight: 800, border: '2px solid #e2e8f0', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '10px', transition: 'all 0.3s' }}>
                <RefreshCw size={20} /> Analyze Another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
