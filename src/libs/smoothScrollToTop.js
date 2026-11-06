import { ScrollSmoother } from "@/libs/gsap.config";

const smoothScrollToTop = () => {
  const handleHashClick = (event) => {
    if (event.defaultPrevented) return;

    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    event.preventDefault();

    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);
    const smoother = ScrollSmoother.get();

    if (targetElement) {
      if (smoother) {
        smoother.scrollTo(targetElement, true, "top 100");
      } else {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (href === "#top" || href === "#page-top") {
      if (smoother) {
        smoother.scrollTo(0, true);
      } else {
        window.scroll({ top: 0, left: 0, behavior: "smooth" });
      }
    }
  };

  document.addEventListener("click", handleHashClick);

  const handleInitialHash = () => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (!hash || hash === "#") return;

    const baseId = hash.split("-")[0];
    const targetElement = document.querySelector(hash) || document.querySelector(baseId);
    if (!targetElement) return;

    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(targetElement, false, "top 80");
      return;
    }

    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  setTimeout(handleInitialHash, 200);
  setTimeout(handleInitialHash, 600);
  setTimeout(handleInitialHash, 1200);

  return () => {
    document.removeEventListener("click", handleHashClick);
  };
};

export default smoothScrollToTop;
