"use client";

import { useEffect, useRef, useState } from "react";

/** Links to the parts of a long page. On phones it stays at the top, in one row to swipe, and marks the part being read. */
export function JumpNav({ label, items, phoneOnly }: { label: string; items: { id: string; label: string }[]; phoneOnly?: boolean }) {
  const [now, setNow] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const parts = [...list.current!.querySelectorAll("a")].map((a) => document.getElementById(a.hash.slice(1))!);
    let frame = 0;
    const follow = () => {
      frame = 0;
      setNow(parts.filter((p) => p.getBoundingClientRect().top <= innerHeight * 0.3).at(-1)?.id ?? "");
    };
    const later = () => { frame ||= requestAnimationFrame(follow); };
    follow();
    addEventListener("scroll", later, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", later); };
  }, []);

  // Keep the marked link in view within the row
  useEffect(() => {
    const row = list.current!, link = row.querySelector<HTMLElement>("[aria-current]");
    row.scrollTo({ left: link ? link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2 : 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [now]);

  return (
    <nav className="years" data-phone={phoneOnly || undefined} aria-label={label}>
      <ul className="wrap" ref={list}>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={now === i.id ? "location" : undefined}>{i.label}</a></li>)}</ul>
    </nav>
  );
}
