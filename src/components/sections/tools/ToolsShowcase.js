"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Target, 
  Users, 
  FileSearch,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";



export default function ToolsShowcase() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section style={{ 
      padding: '100px 24px', 
      backgroundColor: '#f1f5f9',
      position: 'relative',
      overflow: 'hidden'
    }} className="tools-showcase-section">
      {/* Animated Energy Orbs - Client Side Only to avoid Hydration issues */}
      {mounted && (
        <>
          <motion.div
            animate={{ 
              x: [0, 80, -40, 0],
              y: [0, -40, 40, 0],
              scale: [1, 1.1, 0.9, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ 
              position: 'absolute', top: '10%', left: '5%', 
              width: '300px', height: '300px', 
              background: 'radial-gradient(circle, rgba(67, 97, 238, 0.1) 0%, transparent 70%)',
              filter: 'blur(40px)', zIndex: 0
            }} 
          />
        </>
      )}
      
      <div style={{ maxWidth: 1140, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* Animated heading */}
        <motion.div
          className="heading-wrap-content"
          style={{ marginBottom: '60px' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="sec-heading style-2 style-6">
            <span className="sub-title" style={{ marginBottom: '16px' }}>
              <i className="tji-box"></i>Accelerate your Career Path
            </span>
            <h2 className="sec-title" style={{ maxWidth: '900px' }}>
              Empower Your Success with enfycon AI Power
            </h2>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {[
              {
                  title: 'Resume Analyzer',
                  desc: 'Check your ATS compatibility, missing keywords, and get instant feedback.',
                  icon: <FileSearch size={24} strokeWidth={2.5} color="#2563eb" />,
                  color: '#2563eb',
                  bg: 'rgba(37,99,235,0.12)',
                  image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                  link: '/tools/resume-analyzer'
              },
              {
                  title: 'Candidate Fit Score',
                  desc: 'Compare your resume directly against any job description for an AI fit match.',
                  icon: <Target size={24} strokeWidth={2.5} color="#8b5cf6" />,
                  color: '#8b5cf6',
                  bg: 'rgba(139,92,246,0.12)',
                  image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                  link: '/tools/fit-score'
              },
              {
                  title: 'Interview Simulator',
                  desc: 'Practice with our AI Recruiter. Get instant feedback on your answers.',
                  icon: <Users size={24} strokeWidth={2.5} color="#0ea5e9" />,
                  color: '#0ea5e9',
                  bg: 'rgba(14,165,233,0.12)',
                  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                  link: '/tools/interview-simulator'
              },
              {
                  title: 'Skill Gap Analyzer',
                  desc: 'Identify missing skills for your dream role and get an AI learning roadmap.',
                  icon: <Zap size={24} strokeWidth={2.5} color="#10b981" />,
                  color: '#10b981',
                  bg: 'rgba(16,185,129,0.12)',
                  image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                  link: '/tools/skill-gap'
              }
          ].map((tool, i) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
            >
              <Link href={tool.link} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div
                    style={{
                        background: '#fff',
                        border: `2px solid ${tool.color}33`,
                        borderRadius: '20px',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        height: '100%',
                        transition: 'transform 0.25s, box-shadow 0.25s',
                        cursor: 'pointer',
                        overflow: 'hidden'
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 16px 40px ${tool.color}22`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                    {/* Vibrant Picture Header */}
                    <div style={{ width: '100%', height: '130px', position: 'relative' }}>
                        <Image src={tool.image} alt={tool.title} width={400} height={200} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '40px', background: 'linear-gradient(to top, #fff, transparent)' }}></div>
                    </div>
                    
                    {/* Content */}
                    <div style={{ padding: '0 24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                        <div style={{
                            width: '56px', height: '56px', borderRadius: '50%',
                            background: tool.bg, display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                            margin: '-28px auto 16px', position: 'relative', zIndex: 2,
                            border: '4px solid #fff',
                            boxShadow: `0 8px 16px ${tool.color}22`
                        }}>{tool.icon}</div>
                        <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#111827', marginBottom: '10px', lineHeight: 1.3 }}>{tool.title}</h3>
                        <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{tool.desc}</p>
                    </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' }}
          style={{ marginTop: '60px', textAlign: 'center' }}
        >
          <Link href="/tools" style={{ 
            padding: '16px 40px', border: '1px solid #e2e8f0', borderRadius: '100px', 
            fontWeight: 800, color: '#0f172a', transition: 'all 0.3s', 
            display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
            fontSize: '16px', background: '#fff'
          }} onMouseEnter={e => { 
            e.currentTarget.style.borderColor = '#4361ee'; 
            e.currentTarget.style.color = '#4361ee';
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 10px 20px rgba(67, 97, 238, 0.1)';
          }} onMouseLeave={e => {
            e.currentTarget.style.borderColor = '#e2e8f0'; 
            e.currentTarget.style.color = '#0f172a';
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            Explore All AI Intelligence <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
