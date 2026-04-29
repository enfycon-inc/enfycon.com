import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import InterviewSimulator from "@/components/tools/InterviewSimulator";
import InterviewSimulatorDetails from "@/components/sections/tools/InterviewSimulatorDetails";
import InterviewSimulatorWhy from "@/components/sections/tools/InterviewSimulatorWhy";
import Faq2 from "@/components/sections/faq/Faq2";
import Contact2 from "@/components/sections/contacts/Contact2";

export const metadata = {
    title: "AI Interview Simulator | Master Your Next Job Interview",
    description: "Practice your interview skills with enfycon's AI-powered simulator. Get real-time feedback, role-specific questions, and behavioral analysis to land your dream job.",
};

const InterviewSimulatorPage = () => {
    return (
        <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="AI Interview Simulator" 
                            subtitle="interview simulator"
                        >
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-lg-10 text-center">
                                        <div className="sec-heading">
                                            <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ fontSize: '16px', fontWeight: 700, textTransform: 'uppercase', color: '#f72585', letterSpacing: '2px', display: 'block', marginBottom: '16px' }}>
                                                <i className="tji-box" style={{ marginRight: '8px' }}></i>Master Your Pitch
                                            </span>
                                            <h2 className="sec-title title-anim" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800 }}>
                                                Master Your Next <span>Job Interview</span>
                                            </h2>
                                            <p className="sec-desc mt-3" style={{ fontSize: '18px', color: '#64748b' }}>
                                                Practice with AI-generated role-specific questions and get instant feedback on your performance, confidence, and clarity.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </HeroInner>

                        <InterviewSimulatorDetails />

                        <section className="tool-section section-gap" style={{ background: '#f8fafc', paddingTop: '40px' }}>
                            <div className="container">
                                <InterviewSimulator />
                            </div>
                        </section>

                        <InterviewSimulatorWhy />

                        <Faq2 
                          customTitle="Simulator FAQs"
                          customFaqs={[
                            {
                              question: "How does the AI evaluate my answers?",
                              answer: "Our AI analyzes your speech patterns, sentiment, and keyword usage against industry-standard 'perfect answers' and behavioral frameworks like the STAR method."
                            },
                            {
                              question: "Can I practice for any job role?",
                              answer: "Yes, you can input any role title. The AI dynamically generates relevant technical and behavioral questions based on current market standards for that specific position."
                            },
                            {
                              question: "Is my voice recording saved?",
                              answer: "No. Your voice is processed in real-time for analysis and is never stored on our servers without your explicit consent."
                            },
                            {
                              question: "What is a Confidence Score?",
                              answer: "It is a metric derived from your tone, pace, and the lack of filler words, indicating how self-assured you sound during the interview."
                            }
                          ]}
                        />
                        <Contact2 />
                    </main>
                    <Footer2 />
                </div>
            </div>
            <ClientWrapper />
        </div>
    );
};

export default InterviewSimulatorPage;
