"use client";

import { useEffect } from "react";
import GccV2AboutSection from "@/components/sections/gcc/v2/GccV2AboutSection";
import GccV2AdvantageSection from "@/components/sections/gcc/v2/GccV2AdvantageSection";
import GccV2ModelsSection from "@/components/sections/gcc/v2/GccV2ModelsSection";
import GccV2PillarsSection from "@/components/sections/gcc/v2/GccV2PillarsSection";
import GccV2ProcessSection from "@/components/sections/gcc/v2/GccV2ProcessSection";
import {
  gccV2AboutContent,
  gccV2AdvantageContent,
  gccV2AdvantageRows,
  gccV2Capabilities,
  gccV2CapabilitiesContent,
  gccV2ModelsContent,
  gccV2Models,
  gccV2Pillars,
  gccV2PillarsContent,
  gccV2ProcessContent,
  gccV2Steps,
} from "@/components/sections/gcc/v2/gccV2Data";

const GccStitchContent = () => {
  useEffect(() => {
    import("wow.js").then(({ default: WOW }) => {
      new WOW().init();
    });
  }, []);

  const sections = [
    {
      key: "about",
      Component: GccV2AboutSection,
      props: { content: gccV2AboutContent },
    },
    {
      key: "pillars",
      Component: GccV2PillarsSection,
      props: { content: gccV2PillarsContent, pillars: gccV2Pillars },
    },
    {
      key: "advantage",
      Component: GccV2AdvantageSection,
      props: {
        content: gccV2AdvantageContent,
        rows: gccV2AdvantageRows,
        capabilities: gccV2Capabilities,
        capabilitiesContent: gccV2CapabilitiesContent,
      },
    },
    {
      key: "models",
      Component: GccV2ModelsSection,
      props: { content: gccV2ModelsContent, models: gccV2Models },
    },
    {
      key: "process",
      Component: GccV2ProcessSection,
      props: { content: gccV2ProcessContent, steps: gccV2Steps },
    },
  ];

  return (
    <div className="gcc-v2-page">
      {sections.map(({ key, Component, props }) => (
        <Component key={key} {...props} />
      ))}
    </div>
  );
};

export default GccStitchContent;
