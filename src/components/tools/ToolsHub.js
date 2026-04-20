"use client";

import React from "react";
import Link from "next/link";
import { 
  FileSearch, 
  Users, 
  MessageSquare, 
  LineChart, 
  ArrowRight,
  Sparkles
} from "lucide-react";

const tools = [
  {
    id: "resume-analyzer",
    name: "AI Resume Analyzer",
    description: "Upload your resume for an instant ATS score, keyword analysis, and professional improvement suggestions.",
    path: "/tools/resume-analyzer",
    icon: <FileSearch size={32} />,
    color: "#4361ee",
    badge: "Most Popular"
  },
  {
    id: "fit-score",
    name: "Candidate Fit Score",
    description: "Compare your resume against any job description to see your fit percentage and identify missing requirements.",
    path: "/tools/fit-score",
    icon: <Users size={32} />,
    color: "#7209b7",
    badge: "B2B Choice"
  },
  {
    id: "interview-simulator",
    name: "AI Interview Simulator",
    description: "Practice your interview skills with an AI coach. Get feedback on your confidence, tone, and technical accuracy.",
    path: "/tools/interview-simulator",
    icon: <MessageSquare size={32} />,
    color: "#f72585",
    badge: "Recommended"
  },
  {
    id: "skill-gap",
    name: "Skill Gap Analyzer",
    description: "Define your career goal and let AI create a personalized learning roadmap to bridge your skill gaps.",
    path: "/tools/skill-gap",
    icon: <LineChart size={32} />,
    color: "#4cc9f0",
    badge: "Career Growth"
  }
];

export default function ToolsHub() {
  return (
    <div className="tools-hub-container" style={{ padding: '60px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ 
            display: 'inline-flex', alignItems: 'center', gap: 8, 
            background: 'rgba(67, 97, 238, 0.1)', color: '#4361ee', 
            padding: '8px 16px', borderRadius: 99, fontSize: 13, 
            fontWeight: 800, textTransform: 'uppercase', marginBottom: 20 
          }}>
            <Sparkles size={16} /> Enfycon AI Talent Suite
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: '#0f172a', marginBottom: 20 }}>
            Precision AI Tools for your <span style={{ color: '#4361ee' }}>Career</span>
          </h1>
          <p style={{ fontSize: 18, color: '#64748b', maxWidth: 700, margin: '0 auto', lineHeight: 1.6 }}>
            Empowering candidates and businesses with cutting-edge AI technology to solve hiring challenges instantly.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: 30 
        }}>
          {tools.map((tool) => (
            <Link key={tool.id} href={tool.path} style={{ textDecoration: 'none' }}>
              <div 
                className="tool-card" 
                style={{
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 24,
                  padding: 36,
                  height: '100%',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = tool.color;
                  e.currentTarget.style.boxShadow = `0 20px 25px -5px ${tool.color}15`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.05)';
                }}
              >
                {tool.badge && (
                  <div style={{
                    position: 'absolute', top: 0, right: 0,
                    background: tool.color, color: '#fff',
                    padding: '6px 16px', borderBottomLeftRadius: 16,
                    fontSize: 10, fontWeight: 900, textTransform: 'uppercase'
                  }}>
                    {tool.badge}
                  </div>
                )}
                
                <div style={{ 
                  width: 64, height: 64, borderRadius: 16, 
                  background: `${tool.color}15`, color: tool.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 24
                }}>
                  {tool.icon}
                </div>

                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>
                  {tool.name}
                </h3>
                
                <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.6, marginBottom: 24, flex: 1 }}>
                  {tool.description}
                </p>

                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: 8, 
                  color: tool.color, fontWeight: 700, fontSize: 14 
                }}>
                  Explore Tool <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
