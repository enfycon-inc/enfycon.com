"use client";

import { useState } from "react";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import GCCContactSection from "@/components/sections/gcc/GCCContactSection";
import GCCAboutSection from "@/components/sections/gcc/landing/GCCAboutSection";
import GCCSupportPillarsSection from "@/components/sections/gcc/landing/GCCSupportPillarsSection";
import GCCHowItWorksSection from "@/components/sections/gcc/landing/GCCHowItWorksSection";
import GCCWhoWeWorkWithSection from "@/components/sections/gcc/landing/GCCWhoWeWorkWithSection";
import GCCReadinessFrameworkSection from "@/components/sections/gcc/landing/GCCReadinessFrameworkSection";
import IconFeatureGrid from "@/components/shared/sections/IconFeatureGrid";
import {
    overviewParagraphs,
    trustCredibilityPoints,
    featuredOpportunityPoints,
    gccRunSupportBlocks,
    setupProcessSteps,
    indiaAdvantagePoints,
    staffingCompaniesPoints,
    recruitmentPipelineStages,
    whyEnfycon,
    capabilities,
    whoWeWorkWithCards,
    locationAdvantage,
    approachSteps,
} from "@/components/sections/gcc/landing/gccLandingData";
import GccHero from "@/components/gcc-solution/GccHero";
import GccValueChain from "@/components/gcc-solution/GccValueChain";
import GCCContactModal from "./GCCContactModal";

const GCCLandingContent = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main>
            <FullScreenHero
                title="Build Your Global Capability Center in Odisha - Fast and Scalable"
                text="Launch offshore teams in 2-4 weeks with fully managed infrastructure, hiring, and operations support."
                breadcrums={[{ name: "GCC Solutions", path: "/global-capability-center" }]}
                image="/images/gcc/hero/WhatsApp Image 2026-03-31 at 00.06.42 (2).jpeg"
                ctaText="Book a Free Consultation"
                ctaLink="#gcc-contact"
                cta2Text="Download Brochure"
                cta2Link="/data/gccenfycon-compressed.pdf"
                cta2Icon="fa-regular fa-download"
                isGated={true}
                isConsultationModal={true}
                onCtaClick={() => setIsModalOpen(true)}
                trustPoints={trustCredibilityPoints}
            />
         

            <section className="tj-service-area gcc-page" id="gcc-details">
                <GCCAboutSection
                    overviewParagraphs={overviewParagraphs}
                    featuredOpportunityPoints={featuredOpportunityPoints}
                />

                <GCCSupportPillarsSection gccRunSupportBlocks={gccRunSupportBlocks} />

                <GCCHowItWorksSection
                    setupProcessSteps={setupProcessSteps}
                    indiaAdvantagePoints={indiaAdvantagePoints}
                    staffingCompaniesPoints={staffingCompaniesPoints}
                    recruitmentPipelineStages={recruitmentPipelineStages}
                />

                <IconFeatureGrid
                    title="Why enfycon"
                    items={whyEnfycon}
                    sectionClass="gcc-why-section py-5"
                    cardClass="gradient-border-card"
                />

                <GCCWhoWeWorkWithSection whoWeWorkWithCards={whoWeWorkWithCards} />

                <IconFeatureGrid
                    title="Our Capabilities"
                    items={capabilities}
                    sectionClass="gcc-capabilities-section py-5"
                />
                <GccValueChain/>

                {/* <GCCReadinessFrameworkSection
                    locationAdvantage={locationAdvantage}
                    approachSteps={approachSteps}
                /> */}

                <GCCContactSection />
            </section>
            <GCCContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </main>
    );
};

export default GCCLandingContent;
