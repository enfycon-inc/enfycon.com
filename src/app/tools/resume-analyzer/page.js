import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import ResumeAnalyzer from "@/components/tools/ResumeAnalyzer";
import ResumeAnalyzerDetails from "@/components/sections/tools/ResumeAnalyzerDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { getUnifiedSchema } from "@/data/schema";

export const metadata = constructMetadata({
  title: "AI Resume Analyzer & ATS Score Optimizer | enfycon",
  description: "Analyze your resume with our AI-powered ATS resume analyzer. Detect keyword gaps, formatting issues, and recruiter readiness to accelerate your tech career.",
  canonicalUrl: "https://www.enfycon.com/tools/resume-analyzer",
});

const faqData = [
    {
        title: "What is a resume analyzer?",
        desc: "A resume analyzer is an AI-powered tool that evaluates your resume for ATS compatibility, content quality, and recruiter appeal. It helps identify gaps in keywords and structural issues that might prevent your resume from reaching human recruiters.",
        initActive: true,
    },
    {
        title: "How can I improve my resume score?",
        desc: "Focus on adding relevant keywords from the job description, highlighting measurable achievements with numbers and metrics, and improving the overall structure and clarity of your sections.",
        initActive: false,
    },
    {
        title: "What is a good ATS score?",
        desc: "A strong resume typically scores 80% or higher. This indicates high compatibility with most Applicant Tracking Systems and readiness for human recruiter review.",
        initActive: false,
    },
    {
        title: "Can ATS read PDFs?",
        desc: "Yes, modern ATS systems can read PDFs, but only if they are properly formatted. Avoid using images of text, complex tables, or non-standard fonts that might break the parsing process. Our tool tests exactly how well your PDF is parsed.",
        initActive: false,
    }
];

const resumeAnalyzerSchema = [
  {
    "@type": "SoftwareApplication",
    "@id": "https://www.enfycon.com/tools/resume-analyzer#application",
    name: "enfycon AI Resume Analyzer",
    operatingSystem: "All",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: "AI-powered tool that evaluates resumes for ATS compatibility, keyword density, and recruiter appeal.",
  },
  {
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({
      "@type": "Question",
      name: f.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.desc,
      },
    })),
  },
];

export default function ResumeAnalyzerPage() {
    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(resumeAnalyzerSchema)} />
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="AI Resume Analyzer"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        
                        <ResumeAnalyzerDetails />

                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top right, rgba(59, 130, 246, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>ATS Readiness Check
                                            </span>
                                            <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }}>
                                                Upload & <span>Analyze Now</span>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Reverse-engineer modern ATS systems. Receive instant, actionable feedback to fix structure, keywords, and formatting.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <ResumeAnalyzer />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> 100% Secure & Confidential</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Supported formats: PDF & DOCX</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Max file size: 2MB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our AI Resume Analyzer and how it helps your career."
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
