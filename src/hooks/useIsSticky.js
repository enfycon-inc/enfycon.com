"use client";

import { useEffect, useState } from "react";
const useIsSticky = isStickyHeader => {
	const [isSticky, setIsSticky] = useState(false);

	// sticky header related
	useEffect(() => {
		let lastScrollTop = 0;
		let ticking = false;

		const handleScroll = () => {
			if (!ticking) {
				window.requestAnimationFrame(() => {
					const st = window.scrollY;
					if (st > 500) {
						if (st > lastScrollTop) {
							// Scrolling down → remove sticky
							setIsSticky((prev) => (prev ? false : prev));
						} else {
							// Scrolling up → add sticky
							setIsSticky((prev) => (!prev ? true : prev));
						}
					} else {
						// Reset when near top
						setIsSticky((prev) => (prev ? false : prev));
					}

					lastScrollTop = st;
					ticking = false;
				});
				ticking = true;
			}
		};

		if (isStickyHeader) {
			handleScroll();
			window.addEventListener("scroll", handleScroll, { passive: true });
		}

		return () => {
			if (isStickyHeader) {
				window.removeEventListener("scroll", handleScroll);
			}
		};
	}, [isStickyHeader]);
	return isSticky;
};

export default useIsSticky;
