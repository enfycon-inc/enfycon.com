"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import BlogCard2 from "@/components/shared/cards/BlogCard2";

const BlogSlider = ({ blogs }) => {
    const rawBlogs = blogs || [];
    const shouldLoop = rawBlogs.length > 2;
    // Duplicate slides if fewer than 5 so loop mode always has enough items for slidesPerView: 2
    const displayBlogs = rawBlogs.length > 0 && rawBlogs.length < 5 ? [...rawBlogs, ...rawBlogs] : rawBlogs;

    return (
        <Swiper
            slidesPerView={1}
            spaceBetween={15}
            loop={shouldLoop}
            speed={1500}
            loopAdditionalSlides={shouldLoop ? 1 : 0}
            autoplay={{
                delay: 5000,
            }}
            pagination={{
                el: ".swiper-pagination-area",
                clickable: true,
            }}
            navigation={{ nextEl: ".slider-next", prevEl: ".slider-prev" }}
            breakpoints={{
                768: {
                    spaceBetween: 20,
                    slidesPerView: 1,
                },
                992: {
                    spaceBetween: 20,
                    slidesPerView: 2,
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
            }}
            modules={[Pagination, Autoplay, Navigation]}
            className="blog-slider"
        >
            {displayBlogs?.length
                ? displayBlogs.map((blog, idx) => (
                    <SwiperSlide key={idx}>
                        <BlogCard2 blog={blog} idx={idx} />
                    </SwiperSlide>
                ))
                : ""}
            <div className="swiper-pagination-area"></div>
        </Swiper>
    );
};

export default BlogSlider;
