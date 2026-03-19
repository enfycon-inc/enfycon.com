"use client";

import React from "react";
import Header from "@/components/layout/header/Header";
import Footer2 from "@/components/layout/footer/Footer2";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

// Modular Section Components
import GccHero from "@/components/gcc-solution/GccHero";
import GccFeaturedFacility from "@/components/gcc-solution/GccFeaturedFacility";
import GccEngagementModels from "@/components/gcc-solution/GccEngagementModels";
import GccCorePillars from "@/components/gcc-solution/GccCorePillars";
import GccValueChain from "@/components/gcc-solution/GccValueChain";
import GccCapabilities from "@/components/gcc-solution/GccCapabilities";
import GccAdvantage from "@/components/gcc-solution/GccAdvantage";
import GccContactForm from "@/components/gcc-solution/GccContactForm";

export default function GccSolutionPage() {
  return (
    <div className="gcc-solution-wrapper">
      <BackToTop />
      <Header />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeaderSpace />

            {/* 1. Hero & Strategic Stats */}
            <GccHero />

            {/* 2. Featured Opportunity: 60k sq. ft. Space */}
            <GccFeaturedFacility />

            {/* 3. Who We Work With & Engagement Models */}
            <GccEngagementModels />

            {/* 4. Core Pillars (What We Do) */}
            <GccCorePillars />

            {/* 5. Strategic Value Chain (Premium Roadmap) */}
            <GccValueChain />

            {/* 6. Capabilities & Functional Hubs */}
            <GccCapabilities />

            {/* 7. Why Enfycon? (Advantage) */}
            <GccAdvantage />

            {/* 8. Contact & Consultation Request */}
            <GccContactForm />
          </main>
          <Footer2 />
        </div>
      </div>

      <ClientWrapper />

      <style jsx global>{`
        .gcc-solution-wrapper {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          color: #0c1e21;
          background: #ffffff;
        }
        main {
          overflow-x: hidden;
        }
        .container {
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        
        /* Global Hover Effects for Cards */
        .roadmap-card:hover, .pillar-card:hover, .advantage-card:hover, .who-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 25px 60px rgba(2, 8, 40, 0.12) !important;
          border-color: rgba(67, 97, 238, 0.3) !important;
        }
        
        .form-submit-btn:hover {
          background: #3651d1 !important;
          transform: scale(1.02);
          box-shadow: 0 10px 20px rgba(67, 97, 238, 0.2);
        }

        @media (max-width: 768px) {
          .container { padding: 0 1rem; }
          .desktop-line { display: none; }
          .roadmap-card { width: 100% !important; }
        }
      `}</style>
    </div>
  );
}
