"use client";
import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { OPEN_POSITIONS } from "@/data/careerData";
import Image from "next/image";

const QUALIFICATIONS = [
    "High School Diploma",
    "Diploma / Polytechnic",
    "B.Tech / B.E.",
    "B.Sc / BCA",
    "MCA",
    "M.Tech / M.E.",
    "MBA / PGDM",
    "PhD",
    "Other"
];

export default function JobDetailPage() {
    const params = useParams();
    const router = useRouter();
    const job = OPEN_POSITIONS.find(j => j.id === params.id);

    const [formStatus, setFormStatus] = useState('');

    if (!job) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, system-ui, sans-serif' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                    <h2 style={{ fontSize: 24, fontWeight: 700, color: '#111827', marginBottom: 10 }}>Position Not Found</h2>
                    <p style={{ color: '#6b7280', marginBottom: 24 }}>This job listing may no longer be available.</p>
                    <button onClick={() => router.push('/career')} style={{
                        background: 'linear-gradient(135deg, #0a112f, #162768)',
                        color: '#fff', fontWeight: 700, padding: '12px 28px',
                        borderRadius: 12, border: 'none', cursor: 'pointer', fontSize: 15
                    }}>← Back to Careers</button>
                </div>
            </div>
        );
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        const form = e.target;
        const formData = new FormData(form);
        const phone = formData.get('phone');
        if (phone && !phone.startsWith('+91')) {
            formData.set('phone', '+91 ' + phone);
        }

        try {
            const response = await fetch('/api/apply', {
                method: 'POST',
                body: formData,
            });
            const result = await response.json();
            if (response.ok && result.success) {
                setFormStatus('success');
                form.reset();
            } else {
                console.error('Apply API error:', result.error);
                setFormStatus('error');
            }
        } catch (err) {
            console.error('Apply fetch error:', err);
            setFormStatus('error');
        }
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
            <style>{`
                .job-form-input::placeholder {
                    color: #9ca3af;
                    font-weight: 400;
                    opacity: 1;
                }
            `}</style>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />

                        {/* ── TOP BANNER ── */}
                        <section style={{
                            background: 'linear-gradient(135deg, #06091a 0%, #0d1535 55%, #0f1a45 100%)',
                            padding: '56px 24px 48px',
                            position: 'relative', overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: 'radial-gradient(circle, rgba(99,120,255,0.08) 1px, transparent 1px)',
                                backgroundSize: '30px 30px'
                            }} />
                            <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                                <button
                                    onClick={() => router.push('/career')}
                                    style={{
                                        background: 'rgba(255,255,255,0.15)', color: '#fff',
                                        border: 'none', cursor: 'pointer', fontWeight: 600,
                                        fontSize: 13, padding: '7px 16px', borderRadius: 999,
                                        marginBottom: 20, display: 'inline-flex', alignItems: 'center', gap: 6
                                    }}
                                >
                                    ← Back to All Jobs
                                </button>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
                                    <div style={{ width: 72, height: 72, borderRadius: 16, overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.25)' }}>
                                        <Image src={job.image} alt={job.title} width={72} height={72} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </div>
                                    <div>
                                        <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 800, color: '#fff', margin: '0 0 10px', letterSpacing: '-0.02em' }}>{job.title}</h1>
                                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 999 }}>{job.type}</span>
                                            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 999 }}>🌍 {job.location}</span>
                                            {job.shift && <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 999 }}>🕐 {job.shift}</span>}
                                            {job.experience && <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 999 }}>💼 {job.experience}</span>}
                                            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '4px 14px', borderRadius: 999 }}>🎓 {Array.isArray(job.qualification) ? job.qualification[0] : job.qualification}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* ── TWO COLUMN SECTION ── */}
                        <section style={{ padding: '56px 24px 80px', background: '#f8fafc' }}>
                            <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 36, alignItems: 'start' }}>

                                {/* LEFT — Job Details */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                                    {/* Responsibilities */}
                                    <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                                            <div style={{ width: 38, height: 38, borderRadius: 10, background: '#ede9fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📋</div>
                                            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>Responsibilities</h3>
                                        </div>
                                        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                                            {job.responsibilities.map((item, idx) => (
                                                <li key={idx} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                                                    <span style={{ color: '#4f46e5', fontWeight: 700, flexShrink: 0 }}>→</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Candidate Profile */}
                                    <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                                            <div style={{ width: 38, height: 38, borderRadius: 10, background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👤</div>
                                            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>Candidate Profile</h3>
                                        </div>
                                        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                                            {job.candidateProfile.map((item, idx) => (
                                                <li key={idx} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                                                    <span style={{ color: '#16a34a', fontWeight: 700, flexShrink: 0 }}>✓</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Bonus Points */}
                                    {job.bonusPoints && (
                                        <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                                                <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fef3f2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🌟</div>
                                                <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>Bonus Points</h3>
                                            </div>
                                            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                                                {job.bonusPoints.map((item, idx) => (
                                                    <li key={idx} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                                                        <span style={{ color: '#ef4444', fontWeight: 700, flexShrink: 0 }}>★</span>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Educational Qualifications */}
                                    <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                                            <div style={{ width: 38, height: 38, borderRadius: 10, background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🎓</div>
                                            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>Educational Qualifications</h3>
                                        </div>
                                        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                                            {Array.isArray(job.qualification) ? job.qualification.map((item, idx) => (
                                                <li key={idx} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                                                    <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>•</span>
                                                    {item}
                                                </li>
                                            )) : (
                                                <li style={{ display: 'flex', gap: 10, fontSize: 14, color: '#374151', lineHeight: 1.65 }}>
                                                    <span style={{ color: '#0ea5e9', fontWeight: 700, flexShrink: 0 }}>•</span>
                                                    {job.qualification}
                                                </li>
                                            )}
                                        </ul>
                                    </div>

                                    {/* Required Skills */}
                                    <div style={{ background: '#fff', borderRadius: 16, padding: '28px', border: '1px solid #e5e7eb', boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                                            <div style={{ width: 38, height: 38, borderRadius: 10, background: '#fefce8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛠️</div>
                                            <h3 style={{ fontSize: 17, fontWeight: 700, color: '#111827', margin: 0 }}>Required Skills</h3>
                                        </div>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                            {job.skills.map(skill => (
                                                <span key={skill} style={{
                                                    background: '#f5f3ff', color: '#4f46e5', fontSize: 13,
                                                    fontWeight: 600, padding: '7px 18px', borderRadius: 999,
                                                    border: '1.5px solid #c7d2fe'
                                                }}>{skill}</span>
                                            ))}
                                        </div>
                                    </div>

                                </div>

                                <div style={{
                                    background: '#fff', borderRadius: 20,
                                    border: '1px solid #e5e7eb',
                                    boxShadow: '0 8px 40px rgba(0,0,0,0.07)',
                                    padding: '36px'
                                }}>
                                    {formStatus !== 'success' && (
                                        <>
                                            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 4, marginTop: 0 }}>Apply for this Position</h3>
                                            <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 28 }}>Fill in your details below. We'll be in touch soon.</p>
                                        </>
                                    )}

                                    {formStatus === 'success' ? (
                                        <div style={{ textAlign: 'center', padding: '36px 0' }}>
                                            <div style={{ 
                                                width: 64, height: 64, borderRadius: '50%', 
                                                background: 'linear-gradient(135deg, #0a112f, #162768)', 
                                                color: '#fff',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28 
                                            }}>✓</div>
                                            <h3 style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 8 }}>Application Submitted!</h3>
                                            <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>
                                                Thank you! We'll review your <strong>{job.title}</strong> application soon.
                                            </p>
                                            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                                                <button onClick={() => setFormStatus('')} style={{ background: '#f3f4f6', color: '#374151', fontWeight: 600, padding: '10px 24px', borderRadius: 999, border: 'none', cursor: 'pointer', fontSize: 14 }}>Submit Another</button>
                                                <button onClick={() => router.push('/career')} style={{ background: 'linear-gradient(135deg, #0a112f, #162768)', color: '#fff', fontWeight: 700, padding: '10px 24px', borderRadius: 999, border: 'none', cursor: 'pointer', fontSize: 14 }}>View All Jobs</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleFormSubmit} method="POST" encType="multipart/form-data">
                                            <input type="hidden" name="position" value={job.title} />

                                            <div style={{ marginBottom: 16 }}>
                                                <label style={lbl}>Full Name <span style={{ color: '#ef4444' }}>*</span></label>
                                                <input type="text" name="name" required placeholder="Enter your full name" className="job-form-input" style={inp} />
                                            </div>

                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, marginBottom: 16 }}>
                                                <div>
                                                    <label style={lbl}>Email <span style={{ color: '#ef4444' }}>*</span></label>
                                                    <input type="email" name="email" required placeholder="Enter your email address" className="job-form-input" style={inp} />
                                                </div>
                                                <div>
                                                    <label style={lbl}>Phone <span style={{ color: '#ef4444' }}>*</span></label>
                                                    <div style={{ display: 'flex', alignItems: 'stretch', height: 44 }}>
                                                        <span style={{ 
                                                            padding: '0 12px', 
                                                            border: '1.5px solid #e5e7eb', 
                                                            borderRight: 'none', 
                                                            borderRadius: '10px 0 0 10px', 
                                                            background: '#f3f4f6', 
                                                            color: '#6b7280', 
                                                            fontSize: 14, 
                                                            fontWeight: 600,
                                                            boxSizing: 'border-box',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '6px',
                                                            whiteSpace: 'nowrap'
                                                        }}>
                                                             <Image unoptimized src="https://flagcdn.com/w20/in.png" alt="IN" width={20} height={14} style={{ borderRadius: 2, objectFit: 'cover' }} /> +91
                                                        </span>
                                                        <input 
                                                            type="tel" 
                                                            name="phone" 
                                                            required 
                                                            placeholder="10-digit mobile number" 
                                                            pattern="\d{10}"
                                                            maxLength="10" 
                                                            title="Please enter exactly 10 digits" 
                                                            onInput={(e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10); }}
                                                            className="job-form-input"
                                                            style={{...inp, height: '100%', padding: '0 13px', borderRadius: '0 10px 10px 0', border: '1.5px solid #e5e7eb', borderLeft: '1.5px solid #e5e7eb'}} 
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ marginBottom: 16 }}>
                                                <label style={lbl}>Highest Qualification <span style={{ color: '#ef4444' }}>*</span></label>
                                                <select name="qualification" required style={{ ...inp, cursor: 'pointer' }}>
                                                    <option value="">Select qualification</option>
                                                    {QUALIFICATIONS.map(q => <option key={q} value={q}>{q}</option>)}
                                                </select>
                                            </div>

                                            <div style={{ marginBottom: 16 }}>
                                                <label style={lbl}>📄 Upload Resume <span style={{ color: '#ef4444' }}>*</span> <span style={{ fontWeight: 400, color: '#9ca3af' }}>(PDF, DOC, DOCX)</span></label>
                                                <input type="file" name="attachment" required accept=".pdf,.doc,.docx"
                                                    style={{ ...inp, padding: '9px 12px', cursor: 'pointer', background: '#f5f3ff', borderStyle: 'dashed', borderColor: '#c7d2fe' }} />
                                            </div>

                                            <div style={{ marginBottom: 16 }}>
                                                <label style={lbl}>🖼️ Passport Size Photo <span style={{ fontWeight: 400, color: '#9ca3af' }}>(PNG, JPG)</span></label>
                                                <input type="file" name="photo" accept=".png,.jpg,.jpeg"
                                                    style={{ ...inp, padding: '9px 12px', cursor: 'pointer', background: '#f0fdf4', borderStyle: 'dashed', borderColor: '#bbf7d0' }} />
                                            </div>

                                            <div style={{ marginBottom: 24 }}>
                                                <label style={lbl}>Message / Cover Letter</label>
                                                <textarea name="message" rows={4} placeholder="Tell us about yourself or share your portfolio link…"
                                                    className="job-form-input"
                                                    style={{ ...inp, resize: 'vertical', lineHeight: 1.55 }} />
                                            </div>

                                            {formStatus === 'error' && (
                                                <div style={{ background: '#fef2f2', color: '#dc2626', padding: '12px 14px', borderRadius: 10, marginBottom: 16, fontSize: 13, fontWeight: 600 }}>
                                                    ⚠️ Submission failed. Please try again.
                                                </div>
                                            )}

                                            <button type="submit" disabled={formStatus === 'submitting'}
                                                style={{
                                                    width: '100%',
                                                    background: 'linear-gradient(135deg, #0a112f, #162768)',
                                                    color: '#fff', fontWeight: 700, fontSize: 15,
                                                    padding: '14px 24px', borderRadius: 12,
                                                    border: 'none', cursor: formStatus === 'submitting' ? 'not-allowed' : 'pointer',
                                                    boxShadow: '0 4px 20px rgba(10, 17, 47, 0.35)',
                                                    opacity: formStatus === 'submitting' ? 0.75 : 1
                                                }}>
                                                {formStatus === 'submitting' ? '⏳ Submitting…' : 'Submit Application'}
                                            </button>
                                        </form>
                                    )}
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

const lbl = { display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 };
const inp = {
    width: '100%', padding: '11px 13px', borderRadius: 10,
    border: '1.5px solid #e5e7eb', fontSize: 14, background: '#f9fafb',
    boxSizing: 'border-box', outline: 'none', color: '#111827', fontFamily: 'inherit'
};
