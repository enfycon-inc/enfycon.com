import { gsap, ScrollSmoother, ScrollTrigger } from "@/libs/gsap.config";

const initSmoothScroller = () => {
	if (typeof window === "undefined") return;

	const wrapper = document.querySelector("#smooth-wrapper");
	const content = document.querySelector("#smooth-content");
	if (!wrapper || !content) return;

	// 1. Cleanly kill any existing instance to prevent conflicting scrollers
	const existingSmoother = ScrollSmoother.get();
	if (existingSmoother) {
		existingSmoother.kill();
	}

	gsap.config({
		nullTargetWarn: false,
	});

	// 2. Initialize smooth scroller with optimal responsive parameters
	const smoother = ScrollSmoother.create({
		content: content,
		wrapper: wrapper,
		smooth: 1.1,
		effects: true,
		smoothTouch: 0.1,
		ignoreMobileResize: true,
	});

	// 3. Keep scroll height synchronized when images or dynamic content load
	let resizeObserver = null;
	if (typeof ResizeObserver !== "undefined") {
		resizeObserver = new ResizeObserver(() => {
			ScrollTrigger.refresh();
		});
		resizeObserver.observe(content);
	}

	// 4. Initial refreshes for layout settling
	requestAnimationFrame(() => {
		ScrollTrigger.refresh();
	});
	const timer1 = setTimeout(() => ScrollTrigger.refresh(), 300);
	const timer2 = setTimeout(() => ScrollTrigger.refresh(), 1000);

	// Return cleanup function
	return () => {
		if (resizeObserver) {
			resizeObserver.disconnect();
		}
		clearTimeout(timer1);
		clearTimeout(timer2);
		const s = ScrollSmoother.get();
		if (s) {
			s.kill();
		}
	};
};

export default initSmoothScroller;
