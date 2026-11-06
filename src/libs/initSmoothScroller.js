import { gsap, ScrollSmoother, ScrollTrigger } from "@/libs/gsap.config";

const initSmoothScroller = () => {
	if (typeof window === "undefined") return;

	// Expose ScrollSmoother on window for components (like TOCScrollHandler)
	window.ScrollSmoother = ScrollSmoother;

	const wrapper = document.querySelector("#smooth-wrapper");
	const content = document.querySelector("#smooth-content");
	if (!wrapper || !content) return () => {};

	// 1. Cleanly kill any existing instance first
	const existingSmoother = ScrollSmoother.get();
	if (existingSmoother) {
		existingSmoother.kill();
	}

	gsap.config({
		nullTargetWarn: false,
	});

	// Mobile screen check:
	// Only disable ScrollSmoother on mobile viewports (< 992px).
	// On desktop (>= 992px), enable ScrollSmoother even if device has touch capability (e.g. touchscreen laptops).
	const isMobile = window.innerWidth < 992;
	if (isMobile) {
		ScrollTrigger.refresh();
		return () => {};
	}

	// 2. Initialize desktop smooth scroller with optimal responsive parameters (matching live enfycon.com)
	const smoother = ScrollSmoother.create({
		content: content,
		wrapper: wrapper,
		smooth: 1.1,
		effects: true,
		smoothTouch: 0.1,
		ignoreMobileResize: true,
		autoResize: false, // Critical: Disable GSAP's internal ResizeObserver which measures _maxScroll(wrapper) as 0 and resets scrollTop to 0 whenever content height changes!
	});

	// 3. Keep scroll height synchronized when dynamic content or images load
	let resizeObserver = null;
	let refreshDebounce = null;
	let lastHeight = content.scrollHeight;

	if (typeof ResizeObserver !== "undefined") {
		resizeObserver = new ResizeObserver((entries) => {
			const newHeight = entries[0]?.contentRect?.height || content.scrollHeight;
			// Only refresh if height significantly changes (e.g. accordion open, dynamic list loaded)
			if (Math.abs(newHeight - lastHeight) > 50) {
				lastHeight = newHeight;
				if (refreshDebounce) clearTimeout(refreshDebounce);
				refreshDebounce = setTimeout(() => {
					ScrollTrigger.refresh();
				}, 300);
			}
		});
		resizeObserver.observe(content);
	}

	// 4. Initial refreshes for layout settling
	requestAnimationFrame(() => {
		ScrollTrigger.refresh();
	});
	const timer1 = setTimeout(() => ScrollTrigger.refresh(), 400);

	// Return cleanup function
	return () => {
		if (refreshDebounce) clearTimeout(refreshDebounce);
		if (resizeObserver) {
			resizeObserver.disconnect();
		}
		clearTimeout(timer1);
		const s = ScrollSmoother.get();
		if (s) {
			s.kill();
		}
	};
};

export default initSmoothScroller;
