"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calculator, AlertCircle, Percent, Briefcase, TrendingUp, DollarSign, ChevronRight, RefreshCw } from "lucide-react";
import { triggerLeadModal } from '@/utils/leadModal';
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from 'react-dom';

export default function OfferPredictor() {
  const [formData, setFormData] = useState({
    currentSalary: "",
    offeredSalary: "",
    noticePeriod: 30,
    competingOffers: 0,
    relocationRequired: false,
    roleLevel: "mid",
  });
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (step === 2 && resultRef.current) {
      const headerOffset = 120;
      const elementPosition = resultRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  }, [step]);

  const calculateProbability = () => {
    triggerLeadModal(() => {
      let score = 50; // Base baseline probability
    let reasons = [];

    const current = parseFloat(formData.currentSalary);
    const offered = parseFloat(formData.offeredSalary);
    
    if (current && offered) {
      const hike = ((offered - current) / current) * 100;
      
      if (hike >= 30) {
        score += 25;
        reasons.push("Excellent salary hike (>30%) strongly encourages acceptance.");
      } else if (hike >= 15) {
        score += 10;
        reasons.push("Moderate salary hike (15-30%) meets standard market expectations.");
      } else {
        score -= 15;
        reasons.push("Low salary hike (<15%) significantly increases drop-out risk.");
      }
    }

    if (formData.noticePeriod > 60) {
      score -= 20;
      reasons.push("Long notice period (>60 days) increases risk of candidate finding counter-offers.");
    } else if (formData.noticePeriod <= 30) {
      score += 15;
      reasons.push("Short notice period reduces the window for competing offers.");
    }

    if (formData.competingOffers > 0) {
      score -= (formData.competingOffers * 15);
      reasons.push(`Candidate has ${formData.competingOffers} competing offer(s), creating high flight risk.`);
    }

    if (formData.relocationRequired) {
      score -= 10;
      reasons.push("Relocation requirement adds friction to the final decision.");
    }

    if (formData.roleLevel === "senior" || formData.roleLevel === "lead") {
      score -= 5;
      reasons.push("Senior/Lead roles generally have lower spontaneous acceptance rates due to complex transitions.");
    }

    // Clamp score between 0 and 99
    score = Math.max(5, Math.min(99, score));

    setResult({
        probability: Math.round(score),
        reasons,
      });
      setIsModalOpen(true);
    });
  };

  const reset = () => {
    setResult(null);
    setIsModalOpen(false);
  };

  return (
    <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <div style={{ background: '#fff', borderRadius: '40px', padding: '50px', border: '1px solid #e2e8f0', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px' }}>
          <div style={{ background: '#f0fdf4', color: '#10b981', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calculator size={30} />
          </div>
          <div>
            <h3 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: 0 }}>Candidate Parameters</h3>
            <p style={{ color: '#64748b', fontSize: '16px', margin: 0 }}>Enter data to calculate joining probability</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          
          <div>
            <label style={{ display: 'block', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>Current Salary ($/₹)</label>
            <div style={{ position: 'relative' }}>
              <DollarSign size={20} color="#94a3b8" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="number" 
                value={formData.currentSalary} 
                onChange={e => setFormData({...formData, currentSalary: e.target.value})}
                style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '16px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '16px' }}
                placeholder="e.g. 100000"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>Offered Salary ($/₹)</label>
            <div style={{ position: 'relative' }}>
              <TrendingUp size={20} color="#94a3b8" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="number" 
                value={formData.offeredSalary} 
                onChange={e => setFormData({...formData, offeredSalary: e.target.value})}
                style={{ width: '100%', padding: '15px 15px 15px 45px', borderRadius: '16px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '16px' }}
                placeholder="e.g. 135000"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>Notice Period (Days)</label>
            <input 
              type="number" 
              value={formData.noticePeriod} 
              onChange={e => setFormData({...formData, noticePeriod: e.target.value})}
              style={{ width: '100%', padding: '15px', borderRadius: '16px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '16px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>Known Competing Offers</label>
            <input 
              type="number" 
              value={formData.competingOffers} 
              onChange={e => setFormData({...formData, competingOffers: e.target.value})}
              style={{ width: '100%', padding: '15px', borderRadius: '16px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '16px' }}
              min="0"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>Role Level</label>
            <select 
              value={formData.roleLevel} 
              onChange={e => setFormData({...formData, roleLevel: e.target.value})}
              style={{ width: '100%', padding: '15px', borderRadius: '16px', border: '1px solid #cbd5e1', background: '#f8fafc', fontSize: '16px' }}
            >
              <option value="junior">Junior / Entry</option>
              <option value="mid">Mid-Level</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead / Manager</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginTop: '35px' }}>
            <input 
              type="checkbox" 
              id="relocation"
              checked={formData.relocationRequired}
              onChange={e => setFormData({...formData, relocationRequired: e.target.checked})}
              style={{ width: '20px', height: '20px', marginRight: '10px', cursor: 'pointer' }}
            />
            <label htmlFor="relocation" style={{ fontWeight: 700, color: '#334155', cursor: 'pointer' }}>Requires Relocation?</label>
          </div>

        </div>

        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <button
            onClick={calculateProbability}
            style={{
              padding: '20px 60px', background: '#0f172a', color: '#fff', borderRadius: '100px', fontSize: '20px', fontWeight: 800,
              border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '15px',
              boxShadow: '0 20px 40px -10px rgba(15,23,42,0.4)', transition: 'all 0.3s'
            }}
          >
            Calculate Prediction <ChevronRight size={24} />
          </button>
        </div>
      </div>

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
                  position: 'relative', width: '100%', maxWidth: '800px',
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
                    <div style={{ width: '40px', height: '40px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Calculator size={20} />
                    </div>
                    <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: 0 }}>Acceptance Probability Forecast</h2>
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
                  <div style={{ textAlign: 'center', background: '#f8fafc', padding: '30px', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', marginTop: 0 }}>Join Probability</h2>
                    <div style={{ fontSize: '96px', fontWeight: 900, color: result.probability > 70 ? '#10b981' : result.probability > 40 ? '#f59e0b' : '#ef4444', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {result.probability}<Percent size={60} strokeWidth={4} />
                    </div>
                    <p style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', marginTop: '15px', marginBottom: 0 }}>
                      {result.probability > 70 ? "Highly likely to join. Fast-track onboarding." : result.probability > 40 ? "Moderate risk. Keep candidate engaged." : "High drop-out risk. Prepare backup candidates."}
                    </p>
                  </div>

                  {/* Reasons & Influences */}
                  <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '30px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '20px', marginTop: 0 }}>Key Influencing Factors:</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {result.reasons?.map((reason, idx) => (
                        <li key={idx} style={{ display: 'flex', gap: '12px', fontSize: '15px', color: '#475569', alignItems: 'flex-start', fontWeight: 600 }}>
                          <AlertCircle size={20} color="#3b82f6" style={{ flexShrink: 0, marginTop: '2px' }} />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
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
                    Close Forecast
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
