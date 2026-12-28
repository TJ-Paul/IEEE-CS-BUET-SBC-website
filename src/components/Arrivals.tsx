"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const BLOCKS = ".section > .wrap > h2, .section__head, .split > *, .award > *, .honours[data-row] > li, .cards > li, .scenes > li, .teams h3, .groups h3, .person, .gallery > li, .listing > li, .panels, .activities li, .closing__panel > *, .onward .wrap > *, .pager > a, .table";

/**
 * Brings each block in from a blur the first time it is scrolled to. Only blocks below the
 * screen are ever hidden, so the page is complete without JavaScript and nothing flickers on load.
 */
export function Arrivals() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = [...document.querySelectorAll<HTMLElement>(`#main :is(${BLOCKS})`)];
    const waiting = all.filter((el) => el.getBoundingClientRect().top > innerHeight && !el.parentElement!.closest(`:is(${BLOCKS})`));
    const done = (e: AnimationEvent) => { if (e.animationName === "arrive" || e.animationName === "rise") (e.currentTarget as HTMLElement).removeAttribute("data-arrive"); };
    const seen = new IntersectionObserver((entries) => {
      // Blocks that come into view together follow one another; any jumped past count as reached
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        seen.unobserve(el);
        el.style.setProperty("--wait", `${Math.min(i, 6) * 80}ms`);
        el.addEventListener("animationend", done);
        el.dataset.arrive = "now";
      });
    }, { rootMargin: "100000px 0px -5% 0px" });
    waiting.forEach((el) => { el.dataset.arrive = "wait"; seen.observe(el); });
    return () => { seen.disconnect(); waiting.forEach((el) => { el.removeAttribute("data-arrive"); el.removeEventListener("animationend", done); }); };
  }, [path]);
  return null;
}
