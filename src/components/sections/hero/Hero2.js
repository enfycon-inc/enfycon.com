import Link from "next/link";
import { heroSlides } from "@/data/hero";
import HeroSlider from "./HeroSlider";

const Hero2 = () => {
	return (
		<section className="tj-slider-section">
			<HeroSlider slides={heroSlides} />
		</section>
	);
};

export default Hero2;
