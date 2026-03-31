import React from "react";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { GCC_PAGE_SCHEMA, getUnifiedSchema } from "@/data/schema";

// --- GCC Solutions Page Components (Pages 8–17 of the Corporate PDF) ---
import GccHero from "@/components/gcc-solutions/GccHero";           // Page 8  — About enfycon
import GccHub from "@/components/gcc-solutions/GccHub";             // Pages 9–10 — Bhubaneswar Advantage
import GccMarket from "@/components/gcc-solutions/GccMarket";       // Pages 11–12 — Market Analysis
import GccSolutionOverview from "@/components/gcc-solutions/GccSolutionOverview"; // Pages 13–14 — Solution Blueprint
import GccServices from "@/components/gcc-solutions/GccServices";   // Pages 14–16 — Services & Revenue Model
import GccCallToAction from "@/components/gcc-solutions/GccCallToAction"; // Pages 16–17 — Risk + CTA

export const metadata = constructMetadata({
  title: "GCC Solutions & Coworking in Bhubaneswar | enfycon",
  description: "enfycon is Odisha's premier GCC enablement partner — offering 40,000 sq. ft. of premium coworking space, enterprise IT, cybersecurity, and talent solutions in Bhubaneswar.",
  image: "/images/gcc/gcc-office-hero.png",
});

export default function GccSolutionsFullPage() {
  return (
    <div className="bg-white">
      <SchemaMarkup schema={getUnifiedSchema ? getUnifiedSchema(GCC_PAGE_SCHEMA) : GCC_PAGE_SCHEMA} />
      
      <BackToTop />
      <Header />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="overflow-x-hidden">
            <HeaderSpace />

            {/* Page 8 — About enfycon: A Partner in Innovation & Growth */}
            <GccHero />

            {/* Pages 9–10 — Bhubaneswar: A Rising GCC Hub */}
            <GccHub />

            {/* Pages 11–12 — Market Analysis, Competitive Landscape & Target Segments */}
            <GccMarket />

            {/* Pages 13–14 — Proposed Solution: Workspace + Technology + Talent */}
            <GccSolutionOverview />

            {/* Pages 14–16 — Integrated Service Ecosystem & Revenue Model */}
            <GccServices />

            {/* Pages 16–17 — Risk Mitigation, Conclusion & CTA */}
            <GccCallToAction />

          </main>
          <Footer2 />
        </div>
      </div>

      <ClientWrapper disableWow />
    </div>
  );
}
