"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/libs/gsap.config";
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
  const pageRef = useRef(null);

  useGSAP(() => {
    const animatedItems = gsap.utils.toArray(".wow", pageRef.current);

    const getFromVars = (item) => {
      if (item.classList.contains("fadeInLeft") || item.classList.contains("fadeInLeftBig")) {
        return { x: -60, autoAlpha: 0 };
      }

      if (item.classList.contains("fadeInRight") || item.classList.contains("fadeInRightBig")) {
        return { x: 60, autoAlpha: 0 };
      }

      if (item.classList.contains("fadeInDown") || item.classList.contains("fadeInDownBig")) {
        return { y: -40, autoAlpha: 0 };
      }

      if (item.classList.contains("zoomIn")) {
        return { scale: 0.92, autoAlpha: 0 };
      }

      return { y: 40, autoAlpha: 0 };
    };

    animatedItems.forEach((item) => {
      const delay = Number.parseFloat(item.dataset.wowDelay || "0");

      gsap.set(item, { visibility: "visible" });
      gsap.fromTo(
        item,
        getFromVars(item),
        {
          x: 0,
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.9,
          delay: Number.isNaN(delay) ? 0 : delay,
          ease: "power3.out",
          overwrite: "auto",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        }
      );
    });

    ScrollTrigger.refresh();
  }, { scope: pageRef });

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
    <div ref={pageRef} className="gcc-v2-page">
      {sections.map(({ key, Component, props }) => (
        <Component key={key} {...props} />
      ))}
    </div>
  );
};

export default GccStitchContent;
