"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const ExecutiveCommitment = ({ data }) => {
    const rawItems = Array.isArray(data)
        ? data
        : data?.commitments || (data ? [data] : []);

    const [swiperInstance, setSwiperInstance] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMounted, setIsMounted] = useState(false);
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!rawItems || rawItems.length === 0) return null;

    return (
        <section className="sustainability-commitment-section" id="our-commitment">
            <div className="container">
                <div className="commitment-slider-container">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        loop={rawItems.length > 1}
                        speed={750}
                        autoplay={{
                            delay: 7000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        onSwiper={(swiper) => setSwiperInstance(swiper)}
                        onBeforeInit={(swiper) => {
                            if (prevRef.current && nextRef.current) {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }
                        }}
                        navigation={{
                            prevEl: prevRef?.current || ".commitment-nav-prev",
                            nextEl: nextRef?.current || ".commitment-nav-next",
                        }}
                        pagination={{
                            el: ".commitment-slider-pagination",
                            clickable: true,
                            bulletClass: "commitment-slider-bullet",
                            bulletActiveClass: "commitment-slider-bullet-active",
                        }}
                        onSlideChange={(swiper) => {
                            setActiveIndex(swiper.realIndex);
                        }}
                        className="commitment-swiper"
                    >
                        {rawItems.map((item, idx) => (
                            <SwiperSlide key={item.id || idx}>
                                <div className="commitment-card">
                                    <i className="fa-solid fa-quote-right quote-watermark" aria-hidden="true"></i>

                                    <div className="commitment-header">
                                        <span className="commitment-tag">
                                            <i className="fa-regular fa-leaf me-2"></i>
                                            {item.tag || "Our Commitment"}
                                        </span>
                                    </div>

                                    <h2 className="commitment-title">{item.title}</h2>

                                    <p className="commitment-quote">"{item.quote}"</p>

                                    <div className="commitment-author">
                                        <div className="author-avatar-wrap">
                                            <Image
                                                src={item.author?.image || "/images/team/team-1.webp"}
                                                alt={item.author?.name || "Leadership"}
                                                className="author-avatar"
                                                width={72}
                                                height={72}
                                                quality={90}
                                            />
                                        </div>
                                        <div className="author-info">
                                            <h4 className="author-name">{item.author?.name}</h4>
                                            <p className="author-role">{item.author?.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Controls Bar */}
                    {rawItems.length > 1 && (
                        <div className="commitment-slider-controls">
                            <div className="commitment-counter">
                                <span className="counter-current">
                                    {String(activeIndex + 1).padStart(2, "0")}
                                </span>
                                <span className="counter-sep">/</span>
                                <span className="counter-total">
                                    {String(rawItems.length).padStart(2, "0")}
                                </span>
                            </div>

                            <div className="commitment-slider-pagination"></div>

                            <div className="commitment-nav-buttons">
                                <button
                                    ref={prevRef}
                                    type="button"
                                    onClick={() => swiperInstance?.slidePrev()}
                                    className="commitment-nav-btn commitment-nav-prev"
                                    aria-label="Previous commitment"
                                >
                                    <i className="fa-regular fa-arrow-left"></i>
                                </button>
                                <button
                                    ref={nextRef}
                                    type="button"
                                    onClick={() => swiperInstance?.slideNext()}
                                    className="commitment-nav-btn commitment-nav-next"
                                    aria-label="Next commitment"
                                >
                                    <i className="fa-regular fa-arrow-right"></i>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ExecutiveCommitment;
