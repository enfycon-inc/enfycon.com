"use client";

import { useState } from "react";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";
import GccHub from "@/components/gcc-solutions/GccHub";
import GCCContactSection from "@/components/sections/gcc/GCCContactSection";
import GCCAboutSection from "@/components/sections/gcc/landing/GCCAboutSection";
import GCCProposedEnablementSection from "@/components/sections/gcc/landing/GCCProposedEnablementSection";
import GCCHowItWorksSection from "@/components/sections/gcc/landing/GCCHowItWorksSection";
import GCCWhoWeWorkWithSection from "@/components/sections/gcc/landing/GCCWhoWeWorkWithSection";
import GccV2AccordionCards from "@/components/sections/gcc/v2/components/GccV2AccordionCards";
import GccV2AdvantageTable from "@/components/sections/gcc/v2/components/GccV2AdvantageTable";
import GccV2CtaSection from "@/components/sections/gcc/v2/GccV2CtaSection";
import GccV2ModelsSection from "@/components/sections/gcc/v2/GccV2ModelsSection";
import GccV2PillarsSection from "@/components/sections/gcc/v2/GccV2PillarsSection";
import GccV2ProcessSection from "@/components/sections/gcc/v2/GccV2ProcessSection";
import GccV2SectionIntro from "@/components/sections/gcc/v2/components/GccV2SectionIntro";
import {
    overviewParagraphs,
    trustCredibilityPoints,
    whoWeWorkWithCards,
} from "@/components/sections/gcc/landing/gccLandingData";
import {
    gccV2AdvantageContent,
    gccV2AdvantageRows,
    gccV2CapabilitiesContent,
    gccV2CtaContent,
    gccV2Models,
    gccV2ModelsContent,
    gccV2Pillars,
    gccV2PillarsContent,
    gccV2ProcessContent,
    gccV2Steps,
} from "@/components/sections/gcc/v2/gccV2Data";
import GCCContactModal from "./GCCContactModal";
import GCCBrochureModal from "./GCCBrochureModal";

const GCCLandingContent = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);

    const landingCtaContent = {
        ...gccV2CtaContent,
        heading: "Need Premium GCC Space in Bhubaneswar?",
        description:
            "Talk to our team about available space, infrastructure readiness, and the right facility model for your GCC plans.",
        primaryAction: {
            ...gccV2CtaContent.primaryAction,
            label: "Talk to Our Team",
            href: "#gcc-contact",
        },
        secondaryAction: {
            ...gccV2CtaContent.secondaryAction,
            label: "Download Brochure",
            href: "#gcc-brochure",
            onClick: (e) => {
                if (e && e.preventDefault) e.preventDefault();
                setIsBrochureModalOpen(true);
            },
        },
    };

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
                onBrochureClick={() => setIsBrochureModalOpen(true)}
                trustPoints={trustCredibilityPoints}
            />
         

            <div className="gcc-page" id="gcc-details">
                <div id="gcc-overview">
                    <GCCAboutSection
                        overviewParagraphs={overviewParagraphs}
                    />
                </div>

                <div id="gcc-bhubaneswar">
                    <GccHub />
                </div>

                <div className="gcc-v2-page" id="gcc-pillars">
                    <GccV2PillarsSection
                        content={gccV2PillarsContent}
                        pillars={gccV2Pillars}
                    />
                </div>


                <div className="gcc-v2-page" id="gcc-advantage">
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

                            <div className="gcc-v2-capabilities" id="gcc-capabilities">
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

                <div className="gcc-v2-page" id="gcc-models">
                    <GccV2ModelsSection
                        content={gccV2ModelsContent}
                        models={gccV2Models}
                    />
                </div>

                <div id="gcc-clients">
                    <GCCWhoWeWorkWithSection whoWeWorkWithCards={whoWeWorkWithCards} />
                </div>

                <div className="gcc-v2-page" id="gcc-process">
                    <GccV2ProcessSection
                        content={gccV2ProcessContent}
                        steps={gccV2Steps}
                    />
                </div>

                <GCCProposedEnablementSection />

                <div className="gcc-v2-page">
                    <GccV2CtaSection content={landingCtaContent} onSecondaryClick={() => setIsBrochureModalOpen(true)} />
                </div>

                <GCCContactSection />
            </div>
            <GCCContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <GCCBrochureModal 
                isOpen={isBrochureModalOpen} 
                onClose={() => setIsBrochureModalOpen(false)} 
                brochureLink="/data/gccenfycon-compressed.pdf"
            />
        </main>
    );
};

export default GCCLandingContent;
