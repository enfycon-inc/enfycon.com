"use client";

import { useCallback, useEffect, useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function CapabilityCard({ card, index, activeCardIndex, activateCard }) {
  return (
    <div
      className={`project-item h6-project-item ${
        activeCardIndex === index ? "active" : ""
      }`}
      onMouseEnter={() => activateCard(index)}
      onFocus={() => activateCard(index)}
      onClick={() => activateCard(index)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activateCard(index);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={activeCardIndex === index}
    >
      <div
        className="project-item-inner h6-project-item-inner"
        style={{ backgroundImage: `url("${card.src}")` }}
      >
        <div className="industry-vertical">
          <span>{card.title}</span>
        </div>
        <div className="project-content">
          <div className="project-text">
            <h3 className="title">
              <span>{card.title}</span>
            </h3>
            {card.description ? (
              <p className="industry-desc">{card.description}</p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GccV2AdvantageSection({
  rows,
  capabilities,
  capabilitiesContent,
}) {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const capabilityCards =
    capabilitiesContent.cards?.length > 0
      ? capabilitiesContent.cards
      : capabilities.map((capability, index) => ({
          title: capability,
          description: "",
          src: capabilitiesContent.images?.[index]?.src || capabilitiesContent.image?.src,
          alt: capabilitiesContent.images?.[index]?.alt || capability,
        }));

  const activateCard = useCallback((index) => {
    setActiveCardIndex(index);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const media = window.matchMedia("(max-width: 767px)");
    const update = () => {
      const nextIsMobile = media.matches;
      setIsMobile(nextIsMobile);

      if (!nextIsMobile) {
        setActiveCardIndex(0);
      }
    };

    update();

    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }

    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  return (
    <section className="gcc-v2-advantage">
      <div className="gcc-v2-container">
        <div className="gcc-v2-advantage__header wow fadeInUp" data-wow-delay="0.1s">
          <span className="gcc-v2-label">Why enfycon</span>
          <h2 className="gcc-v2-advantage__headline">The enfycon Advantage</h2>
        </div>

        <div className="gcc-v2-advantage__table-wrap wow fadeInUp" data-wow-delay="0.2s">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>The enfycon Advantage</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  <td>{row.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="gcc-v2-capabilities">
          <div className="gcc-v2-capabilities__intro wow fadeInUp" data-wow-delay="0.2s">
            <h3 className="gcc-v2-capabilities__title">{capabilitiesContent.title}</h3>
            <p className="gcc-v2-capabilities__desc">
              {capabilitiesContent.description}
            </p>
          </div>

          <div
            className="h6-project h6-project--light industries-accordion gcc-v2-capabilities-accordion wow fadeInUp"
            data-wow-delay="0.3s"
          >
            <div className="h6-project-inner h6-project-inner--desktop">
              {capabilityCards.map((card, index) => (
                <CapabilityCard
                  key={`${card.title}-${index}`}
                  card={card}
                  index={index}
                  activeCardIndex={activeCardIndex}
                  activateCard={activateCard}
                />
              ))}
            </div>

            <div className="h6-project-swiper">
              <Swiper
                slidesPerView={1.15}
                spaceBetween={14}
                centeredSlides={true}
                speed={600}
                initialSlide={0}
                pagination={{ clickable: true }}
                onSlideChange={(swiper) => {
                  if (!isMobile) return;
                  activateCard(swiper.activeIndex);
                }}
                breakpoints={{
                  576: {
                    slidesPerView: 1.25,
                    spaceBetween: 16,
                  },
                }}
                modules={[Pagination]}
                className="h6-project-swiper__container"
              >
                {capabilityCards.map((card, index) => (
                  <SwiperSlide key={`${card.title}-mobile-${index}`}>
                    <CapabilityCard
                      card={card}
                      index={index}
                      activeCardIndex={activeCardIndex}
                      activateCard={activateCard}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
