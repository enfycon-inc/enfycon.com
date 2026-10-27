import React from "react";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import { constructMetadata } from "@/libs/seo";
import SchemaMarkup from "@/components/shared/SchemaMarkup";
import { getUnifiedSchema } from "@/data/schema";

import sustainabilityData from "@/data/sustainabilityData";
import SustainabilityHero from "@/components/sections/sustainability/SustainabilityHero";
import ExecutiveCommitment from "@/components/sections/sustainability/ExecutiveCommitment";
import SustainabilityStrategy from "@/components/sections/sustainability/SustainabilityStrategy";
import SustainabilityReportSection from "@/components/sections/sustainability/SustainabilityReportSection";
import SustainabilityPriorities from "@/components/sections/sustainability/SustainabilityPriorities";
import SustainabilityDeepDives from "@/components/sections/sustainability/SustainabilityDeepDives";
import SustainabilityClosingCta from "@/components/sections/sustainability/SustainabilityClosingCta";

export const metadata = constructMetadata({
    title: "Corporate Sustainability & ESG Strategy | enfycon",
    description: "Building a Sustainable Future: Discover enfycon's commitment to responsible business, inclusive workplaces, climate action, and ethical governance.",
    image: "/images/bg/service-banner.jpg",
    pathname: "/corporate-sustainability",
});

const SUSTAINABILITY_PAGE_SCHEMA = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Corporate Sustainability | enfycon",
    description: "Building a Sustainable Future: Discover enfycon's commitment to responsible business, inclusive workplaces, climate action, and ethical governance.",
    url: "https://www.enfycon.com/corporate-sustainability",
    publisher: {
        "@type": "Organization",
        name: "enfycon Inc",
        url: "https://www.enfycon.com"
    }
};

export default function CorporateSustainabilityPage() {
    return (
        <div>
            <SchemaMarkup schema={getUnifiedSchema(SUSTAINABILITY_PAGE_SCHEMA)} />
            <BackToTop />
            <Header />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <main className="sustainability-page">
                        <HeaderSpace />

                        {/* 1. Hero Section */}
                        <SustainabilityHero data={sustainabilityData.hero} />

                        {/* 2. Executive Commitment Slider */}
                        <ExecutiveCommitment data={sustainabilityData.commitments} />

                        {/* 3. Our Sustainability Strategy */}
                        <SustainabilityStrategy data={sustainabilityData.strategy} />

                        {/* 4. Sustainability Report */}
                        <SustainabilityReportSection data={sustainabilityData.report} />

                        {/* 5. Sustainability Priorities (UN SDG Alignment) */}
                        <SustainabilityPriorities data={sustainabilityData.priorities} />

                        {/* 6, 7, 8. Pillar Deep Dives (People, Planet, Integrity) */}
                        <SustainabilityDeepDives data={sustainabilityData.deepDives} />

                        {/* 9. Closing CTA */}
                        <SustainabilityClosingCta data={sustainabilityData.closingCta} />
                    </main>
                    <Footer2 />
                </div>
            </div>

            <ClientWrapper />
        </div>
    );
}
