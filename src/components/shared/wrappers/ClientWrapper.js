"use client";
import animateInvertText from "@/libs/animateInvertText";
import arrangeAnim from "@/libs/arrangeAnim";
import arrangeAnim2 from "@/libs/arrangeAnim2";
import fadeInRightOnScrollAnim from "@/libs/fadeInRightOnScrollAnim";
import { useGSAP } from "@/libs/gsap.config";
import initSmoothScroller from "@/libs/initSmoothScroller";
import onePageNavAnim from "@/libs/onePageNavAnim";
import progressBar from "@/libs/progressBar";
import sidebarSticky from "@/libs/sidebarSticky";
import smoothScrollToTop from "@/libs/smoothScrollToTop";
import textReavealAnim from "@/libs/textReavealAnim";
import titleAnim from "@/libs/titleAnim";
import titleAnim2 from "@/libs/titleAnim2";
import titleAnim3 from "@/libs/titleAnim3";
import tjImageParallex from "@/libs/tjImageParallex";
import tjLeftSwipeAnimation from "@/libs/tjLeftSwipeAnimation";
import tjMagicCursorAnimation from "@/libs/tjMagicCursorAnimation";
import tjProgressAnimation from "@/libs/tjProgressAnimation";
import tjRightSwipeAnimation from "@/libs/tjRightSwipeAnimation";
import tjScrollSlider from "@/libs/tjScrollSlider";
import tjStackAnimation from "@/libs/tjStackAnimation";
import tjStackAnimation2 from "@/libs/tjStackAnimation2";
import tjStackAnimation3 from "@/libs/tjStackAnimation3";
import tjZoomInScroll from "@/libs/tjZoomInScroll";
import { useEffect } from "react";
const ClientWrapper = ({ disableWow = false }) => {
	useEffect(() => {
		if (typeof window !== "undefined") {
			// Prevent React crashes from external DOM modifications (e.g. browser extensions, Google Translate, HMR)
			if (!window.__DOM_REMOVECAL_PATCHED__) {
				window.__DOM_REMOVECAL_PATCHED__ = true;
				const originalRemoveChild = Node.prototype.removeChild;
				Node.prototype.removeChild = function (child) {
					if (child.parentNode !== this) {
						return child;
					}
					return originalRemoveChild.call(this, child);
				};

				const originalInsertBefore = Node.prototype.insertBefore;
				Node.prototype.insertBefore = function (newNode, referenceNode) {
					if (referenceNode && referenceNode.parentNode !== this) {
						return newNode;
					}
					return originalInsertBefore.call(this, newNode, referenceNode);
				};
			}

			const originalWarn = console.warn;
			console.warn = (...args) => {
				const msg = typeof args[0] === "string" ? args[0] : "";
				if (msg.includes("Swiper Loop Warning")) return;
				if (msg.includes("has either width or height modified, but not the other")) return;
				if (msg.includes("was not released within 5000ms")) return;
				originalWarn(...args);
			};
		}
		if (!disableWow) {
			import("wow.js").then(({ default: WOW }) => {
				new WOW().init();
			});
		}
		const cleanupHashScroll = smoothScrollToTop();
		const cleanup = tjMagicCursorAnimation();
		return () => {
			if (cleanup) cleanup();
			if (cleanupHashScroll) cleanupHashScroll();
		};
	}, [disableWow]);
	useGSAP((context, contextSafe) => {
		const cleanupSmoother = initSmoothScroller();
		tjRightSwipeAnimation();
		tjLeftSwipeAnimation();
		titleAnim();
		titleAnim2();
		titleAnim3();
		textReavealAnim();
		sidebarSticky();
		arrangeAnim();
		arrangeAnim2();
		animateInvertText();
		fadeInRightOnScrollAnim();
		onePageNavAnim(contextSafe);
		progressBar();
		tjStackAnimation();
		tjScrollSlider();
		tjStackAnimation2();
		tjImageParallex();
		tjProgressAnimation();
		tjZoomInScroll();
		tjStackAnimation3();

		return () => {
			if (cleanupSmoother) cleanupSmoother();
		};
	});
	return null;
};

export default ClientWrapper;
