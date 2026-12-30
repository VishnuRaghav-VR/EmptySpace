import { useEffect } from "react";

/**
 * Scroll-linked reveal for every [data-reveal] element.
 * Elements rise in as they enter the viewport and reset once they leave,
 * so scrolling back up replays the animation. Re-runs whenever `key`
 * changes so async lists and route changes are picked up.
 */
export default function useReveal(key = "static") {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);
}
