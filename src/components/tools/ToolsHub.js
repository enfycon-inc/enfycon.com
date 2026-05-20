"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight,
  Sparkles
} from "lucide-react";

const tools = [
  {
    id: "resume-analyzer",
    name: "AI Resume Analyzer",
    description: "Upload your resume for an instant ATS score, keyword analysis, and professional improvement suggestions.",
    path: "/tools/resume-analyzer",
    image: "/images/tools/resume-analyzer.png",
    color: "#4361ee",
    badge: "Most Popular"
  },
  {
    id: "fit-score",
    name: "Candidate Fit Score",
    description: "Compare your resume against any job description to see your fit percentage and identify missing requirements.",
    path: "/tools/candidate-fit-score",
    image: "/images/tools/fit-score.png",
    color: "#7209b7",
    badge: "B2B Choice"
  },
  {
    id: "interview-simulator",
    name: "AI Interview Simulator",
    description: "Practice your interview skills with an AI coach. Get feedback on your confidence, tone, and technical accuracy.",
    path: "/tools/interview-simulator",
    image: "/images/tools/interview-pro.png",
    color: "#f72585",
    badge: "Recommended"
  },
  {
    id: "jd-match",
    name: "Resume vs JD Match Tool",
    description: "Compare your resume against any job description and get a detailed ATS match score, keyword gaps, and actionable recommendations.",
    path: "/tools/resume-vs-jd-match",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#d946ef",
    badge: "High Accuracy"
  },
  {
    id: "bench-resource-tracker",
    name: "Bench Resource Tracker",
    description: "Manage and optimize your bench resources with a centralized tracking system. Monitor availability, skills, and redeployment opportunities.",
    path: "/tools/bench-resource-tracker",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#4361ee",
    badge: "For Staffing"
  },
  {
    id: "interview-generator",
    name: "AI Interview Question Generator",
    description: "Generate high-quality interview questions instantly using AI based on job roles and required skills.",
    path: "/tools/interview-questions-generator",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#f72585",
    badge: "Recruiter Tool"
  },
  {
    id: "skill-gap",
    name: "Candidate Skill Gap Analyzer",
    description: "Identify missing skills and create a clear roadmap for career growth. Analyzes candidate profiles against job requirements.",
    path: "/tools/skill-gap-analyzer",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#4cc9f0",
    badge: "Career Growth"
  },
  {
    id: "hiring-risk",
    name: "AI Hiring Risk Analyzer",
    description: "Make smarter hiring decisions with AI-powered risk analysis evaluating job-hopping patterns and employment gaps.",
    path: "/tools/hiring-risk-analyzer",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#e63946",
    badge: "Risk Management"
  },
  {
    id: "availability-predictor",
    name: "Candidate Availability Predictor",
    description: "Predict whether a candidate is likely to join your organization based on engagement and behavioral signals.",
    path: "/tools/candidate-availability-predictor",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#f4a261",
    badge: "Predictive"
  },
  {
    id: "offer-predictor",
    name: "Offer Acceptance Predictor",
    description: "Increase your offer acceptance rate with predictive insights based on salary, intent, and market benchmarking.",
    path: "/tools/offer-acceptance-predictor",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#10b981",
    badge: "Data Driven"
  },
  {
    id: "passive-candidate",
    name: "Passive Candidate Finder",
    description: "Discover where to find top passive candidates. Get platform recommendations and sourcing strategies.",
    path: "/tools/passive-candidate-finder",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    color: "#7209b7",
    badge: "Sourcing"
  }
];

export default function ToolsHub() {
  return (
    <div className="tools-hub-container" style={{ padding: '60px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ 
            display: 'inline-flex', alignItems: 'center', gap: 8, 
            background: 'rgba(67, 97, 238, 0.1)', color: '#4361ee', 
            padding: '8px 16px', borderRadius: 99, fontSize: 13, 
            fontWeight: 800, textTransform: 'uppercase'
          }}>
            <Sparkles size={16} /> enfycon AI Talent Suite
          </div>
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
                  width: '100%', height: 180, borderRadius: 16, 
                  background: `${tool.color}05`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 24, overflow: 'hidden'
                }}>
                  <Image 
                    src={tool.image} 
                    alt={tool.name} 
                    width={200} 
                    height={150} 
                    style={{ objectFit: 'contain', width: 'auto', height: '100%' }}
                  />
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
