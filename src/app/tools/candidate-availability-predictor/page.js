import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import AvailabilityPredictor from "@/components/tools/AvailabilityPredictor";
import AvailabilityPredictorDetails from "@/components/sections/tools/AvailabilityPredictorDetails";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";
import { CheckCircle } from "lucide-react";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "Candidate Availability Predictor | enfycon",
  description: "Predict when passive candidates are most likely to be open to new opportunities.",
  canonicalUrl: "https://www.enfycon.com/tools/candidate-availability-predictor",
});

export default function AvailabilityPredictorPage() {
    const faqData = [
        {
                id: 1,
                title: "How does it predict availability?",
                desc: "By analyzing average tenure in specific roles and industries."
        },
        {
                id: 2,
                title: "Is it useful for proactive sourcing?",
                desc: "Yes, it helps you reach out to candidates right before they start looking."
        },
        {
                id: 3,
                title: "Can I track specific candidates?",
                desc: "You can input candidate details to get a personalized availability forecast."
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
                            title="Availability Predictor"
                            ctaText="Run AI Tool"
                            ctaLink="#tool-section"
                        />
                        <AvailabilityPredictorDetails />
                        
                        <section id="tool-section" className="section-gap" style={{ backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '40%', height: '100%', background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
                            
                            <div className="container">
                                <div className="row justify-content-center mb-5">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title" style={{ color: '#4361ee', fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                                                <i className="tji-box"></i>Timing is Everything
                                            </span>
                                            <h2 className="sec-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '42px', fontWeight: 800, color: '#0f172a', WebkitTextFillColor: '#0f172a' }} dangerouslySetInnerHTML={{ __html: 'Predict <span>Availability</span>' }}>
                                            </h2>
                                            <p className="sec-desc mt-4" style={{ fontSize: '22px', color: '#64748b', maxWidth: '800px', margin: '24px auto 0', lineHeight: 1.6 }}>
                                                Forecast when candidates will likely hit the market based on their tenure, industry trends, and role history.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="row justify-content-center">
                                    <div className="col-lg-12">
                                        <AvailabilityPredictor />
                                        
                                        <div className="mt-5 text-center d-flex flex-wrap justify-content-center gap-5" style={{ color: '#94a3b8', fontSize: '16px', fontWeight: 700 }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Tenure Analysis</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Industry Trends</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={20} style={{ color: '#10b981' }} /> Proactive Sourcing</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Faq2 
                            data={faqData} 
                            title="Frequently Asked Questions" 
                            desc="Common questions about our Availability Predictor tool."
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
