"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Track = [selector: string, progress: (box: DOMRect, view: number) => number];

/** How far each block has been scrolled through. The styles read it as --p, from 0 to 1. */
const TRACKS: Track[] = [
  [".hero", (b) => -b.top / b.height],
  [".page-header", (b) => -b.top / b.height],
  [".intro", (b, v) => (v * 0.72 - b.top) / b.height],
  [".lineage", (b, v) => (v * 0.7 - b.top) / b.height],
  [".award", (b, v) => (v - b.top) / (v * 0.75)],
  [".closing__photo", (b, v) => (v - b.top) / (v + b.height)],
  [".onward", (b, v) => (v - b.top) / (v + b.height)],
  [".cards > li:first-child .cards__photo", (b, v) => (v - b.top) / (v + b.height)],
];

/**
 * Scroll effects for small screens. Written without CSS scroll timelines, which
 * iPhones only have from Safari 26, so every phone browser shows the same thing.
 */
export function PhoneMotion() {
  const path = usePathname();
  useEffect(() => {
    const phone = matchMedia("(max-width: 900px) and (prefers-reduced-motion: no-preference)");
    let stop = () => {};

    const start = () => {
      stop();
      stop = () => {};
      if (!phone.matches) return;
      const items = TRACKS.flatMap(([selector, progress]) =>
        [...document.querySelectorAll<HTMLElement>(selector)].map((el) => ({ el, progress, p: -1, near: false })));
      let frame = 0, last = 0;

      const draw = (now: number) => {
        frame = 0;
        // By time, not by frame, so slow and fast screens feel the same
        const give = 1 - Math.exp(-Math.min(now - last, 100) / 45);
        last = now;
        const view = innerHeight;
        // Measure everything first, then write, so the browser lays the page out once
        const goals = items.map((i) => (i.near ? Math.min(1, Math.max(0, i.progress(i.el.getBoundingClientRect(), view))) : i.p));
        let moving = false;
        items.forEach((i, n) => {
          if (goals[n] === i.p) return;
          // Follow the finger with a little give
          const gap = goals[n] - i.p;
          i.p = i.p < 0 || Math.abs(gap) < 0.001 ? goals[n] : i.p + gap * give;
          i.el.style.setProperty("--p", i.p.toFixed(4));
          moving ||= i.p !== goals[n];
        });
        if (moving) frame = requestAnimationFrame(draw);
      };
      const later = () => { frame ||= requestAnimationFrame(draw); };
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((e) => { items.find((i) => i.el === e.target)!.near = e.isIntersecting; });
        later();
      }, { rootMargin: "20% 0px" });
      items.forEach((i) => seen.observe(i.el));

      addEventListener("scroll", later, { passive: true });
      addEventListener("resize", later);
      stop = () => {
        cancelAnimationFrame(frame);
        seen.disconnect();
        removeEventListener("scroll", later);
        removeEventListener("resize", later);
        items.forEach((i) => i.el.style.removeProperty("--p"));
      };
    };

    start();
    phone.addEventListener("change", start);
    return () => { phone.removeEventListener("change", start); stop(); };
  }, [path]);
  return null;
}
