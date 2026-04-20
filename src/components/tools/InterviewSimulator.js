"use client";

import React, { useState } from "react";
import { 
  MessageSquare, 
  Send, 
  RefreshCw, 
  CheckCircle,
  Zap,
  ArrowRight,
  TrendingUp,
  Brain,
  Award,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND_COLOR = "#f72585";
const BRAND_NAVY = "#0f172a";

const roles = [
  "US IT Recruiter",
  "Full Stack Developer",
  "Business Development Manager",
  "Data Scientist",
  "System Administrator",
  "UI/UX Designer"
];

export default function InterviewSimulator() {
  const [role, setRole] = useState("");
  const [step, setStep] = useState(1); // 1: Setup, 2: Interviewing, 3: Results
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const startInterview = async () => {
    if (!role) return;
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate", role })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error);
      setQuestions(data.questions);
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (!currentAnswer.trim()) return;
    const newAnswers = [...answers, { q: questions[currentQuestionIndex], a: currentAnswer }];
    setAnswers(newAnswers);
    setCurrentAnswer("");

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finalizeInterview(newAnswers);
    }
  };

  const finalizeInterview = async (finalTranscript) => {
    setLoading(true);
    try {
      const resp = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "evaluate", role, transcript: finalTranscript })
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error);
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
    setStep(1);
    setRole("");
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            style={{
              background: '#fff', borderRadius: '32px', padding: '60px 40px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
              border: '1px solid #f1f5f9', textAlign: 'center'
            }}
          >
            <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: `${BRAND_COLOR}15`, borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND_COLOR }}>
                <MessageSquare size={40} />
              </div>
            </div>
            <h2 style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '16px' }}>AI Interview Simulator</h2>
            <p style={{ color: '#64748b', fontSize: '18px', maxWidth: '600px', margin: '0 auto 40px' }}>
              Select your target role and practice with our AI recruiter. Get real-time feedback on your answers and confidence.
            </p>

            <div style={{ maxWidth: '400px', margin: '0 auto 32px' }}>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                style={{ 
                  width: '100%', padding: '20px', borderRadius: '16px', border: '2px solid #f1f5f9',
                  background: '#fbfcfd', fontSize: '16px', fontWeight: 700, color: BRAND_NAVY, outline: 'none'
                }}
              >
                <option value="">Choose a Career Path...</option>
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <button
              onClick={startInterview}
              disabled={!role || loading}
              style={{
                padding: '20px 48px', background: role ? BRAND_COLOR : '#cbd5e1', color: '#fff',
                borderRadius: '100px', fontWeight: 800, fontSize: '18px', border: 'none',
                cursor: role ? 'pointer' : 'default', transition: 'all 0.3s ease',
                boxShadow: role ? `0 10px 20px ${BRAND_COLOR}25` : 'none'
              }}
            >
              {loading ? "Preparing Interview..." : "Start Practice Session →"}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="interview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ background: '#fff', borderRadius: '32px', padding: '40px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', border: '1px solid #f1f5f9' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
              <div style={{ padding: '8px 16px', background: `${BRAND_COLOR}15`, color: BRAND_COLOR, borderRadius: '100px', fontWeight: 800, fontSize: '13px' }}>
                ROLE: {role}
              </div>
              <div style={{ fontWeight: 800, color: '#94a3b8' }}>
                Question {currentQuestionIndex + 1} of {questions.length}
              </div>
            </div>

            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ fontSize: '26px', fontWeight: 800, color: BRAND_NAVY, lineHeight: 1.4 }}>
                {questions[currentQuestionIndex]}
              </h3>
            </div>

            <div style={{ position: 'relative' }}>
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your response here... (Be detailed)"
                style={{
                  width: '100%', height: '200px', padding: '30px', borderRadius: '24px',
                  border: '2px solid #f1f5f9', background: '#f8fafc', fontSize: '17px',
                  color: '#1e293b', outline: 'none', resize: 'none', transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = BRAND_COLOR}
                onBlur={(e) => e.target.style.borderColor = '#f1f5f9'}
              />
              <button
                onClick={handleNext}
                disabled={!currentAnswer.trim() || loading}
                style={{
                  position: 'absolute', bottom: '20px', right: '20px',
                  background: currentAnswer.trim() ? BRAND_COLOR : '#cbd5e1',
                  color: '#fff', width: '60px', height: '60px', borderRadius: '50%',
                  border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                {loading ? <RefreshCw className="animate-spin" /> : <ChevronRight size={32} />}
              </button>
            </div>
            <p style={{ marginTop: '20px', color: '#94a3b8', fontSize: '14px', textAlign: 'center' }}>
              All answers are being recorded for final evaluation. Use the STAR method for best results.
            </p>
          </motion.div>
        )}

        {step === 3 && result && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            {/* Scorecard Hero */}
            <div style={{ background: '#fff', borderRadius: '32px', padding: '48px', border: '1px solid #f1f5f9', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)', position: 'relative' }}>
              <button onClick={reset} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: BRAND_COLOR, fontWeight: 800, cursor: 'pointer', display: 'flex', itemsCenter: 'center', gap: '8px' }}>
                <RefreshCw size={18} /> New Session
              </button>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px' }}>
                <div style={{ width: '180px', height: '180px', borderRadius: '50%', border: `12px solid ${BRAND_COLOR}10`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '48px', fontWeight: 900, color: BRAND_NAVY }}>{result.overallScore}</span>
                  <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase' }}>Session Score</span>
                </div>
                <div style={{ flex: 1 }}>
                   <div style={{ padding: '8px 16px', background: '#fef2f2', color: BRAND_COLOR, borderRadius: '100px', fontWeight: 800, fontSize: '13px', marginBottom: '16px', display: 'inline-block' }}>
                     Confidence Level: {result.confidenceLevel}
                   </div>
                   <h2 style={{ fontSize: '32px', fontWeight: 900, color: BRAND_NAVY, marginBottom: '16px' }}>Interview Performance</h2>
                   <p style={{ color: '#64748b', fontSize: '18px', lineHeight: 1.6 }}>{result.feedback}</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div style={{ background: '#fff', borderRadius: '24px', padding: '32px', border: '1px solid #f1f5f9' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <TrendingUp size={22} style={{ color: '#10b981' }} /> Key Improvements
                </h4>
                {result.improvements.map((imp, i) => (
                  <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '12px', marginBottom: '10px', fontSize: '14px', fontWeight: 600, color: '#475569' }}>
                    • {imp}
                  </div>
                ))}
              </div>

              <div style={{ background: '#fff', borderRadius: '24px', padding: '32px', border: '1px solid #f1f5f9' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 800, color: BRAND_NAVY, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Brain size={22} style={{ color: BRAND_COLOR }} /> Technical Mastery
                </h4>
                <p style={{ padding: '16px', borderLeft: `4px solid ${BRAND_COLOR}`, background: '#fdf2f8', fontSize: '15px', color: '#831843', fontWeight: 600, borderRadius: '4px' }}>
                  {result.technicalAccuracy}
                </p>
              </div>
            </div>

            <div style={{ background: BRAND_NAVY, borderRadius: '32px', padding: '48px', color: '#fff' }}>
              <h4 style={{ fontSize: '24px', fontWeight: 900, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Award size={28} style={{ color: '#fbbf24' }} /> Ideal Responses to Master
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {result.idealAnswers.map((ans, i) => (
                  <div key={i} style={{ padding: '24px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                     <div style={{ fontSize: '13px', fontWeight: 800, color: 'rgba(255,255,255,0.4)', marginBottom: '8px', textTransform: 'uppercase' }}>Question {i+1} Reference Answer</div>
                     <p style={{ fontSize: '16px', lineHeight: 1.6, color: 'rgba(255,255,255,0.85)' }}>{ans}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                onClick={reset}
                style={{
                  padding: '18px 40px', background: BRAND_COLOR, color: '#fff',
                  borderRadius: '100px', fontWeight: 800, fontSize: '18px', border: 'none',
                  cursor: 'pointer', transition: 'all 0.3s ease',
                  boxShadow: `0 10px 20px ${BRAND_COLOR}25`, display: 'inline-flex', alignItems: 'center', gap: '12px'
                }}
              >
                <RefreshCw size={20} /> Practice Another Role
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
