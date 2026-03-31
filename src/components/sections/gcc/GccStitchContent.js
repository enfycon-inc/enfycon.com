"use client";

import { useEffect } from "react";
import GccV2AboutSection from "@/components/sections/gcc/v2/GccV2AboutSection";
import GccV2AdvantageSection from "@/components/sections/gcc/v2/GccV2AdvantageSection";
import GccV2CtaSection from "@/components/sections/gcc/v2/GccV2CtaSection";
import GccV2HeroSection from "@/components/sections/gcc/v2/GccV2HeroSection";
import GccV2ModelsSection from "@/components/sections/gcc/v2/GccV2ModelsSection";
import GccV2PillarsSection from "@/components/sections/gcc/v2/GccV2PillarsSection";
import GccV2ProcessSection from "@/components/sections/gcc/v2/GccV2ProcessSection";
import {
  gccV2AboutContent,
  gccV2AdvantageRows,
  gccV2Capabilities,
  gccV2CapabilitiesContent,
  gccV2CtaContent,
  gccV2HeroContent,
  gccV2Models,
  gccV2Pillars,
  gccV2ProcessContent,
  gccV2Steps,
} from "@/components/sections/gcc/v2/gccV2Data";
import GCCContactSection from "./GCCContactSection";

const GccStitchContent = () => {
  useEffect(() => {
    import("wow.js").then(({ default: WOW }) => {
      new WOW().init();
    });
  }, []);

  return (
    <div className="gcc-v2-page">
     
      <GccV2AboutSection content={gccV2AboutContent} />
      <GccV2PillarsSection pillars={gccV2Pillars} />
      <GccV2AdvantageSection
        rows={gccV2AdvantageRows}
        capabilities={gccV2Capabilities}
        capabilitiesContent={gccV2CapabilitiesContent}
      />
      <GccV2ModelsSection models={gccV2Models} />
      <GccV2ProcessSection content={gccV2ProcessContent} steps={gccV2Steps} />
      <GCCContactSection/>
     
    </div>
  );
};

export default GccStitchContent;
