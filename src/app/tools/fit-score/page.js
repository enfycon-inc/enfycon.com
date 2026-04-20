import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import FitScore from "@/components/tools/FitScore";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "AI Candidate Fit Score Engine | Enfycon Tools",
  description: "Advanced AI matching engine to compare your resume against any job description. Get detailed fit analysis and recommendations.",
  canonicalUrl: "https://www.enfycon.com/tools/fit-score",
});

export default function FitScorePage() {
    return (
        <div>
            <BackToTop />
            <Header />
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main>
                        <HeaderSpace />
                        <HeroInner 
                            title="Candidate Fit Score" 
                            text="Compare your resume against job descriptions using AI." 
                        />
                        
                        <section className="py-24 bg-[#fbfcfd]">
                            <div className="container mx-auto px-4">
                                <FitScore />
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
