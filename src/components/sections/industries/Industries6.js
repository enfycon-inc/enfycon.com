"use client";

import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import IndustryCard6 from "@/components/shared/cards/IndustryCard6";
import { industriesData } from "@/data/industriesData";
import { useCallback, useEffect, useState } from "react";
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Industries6 = () => {
	const industries = industriesData || [];
	const initialDesktopIndex = 0;
	const [currentIndex, setCurrentIndex] = useState(initialDesktopIndex);
	const handleCurrentIndex = useCallback(idx => {
		setCurrentIndex(idx);
	}, []);

	useEffect(() => {
		if (typeof window === "undefined") return;
		const media = window.matchMedia("(max-width: 991px)");
		const update = () => {
			if (!media.matches) {
				setCurrentIndex(initialDesktopIndex);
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
		<section className="h6-project h6-project--light industries-accordion section-gap ">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="heading-wrap-content">
							<div className="sec-heading style-2 style-6">
								<span className="sub-title">
									<i className="tji-box"></i>Industries
								</span>
								<h2 className="sec-title">
									Industries We Serve
								</h2>
							</div>
							<div className="btn-area wow fadeInUp" data-wow-delay=".8s">
								<ButtonPrimary text={"All Industries"} url={"/industries"} />
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div
							className="h6-project-inner h6-project-inner--desktop wow fadeInUp"
							data-wow-delay="0.6s"
						>
							{industries.map((industry, idx) => (
								<IndustryCard6
									key={industry.id || idx}
									industry={industry}
									idx={idx}
									currentIndex={currentIndex}
									handleCurrentIndex={handleCurrentIndex}
								/>
							))}
						</div>
						<div
							className="h6-project-swiper wow fadeInUp"
							data-wow-delay="0.6s"
						>
							<Swiper
								slidesPerView={1}
								spaceBetween={16}
								centeredSlides={false}
								loop={true}
								speed={600}
								autoplay={{
									delay: 3200,
									disableOnInteraction: false,
									pauseOnMouseEnter: true,
								}}
								pagination={{
									clickable: true,
								}}
								grabCursor={true}
								breakpoints={{
									576: {
										slidesPerView: 1.3,
										spaceBetween: 18,
									},
									768: {
										slidesPerView: 2,
										spaceBetween: 20,
									},
								}}
								modules={[Pagination, Autoplay]}
								className="h6-project-swiper__container"
							>
								{industries.map((industry, idx) => (
									<SwiperSlide key={industry.id || idx}>
										<IndustryCard6
											industry={industry}
											idx={idx}
											isSwiper={true}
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
};

export default Industries6;
