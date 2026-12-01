import { useEffect } from "react";

// Fades in elements marked with data-reveal as they scroll into view.
// Only elements that start below the fold are hidden, and only once this
// effect runs, so prerendered content is never blank (no JS, slow JS,
// crawlers, reduced motion).
export function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return undefined;

    const fold = window.innerHeight;
    const pending = Array.from(document.querySelectorAll("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top > fold
    );
    pending.forEach((el) => el.classList.add("reveal-pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    pending.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);
}
