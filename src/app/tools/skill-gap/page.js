import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import SkillGap from "@/components/tools/SkillGap";

import { constructMetadata } from "@/libs/seo";

export const metadata = constructMetadata({
  title: "AI Skill Gap Analyzer & Career Roadmap | Enfycon Tools",
  description: "Identify missing skills for your dream role and get a personalized learning roadmap. Accelerate your career with Enfycon's AI coaching.",
  canonicalUrl: "https://www.enfycon.com/tools/skill-gap",
});

export default function SkillGapPage() {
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
                            text="Identify missing skills and get a personalized roadmap." 
                        />
                        
                        <section className="py-24 bg-[#fbfcfd]">
                            <div className="container mx-auto px-4">
                                <SkillGap />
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
