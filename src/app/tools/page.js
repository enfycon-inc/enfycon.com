import React from "react";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import ToolsHub from "@/components/tools/ToolsHub";
import LandingPageWrapper from "@/components/shared/wrappers/LandingPageWrapper";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

export const metadata = {
  title: "AI Talent Tools & Career Resources | enfycon",
  description: "Explore our suite of AI-powered talent tools, including Resume Analyzer, Fit Score Engine, and more to accelerate your career.",
};

export default function ToolsPage() {
  return (
    <LandingPageWrapper>
      <BackToTop />
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroInner 
              title="AI Talent Suite" 
              breadcrums={[{ name: "Tools", path: "/tools" }]}
            />
            <ToolsHub />
          </main>
          <Footer2 />
        </div>
      </div>
      <ClientWrapper />
    </LandingPageWrapper>
  );
}
