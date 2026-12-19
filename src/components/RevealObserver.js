"use client";
/**
 * Subtle fade-in for anything with the attribute data-reveal.
 *
 * Uses IntersectionObserver (the browser tells us when an element scrolls into
 * view) instead of listening to every scroll event, so it costs almost nothing
 * on phones. Each element animates once, then is left alone.
 * People who turn on "Reduce motion" in their phone settings see no animation.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealObserver() {
  const pathname = usePathname(); // re-run when you navigate to another page

  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
