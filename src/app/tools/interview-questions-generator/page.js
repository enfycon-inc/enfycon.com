import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import InterviewGenerator from "@/components/tools/InterviewGenerator";
import InterviewGeneratorDetails from "@/components/sections/tools/InterviewGeneratorDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "Interview Questions Generator | enfycon",
  description: "Generate role-specific, technical, and behavioral interview questions instantly.",
  canonicalUrl: "https://www.enfycon.com/tools/interview-questions-generator",
});

export default function InterviewGeneratorPage() {
    const faqData = [
        {
                id: 1,
                title: "Are the questions customizable?",
                desc: "Yes, you can edit and refine the generated questions to suit your specific needs."
        },
        {
                id: 2,
                title: "Does it include technical questions?",
                desc: "Yes, it generates technical questions based on the skills required for the role."
        },
        {
                id: 3,
                title: "Can I generate questions for soft skills?",
                desc: "Absolutely, behavioral questions are included to assess cultural fit and soft skills."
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
                            title="Interview Generator"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        <InterviewGeneratorDetails />
                        
                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>Interview Prep
                                            </span>
                                            <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }} dangerouslySetInnerHTML={{ __html: 'Generate <span>Questions</span>' }}>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Create tailored interview guides for any role. Get a mix of behavioral, technical, and situational questions instantly.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <InterviewGenerator />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Role-Specific</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Behavioral & Technical</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Exportable Guides</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our Interview Generator tool."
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
