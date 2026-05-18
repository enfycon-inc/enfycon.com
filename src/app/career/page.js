"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { OPEN_POSITIONS } from "@/data/careerData";
import Image from "next/image";
import { ScrollSmoother } from "@/libs/gsap.config";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { CAREER_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";
import { FileSearch, Target, Users, Zap, Briefcase, Calculator } from "lucide-react";

// ── colour tokens (matches the dark‑navy site palette) ──────────────────────
const C = {
    navy: '#06091a',      // deepest background
    navyMid: '#0d1230',      // card / section background
    navyLt: '#141b3d',      // lighter navy panel
    blue: '#3b82f6',      // primary accent (matches site CTA blue)
    indigo: '#6366f1',      // secondary accent
    cyan: '#00b4d8',      // highlight / badge
    white: '#ffffff',
    textMuted: 'rgba(180,200,255,0.65)',
    border: 'rgba(99,120,255,0.18)',
    borderHover: 'rgba(99,120,255,0.45)',
};

export default function CareerPage() {
    const router = useRouter();

    const scrollToId = (id) => {
        const el = document.getElementById(id);
        const smoother = ScrollSmoother.get();
        if (smoother && el) smoother.scrollTo(el, true, "top 80px");
        else if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
            <SchemaMarkup schema={getUnifiedSchema(CAREER_PAGE_SCHEMA)} />
            <style jsx>{`
                .hero-grid { grid-template-columns: 1fr 1fr !important; }
                .job-card { flex-direction: row !important; }
                .job-card-img { width: 200px !important; min-height: 140px !important; }
                .job-card-btn-container { padding: 20px 20px 20px 0 !important; }
                .hero-text-content { align-items: flex-start; }
                .job-card-desktop { height: 200px; }

                @media (max-width: 991px) {
                    .hero-grid {
                        grid-template-columns: 1fr !important;
                        text-align: center;
                    }
                    .hero-text-content {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }
                }
                @media (max-width: 768px) {
                    .hero-section {
                        min-height: 60vh !important;
                        padding: 80px 20px 60px !important;
                    }
                    .job-card {
                        flex-direction: column !important;
                        height: auto !important;
                    }
                    .job-card-img {
                        width: 100% !important;
                        height: 180px !important;
                    }
                    .job-card-btn-container {
                        padding: 0 24px 24px 24px !important;
                        justify-content: flex-start !important;
                    }
                }
            `}</style>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />

                        {/* ── HERO ── */}
                        <section style={{
                            background: `linear-gradient(135deg, ${C.navy} 0%, #0d1535 55%, #0f1a45 100%)`,
                            minHeight: '100vh',
                            display: 'flex',
                            alignItems: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                            padding: '100px 48px 80px'
                        }} className="hero-section">
                            {/* Dot grid overlay */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: 'radial-gradient(circle, rgba(99,120,255,0.08) 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }} />
                            {/* Glow blobs */}
                            <div style={{
                                position: 'absolute', width: 600, height: 600,
                                background: 'rgba(59,130,246,0.12)', borderRadius: '50%',
                                filter: 'blur(120px)', top: '-160px', right: '-60px', pointerEvents: 'none'
                            }} />
                            <div style={{
                                position: 'absolute', width: 400, height: 400,
                                background: 'rgba(99,102,241,0.1)', borderRadius: '50%',
                                filter: 'blur(100px)', bottom: '0', left: '5%', pointerEvents: 'none'
                            }} />

                            <div className="hero-grid" style={{
                                position: 'relative', zIndex: 1,
                                maxWidth: 1200, margin: '0 auto', width: '100%',
                                display: 'grid',
                                gap: 60, alignItems: 'center'
                            }}>
                                {/* LEFT — Text */}
                                <div className="hero-text-content">
                                    {/* Badge */}
                                    <div style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        background: 'rgba(0,180,216,0.12)',
                                        border: `1px solid rgba(0,180,216,0.3)`,
                                        color: C.cyan, fontWeight: 700, fontSize: 12,
                                        letterSpacing: '0.13em', textTransform: 'uppercase',
                                        padding: '7px 18px', borderRadius: 999, marginBottom: 24
                                    }}>
                                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block', boxShadow: '0 0 8px #4ade80' }}></span>
                                        Now Accepting Applications
                                    </div>

                                    {/* Heading */}
                                    <h1 style={{
                                        fontSize: 'clamp(3rem, 7vw, 6rem)',
                                        fontWeight: 900, color: C.white,
                                        lineHeight: 1.0, letterSpacing: '-0.03em',
                                        margin: '0 0 16px'
                                    }}>
                                        WE'RE<br />
                                        <span style={{
                                            WebkitTextStroke: `2px rgba(99,120,255,0.7)`,
                                            WebkitTextFillColor: 'transparent',
                                            color: 'transparent'
                                        }}>HIRING</span>
                                    </h1>

                                    <p style={{
                                        fontSize: 18, fontWeight: 600,
                                        color: 'rgba(255,255,255,0.85)',
                                        marginBottom: 12, letterSpacing: '-0.01em'
                                    }}>
                                        Build the Future with enfycon
                                    </p>
                                    <p style={{ fontSize: 15, color: C.textMuted, marginBottom: 36, lineHeight: 1.75, maxWidth: 440 }}>
                                        Join our growing team at enfycon. We are looking for passionate professionals across US IT staffing, recruitment, business development, AI, engineering, and design to power our next phase of growth.
                                    </p>

                                    {/* Stats row */}
                                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 36 }}>
                                        {[
                                            { num: `${OPEN_POSITIONS.length}`, label: 'Open Roles' },
                                            { num: 'US', label: 'Clients & Market' }
                                        ].map(stat => (
                                            <div key={stat.label} style={{
                                                background: 'rgba(59,130,246,0.08)',
                                                border: `1px solid ${C.border}`,
                                                borderRadius: 14, padding: '14px 20px', textAlign: 'center'
                                            }}>
                                                <div style={{ fontSize: 22, fontWeight: 800, color: C.white, lineHeight: 1 }}>{stat.num}</div>
                                                <div style={{ fontSize: 12, color: C.textMuted, marginTop: 4, fontWeight: 500 }}>{stat.label}</div>
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => scrollToId('open-positions')}
                                        style={{
                                            background: `linear-gradient(135deg, #0a112f, #162768)`,
                                            color: C.white,
                                            fontWeight: 700, fontSize: 15,
                                            padding: '14px 36px', borderRadius: 999,
                                            border: 'none', cursor: 'pointer',
                                            boxShadow: '0 8px 28px rgba(10, 17, 47, 0.35)',
                                            transition: 'transform 0.2s, box-shadow 0.2s'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(10, 17, 47, 0.5)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(10, 17, 47, 0.35)'; }}
                                    >
                                        View Open Positions ↓
                                    </button>
                                </div>

                                {/* RIGHT — Image */}
                                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                                    <div
                                        style={{
                                            width: '100%', maxWidth: 420,
                                            borderRadius: 28, overflow: 'hidden',
                                            boxShadow: `0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px ${C.border}`,
                                            transition: 'transform 0.4s ease',
                                            cursor: 'default'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.025) rotate(-1deg)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; }}
                                    >
                                        <Image
                                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                            alt="Enfycon Team"
                                            width={800}
                                            height={560}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                        />
                                    </div>

                                    {/* Floating card — top left */}
                                    <div style={{
                                        position: 'absolute', top: -20, left: -24,
                                        background: C.navyMid,
                                        border: `1px solid ${C.border}`,
                                        borderRadius: 16,
                                        padding: '12px 18px',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                                        display: 'flex', alignItems: 'center', gap: 10
                                    }}>
                                        <div style={{ fontSize: 24 }}>🚀</div>
                                        <div>
                                            <div style={{ fontSize: 12, fontWeight: 700, color: C.white }}>Fast Growing</div>
                                            <div style={{ fontSize: 11, color: C.textMuted }}>US Staffing · Engineering · AI & Data</div>
                                        </div>
                                    </div>

                                    {/* Floating card — bottom right */}
                                </div>

                            </div>
                        </section>

                        {/* ── APPLICATION PROCESS FLOW ── */}
                        <section style={{ padding: '72px 24px', background: '#fff', borderBottom: '1px solid #e5e7eb' }}>
                            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                                    <span style={{ color: '#4f46e5', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block', marginBottom: 10 }}>Application Journey</span>
                                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em', marginBottom: 10 }}>
                                        What Happens After You Apply?
                                    </h2>
                                    <p style={{ fontSize: 16, color: '#6b7280', maxWidth: 500, margin: '0 auto' }}>
                                        Here's how your application moves through our hiring pipeline — from submission to offer.
                                    </p>
                                </div>

                                {/* Flow steps */}
                                <div style={{ display: 'flex', alignItems: 'stretch', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
                                    {[
                                        {
                                            step: '01',
                                            icon: '📝',
                                            title: 'Application Submitted',
                                            desc: 'You fill the form and hit submit. Your resume and details land directly in our HR inbox.',
                                            color: '#6366f1',
                                            bg: 'rgba(99,102,241,0.12)'
                                        },
                                        {
                                            step: '02',
                                            icon: '🔍',
                                            title: 'Resume Screening',
                                            desc: 'Our HR team reviews your application within 2–3 business days and shortlists candidates.',
                                            color: '#00b4d8',
                                            bg: 'rgba(0,180,216,0.1)'
                                        },
                                        {
                                            step: '03',
                                            icon: '📞',
                                            title: 'HR Phone Round',
                                            desc: 'A quick 15–20 min call to understand your background, experience, and expectations.',
                                            color: '#818cf8',
                                            bg: 'rgba(129,140,248,0.1)'
                                        },
                                        {
                                            step: '04',
                                            icon: '💬',
                                            title: 'Final Interview',
                                            desc: 'Video or in-person interview with the hiring manager to assess role-specific skills.',
                                            color: '#22d3ee',
                                            bg: 'rgba(34,211,238,0.08)'
                                        },
                                        {
                                            step: '05',
                                            icon: '🎉',
                                            title: 'Offer & Onboarding',
                                            desc: 'Congratulations! You receive a formal offer letter and begin your onboarding journey.',
                                            color: '#4ade80',
                                            bg: 'rgba(74,222,128,0.08)'
                                        }
                                    ].map((s, idx, arr) => (
                                        <div key={s.step} style={{ display: 'flex', alignItems: 'stretch', flex: 1, minWidth: 180 }}>
                                            {/* Step card */}
                                            <div
                                                style={{
                                                    flex: 1,
                                                    height: '100%',
                                                    background: '#fff',
                                                    border: `2px solid ${s.color}22`,
                                                    borderRadius: 20,
                                                    padding: '24px 18px',
                                                    textAlign: 'center',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center',
                                                    transition: 'transform 0.25s, box-shadow 0.25s',
                                                    cursor: 'default'
                                                }}
                                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 16px 40px ${s.color}22`; }}
                                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                                            >
                                                <div style={{ fontSize: 11, fontWeight: 800, color: s.color, letterSpacing: '0.1em', marginBottom: 10 }}>STEP {s.step}</div>
                                                <div style={{
                                                    width: 56, height: 56, borderRadius: '50%',
                                                    background: s.bg, display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    fontSize: 26, margin: '0 auto 14px'
                                                }}>{s.icon}</div>
                                                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 8, lineHeight: 1.3 }}>{s.title}</h3>
                                                <p style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.65, margin: 0 }}>{s.desc}</p>
                                            </div>

                                            {/* Arrow connector */}
                                            {idx < arr.length - 1 && (
                                                <div style={{
                                                    display: 'flex', alignItems: 'center',
                                                    padding: '0 4px', paddingTop: 40, flexShrink: 0
                                                }}>
                                                    <div style={{
                                                        width: 32, height: 2,
                                                        background: `linear-gradient(90deg, ${s.color}, ${arr[idx + 1].color})`,
                                                        borderRadius: 2, position: 'relative'
                                                    }}>
                                                        <div style={{
                                                            position: 'absolute', right: -1, top: '50%',
                                                            transform: 'translateY(-50%)',
                                                            width: 0, height: 0,
                                                            borderTop: '5px solid transparent',
                                                            borderBottom: '5px solid transparent',
                                                            borderLeft: `7px solid ${arr[idx + 1].color}`
                                                        }} />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom note */}
                                <div style={{
                                    marginTop: 36, textAlign: 'center',
                                    background: '#f8fafc', borderRadius: 14,
                                    padding: '16px 24px', border: '1px solid #e5e7eb',
                                    display: 'inline-block', width: '100%', boxSizing: 'border-box'
                                }}>
                                    <span style={{ fontSize: 14, color: '#6b7280' }}>
                                        ⏱️ <strong style={{ color: '#111827' }}>Average timeline:</strong> Application to offer typically takes <strong style={{ color: '#4f46e5' }}>5–10 business days</strong>. All communication happens via email.
                                    </span>
                                </div>
                            </div>
                        </section>


                        {/* ── DIGITAL RECRUITING TOOLS ── */}
                        <section style={{ padding: '72px 24px', background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)', borderBottom: '1px solid #e5e7eb' }}>
                            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                                    <span style={{ color: '#2563eb', fontWeight: 800, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block', marginBottom: 10, background: '#dbeafe', padding: '6px 14px', borderRadius: 999 }}>✨ Digital Recruiting Tools</span>
                                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', marginBottom: 10 }}>
                                        Analyze Your Potential With AI
                                    </h2>
                                    <p style={{ fontSize: 16, color: '#475569', maxWidth: 640, margin: '0 auto' }}>
                                        Empower your career journey. Use our proprietary AI suite to optimize your resume, assess your fit, prepare for interviews, and accelerate your growth.
                                    </p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
                                    {[
                                        {
                                            title: 'resume analyzer',
                                            desc: 'Check your ATS compatibility, missing keywords, and get instant feedback.',
                                            icon: <FileSearch size={24} strokeWidth={2.5} color="#2563eb" />,
                                            color: '#2563eb',
                                            bg: 'rgba(37,99,235,0.12)',
                                            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/resume-analyzer'
                                        },
                                        {
                                            title: 'Candidate Fit Score',
                                            desc: 'Compare your resume directly against any job description for an AI fit match.',
                                            icon: <Target size={24} strokeWidth={2.5} color="#8b5cf6" />,
                                            color: '#8b5cf6',
                                            bg: 'rgba(139,92,246,0.12)',
                                            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/fit-score'
                                        },
                                        {
                                            title: 'interview simulator',
                                            desc: 'Practice with our AI Recruiter. Get instant feedback on your answers.',
                                            icon: <Users size={24} strokeWidth={2.5} color="#0ea5e9" />,
                                            color: '#0ea5e9',
                                            bg: 'rgba(14,165,233,0.12)',
                                            image: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/interview-simulator'
                                        },
                                        {
                                            title: 'Skill Gap Analyzer',
                                            desc: 'Identify missing skills for your dream role and get an AI learning roadmap.',
                                            icon: <Zap size={24} strokeWidth={2.5} color="#10b981" />,
                                            color: '#10b981',
                                            bg: 'rgba(16,185,129,0.12)',
                                            image: 'https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/skill-gap'
                                        },
                                        {
                                            title: 'Resume vs JD Match',
                                            desc: 'Compare your resume against any job description instantly using our AI.',
                                            icon: <Briefcase size={24} strokeWidth={2.5} color="#d946ef" />,
                                            color: '#d946ef',
                                            bg: 'rgba(217,70,239,0.12)',
                                            image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/jd-match'
                                        },
                                        {
                                            title: 'Offer Predictor',
                                            desc: 'Calculate the probability of a candidate accepting your job offer based on data.',
                                            icon: <Calculator size={24} strokeWidth={2.5} color="#10b981" />,
                                            color: '#10b981',
                                            bg: 'rgba(16,185,129,0.12)',
                                            image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                            link: '/tools/offer-predictor'
                                        }
                                    ].map((tool) => (
                                        <div
                                            key={tool.title}
                                            onClick={() => router.push(tool.link)}
                                            style={{
                                                background: '#fff',
                                                border: `2px solid ${tool.color}33`,
                                                borderRadius: 20,
                                                textAlign: 'center',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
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
                                                    width: 56, height: 56, borderRadius: '50%',
                                                    background: tool.bg, display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    margin: '-28px auto 16px', position: 'relative', zIndex: 2,
                                                    border: '4px solid #fff',
                                                    boxShadow: `0 8px 16px ${tool.color}22`
                                                }}>{tool.icon}</div>
                                                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#111827', marginBottom: 10, lineHeight: 1.3 }}>{tool.title}</h3>
                                                <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>{tool.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* ── OPEN POSITIONS LIST ── */}
                        <section id="open-positions" style={{ padding: '72px 24px 100px', background: '#f8fafc' }}>
                            <div style={{ maxWidth: 900, margin: '0 auto' }}>
                                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                                    <span style={{ color: '#4f46e5', fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', display: 'inline-block', marginBottom: 10 }}>Open Positions</span>
                                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 800, color: '#111827', letterSpacing: '-0.02em', marginBottom: 10 }}>
                                        Find Your Next Role
                                    </h2>
                                    <p style={{ fontSize: 16, color: '#6b7280', maxWidth: 480, margin: '0 auto' }}>
                                        We're hiring across US IT Recruitment, Business Development, and Staffing Sales — as well as Engineering, Design, and AI. Click a role to view full details and apply.
                                    </p>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    {OPEN_POSITIONS.map((job) => (
                                        <div
                                            key={job.id}
                                            className="job-card"
                                            style={{
                                                background: '#fff', borderRadius: 16,
                                                border: '1px solid #e5e7eb',
                                                overflow: 'hidden', display: 'flex',
                                                alignItems: 'stretch', /* Restored to stretch so image covers full side */
                                                minHeight: 200,
                                                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                                                transition: 'all 0.22s',
                                                cursor: 'pointer'
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(79,70,229,0.11)'; e.currentTarget.style.borderColor = '#a5b4fc'; }}
                                            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#e5e7eb'; }}
                                            onClick={() => router.push(`/career/${job.id}`)}
                                        >
                                            {/* Image */}
                                            <div className="job-card-img" style={{ width: 240, minHeight: 200, height: 'auto', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                                                <Image
                                                    src={job.image}
                                                    alt={job.title}
                                                    width={500}
                                                    height={360}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                                                />
                                            </div>

                                            {/* Content */}
                                            <div style={{ flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                                                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111827', margin: 0 }}>{job.title}</h3>
                                                    <span style={{ background: '#ede9fe', color: '#5b21b6', fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 999 }}>{job.type}</span>
                                                    <span style={{ background: '#f0fdf4', color: '#15803d', fontSize: 12, fontWeight: 700, padding: '2px 10px', borderRadius: 999 }}>🌍 {job.location}</span>
                                                </div>
                                                <p style={{
                                                    fontSize: 13, color: '#6b7280', marginBottom: 8, lineHeight: 1.55,
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}>{job.desc}</p>
                                                {/* Qualification + Experience row */}
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 8, alignItems: 'center' }}>
                                                    {job.experience && (
                                                        <span style={{ display: 'flex', alignItems: 'flex-start', gap: 4, fontSize: 12, color: '#374151', fontWeight: 600 }}>
                                                            <span style={{ flexShrink: 0, marginTop: 1 }}>⏱</span>
                                                            <span style={{ lineHeight: 1.4 }}>{job.experience}</span>
                                                        </span>
                                                    )}
                                                    {job.qualification && (
                                                        <span style={{ display: 'flex', alignItems: 'flex-start', gap: 4, fontSize: 12, color: '#374151', fontWeight: 600 }}>
                                                            <span style={{ flexShrink: 0, marginTop: 1 }}>🎓</span>
                                                            <span style={{ lineHeight: 1.4 }}>{job.qualification}</span>
                                                        </span>
                                                    )}
                                                </div>
                                                {/* Skill tags */}
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                                                    {job.skills.slice(0, 3).map(s => (
                                                        <span key={s} style={{
                                                            background: 'linear-gradient(135deg, #eff6ff, #eef2ff)',
                                                            color: '#3730a3',
                                                            fontSize: 11, fontWeight: 700,
                                                            padding: '4px 12px', borderRadius: 999,
                                                            border: '1px solid #c7d2fe',
                                                            whiteSpace: 'nowrap', flexShrink: 0,
                                                            letterSpacing: '0.01em'
                                                        }}>{s}</span>
                                                    ))}
                                                    {job.skills.length > 3 && (
                                                        <span style={{
                                                            background: 'linear-gradient(135deg, #fdf4ff, #ede9fe)',
                                                            color: '#7c3aed',
                                                            fontSize: 11, fontWeight: 700,
                                                            padding: '4px 12px', borderRadius: 999,
                                                            border: '1px solid #ddd6fe',
                                                            whiteSpace: 'nowrap', flexShrink: 0
                                                        }}>+{job.skills.length - 3} more</span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Apply button */}
                                            <div className="job-card-btn-container" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); router.push(`/career/${job.id}`); }}
                                                    style={{
                                                        background: `linear-gradient(135deg, #0a112f, #162768)`,
                                                        color: C.white, fontWeight: 700, fontSize: 13,
                                                        padding: '10px 20px', borderRadius: 10,
                                                        border: 'none', cursor: 'pointer',
                                                        whiteSpace: 'nowrap',
                                                        boxShadow: '0 4px 16px rgba(10, 17, 47, 0.35)'
                                                    }}
                                                >
                                                    Apply Now →
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
