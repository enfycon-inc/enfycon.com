"use client";

import { useCallback, useEffect, useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

function AccordionCard({ card, index, activeIndex, activateCard }) {
  return (
    <div
      className={`project-item h6-project-item ${activeIndex === index ? "active" : ""}`}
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
      aria-pressed={activeIndex === index}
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

export default function GccV2AccordionCards({
  cards,
  className = "",
  delay = "0.3s",
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const activateCard = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const media = window.matchMedia("(max-width: 767px)");
    const update = () => {
      const nextIsMobile = media.matches;
      setIsMobile(nextIsMobile);

      if (!nextIsMobile) {
        setActiveIndex(0);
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
    <div
      className={["h6-project", "h6-project--light", "industries-accordion", className, "wow fadeInUp"]
        .filter(Boolean)
        .join(" ")}
      data-wow-delay={delay}
    >
      <div className="h6-project-inner h6-project-inner--desktop">
        {cards.map((card, index) => (
          <AccordionCard
            key={`${card.title}-${index}`}
            card={card}
            index={index}
            activeIndex={activeIndex}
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
          {cards.map((card, index) => (
            <SwiperSlide key={`${card.title}-mobile-${index}`}>
              <AccordionCard
                card={card}
                index={index}
                activeIndex={activeIndex}
                activateCard={activateCard}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
