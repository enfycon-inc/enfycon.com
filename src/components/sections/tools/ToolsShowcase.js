"use client";

import React, { useEffect, useState } from "react";
import PortfolioCard2 from "@/components/shared/cards/PortfolioCard2";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

export default function ToolsShowcase() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toolsData = [
      {
          id: 'resume-analyzer',
          title: 'Resume Analyzer',
          img2: '/images/tools/resume-analyzer.png',
          category: 'Career Growth',
          link: '/tools/resume-analyzer'
      },
      {
          id: 'fit-score',
          title: 'Candidate Fit Score',
          img2: '/images/tools/fit-score.png',
          category: 'AI Matching',
          link: '/tools/fit-score'
      },
      {
          id: 'interview-pro',
          title: 'Interview Simulator',
          img2: '/images/tools/interview-pro.png',
          category: 'Mock Interview',
          link: '/tools/interview-simulator',
          backgroundPosition: 'top'
      },
      {
          id: 'skill-gap',
          title: 'Skill Gap Analyzer',
          img2: '/images/tools/skill-gap.png',
          category: 'Pathways',
          link: '/tools/skill-gap'
      }
  ];

  // Map to PortfolioCard2 structure exactly
  const toolsList = toolsData.map(tool => ({
      ...tool,
      id: tool.id,
      title: tool.title,
      img2: tool.img2,
      category: tool.category,
      backgroundPosition: tool.backgroundPosition || 'center'
  }));

  const tools = [...toolsList, ...toolsList, ...toolsList, ...toolsList]; // Quadruple to guarantee smooth looping

  if (!mounted) return null;

  return (
    <section className="tj-project-section-2 section-gap" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading style-2 text-center">
              <span className="sub-title">
                Accelerator Career Path
              </span>
              <h2 className="sec-title">
                Empower Your Success with <span>enfycon AI Power</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="project-wrapper wow fadeInUp" data-wow-delay=".5s">
              <Swiper
                slidesPerView={1.2}
                spaceBetween={15}
                loop={true}
                speed={800}
                centeredSlides={true}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                }}
                pagination={{
                  el: ".swiper-pagination-area",
                  clickable: true,
                }}
                breakpoints={{
                  576: {
                    slidesPerView: 1.7,
                    spaceBetween: 20,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  992: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                  },
                  1024: {
                    slidesPerView: 2.2,
                    spaceBetween: 30,
                  },
                  1400: {
                    slidesPerView: 2.31,
                    spaceBetween: 30,
                  },
                }}
                modules={[Pagination, Autoplay]}
                className="project-slider"
              >
                {tools.map((tool, idx) => (
                  <SwiperSlide key={idx}>
                    <PortfolioCard2 portfolio={tool} />
                  </SwiperSlide>
                ))}
                <div className="swiper-pagination-area"></div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
