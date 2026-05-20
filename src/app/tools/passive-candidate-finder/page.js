import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import PassiveCandidate from "@/components/tools/PassiveCandidate";
import PassiveCandidateDetails from "@/components/sections/tools/PassiveCandidateDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "Passive Candidate Finder | enfycon",
  description: "Discover top-tier passive candidates who aren't actively looking but are open to the right offer.",
  canonicalUrl: "https://www.enfycon.com/tools/passive-candidate-finder",
});

export default function PassiveCandidatePage() {
    const faqData = [
        {
                id: 1,
                title: "What is a passive candidate?",
                desc: "Someone currently employed and not actively applying for jobs, but open to good opportunities."
        },
        {
                id: 2,
                title: "How does the finder work?",
                desc: "It aggregates data from multiple sources to identify potential matches."
        },
        {
                id: 3,
                title: "Is passive sourcing better?",
                desc: "Passive candidates often have higher retention rates and are not interviewing with competitors."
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
                            title="Passive Candidate Finder"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        <PassiveCandidateDetails />
                        
                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>Hidden Talent
                                            </span>
                                            <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }} dangerouslySetInnerHTML={{ __html: 'Find <span>Passive Talent</span>' }}>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Unlock access to high-quality candidates who are not on active job boards but are a perfect fit for your roles.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <PassiveCandidate />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Deep Search</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Profile Enrichment</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Outreach Strategies</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our Passive Candidate Finder tool."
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
