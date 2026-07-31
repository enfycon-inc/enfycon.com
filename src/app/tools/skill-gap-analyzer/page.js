import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import SkillGap from "@/components/tools/SkillGap";
import SkillGapDetails from "@/components/sections/tools/SkillGapDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "AI Skill Gap Analyzer & Career Roadmap | enfycon Tools",
  description: "Identify missing skills for your dream role and get a personalized learning roadmap. Accelerate your career with Enfycon's AI coaching.",
  canonicalUrl: "https://www.enfycon.com/tools/skill-gap-analyzer",
});

export default function SkillGapPage() {
    const faqData = [
        {
            id: 1,
            title: "What is a Skill Gap Analyzer?",
            desc: "It’s an AI-powered tool that compares your current skills with those required for a target role and identifies exactly what you need to learn to bridge the gap."
        },
        {
            id: 2,
            title: "Can I switch careers using this?",
            desc: "Yes. It’s specifically designed to help professionals transition into new roles with clarity, structure, and a prioritized learning roadmap."
        },
        {
            id: 3,
            title: "How accurate is the roadmap?",
            desc: "It’s based on real-world job data, industry standards, and role-specific requirements across global markets, ensuring the skills suggested are highly relevant."
        },
        {
            id: 4,
            title: "Do I need prior experience in the target role?",
            desc: "No. The roadmap adapts based on your current starting point and guides you step-by-step through the foundational and advanced skills needed."
        }
    ];

    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="Skill Gap Analyzer"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        
                        <SkillGapDetails />

                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top right, rgba(76, 201, 240, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title wow fadeInUp" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>Career Roadmap
                                            </span>
                                            <h2 className="sec-title" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>
                                                Define Your <span>Career Path</span>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Enter your current and target roles to generate a tailored learning strategy and bridge your skill gaps instantly.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <SkillGap />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Transition faster</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Build job-ready skills</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Global hiring standards</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our Skill Gap Analyzer and career roadmaps."
                            type={3}
                        />

                        <Contact2 />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
}
