import React from "react";
import HeroSliderV2 from "./HeroSliderV2";
import { heroSlides } from "@/data/hero";

const Hero2V2 = () => {
	return (
		<section className="tj-slider-section">
			<HeroSliderV2 slides={heroSlides} />
		</section>
	);
};

export default Hero2V2;
