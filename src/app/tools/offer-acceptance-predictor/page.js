import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import OfferPredictor from "@/components/tools/OfferPredictor";
import OfferPredictorDetails from "@/components/sections/tools/OfferPredictorDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "Offer Acceptance Predictor | enfycon",
  description: "Predict the likelihood of a candidate accepting your job offer.",
  canonicalUrl: "https://www.enfycon.com/tools/offer-acceptance-predictor",
});

export default function OfferPredictorPage() {
    const faqData = [
        {
                id: 1,
                title: "What data does the predictor use?",
                desc: "It uses engagement metrics, compensation data, and historical acceptance rates."
        },
        {
                id: 2,
                title: "Can it help improve our offer strategy?",
                desc: "Yes, it provides insights on how to adjust your offer to increase acceptance."
        },
        {
                id: 3,
                title: "Is it 100% accurate?",
                desc: "It provides a probability score, not a guarantee, but it significantly improves closing strategies."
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
                            title="Offer Predictor"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        <OfferPredictorDetails />
                        
                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>Closing Candidates
                                            </span>
                                            <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }} dangerouslySetInnerHTML={{ __html: 'Predict <span>Acceptance</span>' }}>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Analyze candidate engagement and market data to predict offer acceptance probability and optimize your closing strategy.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <OfferPredictor />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Acceptance Probability</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Engagement Tracking</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Closing Strategies</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our Offer Predictor tool."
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
