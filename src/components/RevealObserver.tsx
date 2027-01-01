"use client";

import { useEffect } from "react";

/**
 * Ultra-light progressive scroll reveal (~300 bytes runtime).
 * Elements render fully visible without JavaScript (great for SEO & AI crawlers),
 * then gently lift into view when JS activates.
 */
export function RevealObserver() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.documentElement.classList.add("js-reveal");
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    items.forEach((el) => observer.observe(el));

    // Ensure above-the-fold items never linger invisible on fast jumps
    const safetyTimer = window.setTimeout(() => {
      items.forEach((el) => el.classList.add("is-visible"));
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return null;
}
