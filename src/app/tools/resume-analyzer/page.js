import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import ResumeAnalyzer from "@/components/tools/ResumeAnalyzer";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "AI Resume Analyzer - enfycon",
  description: "Analyze your resume with our AI tool to find strategic career advantages.",
  canonicalUrl: "https://www.enfycon.com/tools/resume-analyzer",
});

export default function ResumeAnalyzerPage() {
    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="AI Resume Analyzer" 
                            text="Optimize your resume for ATS and modern career standards." 
                        />
                        
                        <section className="py-24">
                            <div className="container mx-auto px-4">
                                <ResumeAnalyzer />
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
