import React from "react";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import ToolsHub from "@/components/tools/ToolsHub";
import LandingPageWrapper from "@/components/shared/wrappers/LandingPageWrapper";
import HeroInner from "@/components/sections/hero/HeroInner";

export const metadata = {
  title: "AI Talent Tools & Career Resources | enfycon",
  description: "Explore our suite of AI-powered talent tools, including Resume Analyzer, Fit Score Engine, and more to accelerate your career.",
};

export default function ToolsPage() {
  return (
    <LandingPageWrapper>
      <Header />
      <main>
        <HeroInner 
          title="AI Talent Suite" 
          text="Empowering candidates and businesses with cutting-edge AI technology to solve hiring challenges instantly." 
          breadcrums={[{ name: "Tools", path: "/tools" }]}
        />
        <ToolsHub />
      </main>
      <Footer2 />
    </LandingPageWrapper>
  );
}
