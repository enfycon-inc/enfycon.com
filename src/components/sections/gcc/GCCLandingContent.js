"use client";

import { useState } from "react";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import GCCContactSection from "@/components/sections/gcc/GCCContactSection";
import GCCAboutSection from "@/components/sections/gcc/landing/GCCAboutSection";
import GCCHowItWorksSection from "@/components/sections/gcc/landing/GCCHowItWorksSection";
import GCCWhoWeWorkWithSection from "@/components/sections/gcc/landing/GCCWhoWeWorkWithSection";
import GccV2AccordionCards from "@/components/sections/gcc/v2/components/GccV2AccordionCards";
import GccV2AdvantageTable from "@/components/sections/gcc/v2/components/GccV2AdvantageTable";
import GccV2PillarsSection from "@/components/sections/gcc/v2/GccV2PillarsSection";
import GccV2ProcessSection from "@/components/sections/gcc/v2/GccV2ProcessSection";
import GccV2SectionIntro from "@/components/sections/gcc/v2/components/GccV2SectionIntro";
import GCCReadinessFrameworkSection from "@/components/sections/gcc/landing/GCCReadinessFrameworkSection";
import {
    overviewParagraphs,
    trustCredibilityPoints,
    setupProcessSteps,
    indiaAdvantagePoints,
    staffingCompaniesPoints,
    recruitmentPipelineStages,
    whoWeWorkWithCards,
    locationAdvantage,
    approachSteps,
} from "@/components/sections/gcc/landing/gccLandingData";
import {
    gccV2AdvantageContent,
    gccV2AdvantageRows,
    gccV2CapabilitiesContent,
    gccV2Pillars,
    gccV2PillarsContent,
    gccV2ProcessContent,
    gccV2Steps,
} from "@/components/sections/gcc/v2/gccV2Data";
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
                />

                <div className="gcc-v2-page">
                    <GccV2PillarsSection
                        content={gccV2PillarsContent}
                        pillars={gccV2Pillars}
                    />
                </div>

                <GCCHowItWorksSection
                    setupProcessSteps={setupProcessSteps}
                    indiaAdvantagePoints={indiaAdvantagePoints}
                    staffingCompaniesPoints={staffingCompaniesPoints}
                    recruitmentPipelineStages={recruitmentPipelineStages}
                />

                <div className="gcc-v2-page">
                    <section className="gcc-v2-advantage">
                        <div className="gcc-v2-container">
                            <GccV2SectionIntro
                                eyebrow={gccV2AdvantageContent.eyebrow}
                                title={gccV2AdvantageContent.heading}
                                className="gcc-v2-advantage__header"
                                titleClassName="gcc-v2-advantage__headline"
                                delay="0.1s"
                            />
                            <GccV2AdvantageTable
                                headers={gccV2AdvantageContent.tableHeaders}
                                rows={gccV2AdvantageRows}
                            />

                            <div className="gcc-v2-capabilities">
                                <GccV2SectionIntro
                                    title={gccV2CapabilitiesContent.title}
                                    description={gccV2CapabilitiesContent.description}
                                    className="gcc-v2-capabilities__intro"
                                    titleClassName="gcc-v2-capabilities__title"
                                    descriptionClassName="gcc-v2-capabilities__desc"
                                    delay="0.2s"
                                />

                                <GccV2AccordionCards
                                    cards={gccV2CapabilitiesContent.cards}
                                    className="gcc-v2-capabilities-accordion"
                                    delay="0.3s"
                                />
                            </div>
                        </div>
                    </section>
                </div>

                <div className="gcc-v2-page">
                    <GccV2ProcessSection
                        content={gccV2ProcessContent}
                        steps={gccV2Steps}
                    />
                </div>

                {/* <GCCWhoWeWorkWithSection whoWeWorkWithCards={whoWeWorkWithCards} /> */}

                {/* <GccValueChain/> */}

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
