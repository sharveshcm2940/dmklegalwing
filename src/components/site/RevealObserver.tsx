"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Drives the site's scroll choreography:
 *  - [data-reveal]            fade/rise (or a variant: "clip", "line", "left", "zoom") when scrolled into view
 *  - [data-stagger]           gives each direct child an increasing --d delay
 *  - [data-count]             counts a number up from zero the first time it is seen
 *  - [data-parallax="0.06"]   drifts gently against the scroll
 * Everything is skipped when the visitor prefers reduced motion.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => {
        const el = child as HTMLElement;
        if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", String(i % 8));
        if (!el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", parent.dataset.stagger || "");
      });
    });

    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]:not([data-counted])"));

    if (reduce || !("IntersectionObserver" in window)) {
      reveal.forEach((e) => e.classList.add("is-visible"));
      return;
    }

    // Prepare counters: remember the final text and start from zero.
    for (const el of counters) {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) continue;
      el.dataset.counted = "pending";
      el.textContent = el.dataset.pad ? "0".padStart(Number(el.dataset.pad), "0") : "0";
    }

    const runCount = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const pad = Number(el.dataset.pad || 0);
      const dur = Math.min(1600, 500 + target * 18);
      const start = performance.now();
      // Animation frames pause in background tabs: make sure the final value always lands.
      const finish = () => {
        el.textContent = pad ? String(target).padStart(pad, "0") : String(target);
        el.dataset.counted = "done";
      };
      window.setTimeout(() => el.dataset.counted !== "done" && finish(), dur + 250);
      const tick = (now: number) => {
        if (el.dataset.counted === "done") return;
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const v = Math.round(target * eased);
        el.textContent = pad ? String(v).padStart(pad, "0") : String(v);
        if (p < 1) requestAnimationFrame(tick);
        else el.dataset.counted = "done";
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.dataset.counted === "pending") runCount(el);
          else el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    reveal.forEach((e) => io.observe(e));
    counters.forEach((e) => io.observe(e));

    // Parallax
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        for (const el of layers) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) continue;
          const f = Number(el.dataset.parallax) || 0.05;
          const offset = (r.top + r.height / 2 - vh / 2) * -f;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
      });
    };
    if (layers.length && window.innerWidth > 760) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
