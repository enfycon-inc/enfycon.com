import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import InterviewSimulator from "@/components/tools/InterviewSimulator";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "AI Interview Simulator & Practice | Enfycon Tools",
  description: "Practice your interview skills with our AI Recruiter. Get role-based questions, feedback on your answers, and confidence analysis.",
  canonicalUrl: "https://www.enfycon.com/tools/interview-simulator",
});

export default function InterviewSimulatorPage() {
    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="Interview Simulator" 
                            text="Practice with our AI Recruiter and get instant feedback." 
                        />
                        
                        <section className="py-24 bg-[#fbfcfd]">
                            <div className="container mx-auto px-4">
                                <InterviewSimulator />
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
