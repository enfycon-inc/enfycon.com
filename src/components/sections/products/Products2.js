"use client";
import PortfolioCard2 from "@/components/shared/cards/PortfolioCard2";
import { productsData } from "@/data/productsData";
import { isProductVisible } from "@/config/siteConfig";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Products2 = () => {
	// Map productsData to PortfolioCard2 format
	const activeProducts = productsData
		.filter(isProductVisible)
		.map((product) => ({
			id: product.id,
			title: product.title,
			img2: product.image,
			category: product.category,
			shortDesc: product.tagline,
			link: `/products/${product.id}`
		}));

	// Ensure sufficient slides for smooth Swiper infinite loop without loop warnings
	let sliderProducts = activeProducts;
	if (activeProducts.length > 0 && activeProducts.length < 8) {
		const repeatCount = Math.ceil(8 / activeProducts.length);
		sliderProducts = Array.from({ length: repeatCount }, () => activeProducts).flat();
	}

	return (
		<section className="tj-project-section-2 section-gap">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="sec-heading style-2 text-center">
							<span className="sub-title">
								Our Products
							</span>
							<h2 className="sec-title">
								Breaking Boundaries, Building <span>Dreams.</span>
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
								loopAdditionalSlides={2}
								speed={1000}
								centeredSlides={true}
								autoplay={{
									delay: 3500,
									disableOnInteraction: false,
									pauseOnMouseEnter: true,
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
								{sliderProducts?.length
									? sliderProducts.map((product, idx) => (
										<SwiperSlide key={`${product.id}-${idx}`}>
											<PortfolioCard2 portfolio={product} />
										</SwiperSlide>
									))
									: ""}
								<div className="swiper-pagination-area"></div>
							</Swiper>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Products2;
