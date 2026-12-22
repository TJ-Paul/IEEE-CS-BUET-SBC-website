"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Member } from "@/content/team";
import { Arrow } from "./Arrow";
import { Portrait } from "./Portrait";

/** Drag, swipe, scroll or use the buttons. Native scrolling underneath, so touch and keyboard just work. */
export function LeaderReel({ leaders }: { leaders: Member[] }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [range, setRange] = useState({ first: 1, last: 1, start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const seen = [...el.children].flatMap((c, i) => {
        const r = c.getBoundingClientRect();
        const visible = Math.min(r.right, box.right) - Math.max(r.left, box.left);
        return visible > r.width * 0.6 ? [i + 1] : [];
      });
      setRange({
        first: seen[0] ?? 1,
        last: seen.at(-1) ?? 1,
        start: el.scrollLeft < 4,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4,
      });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const size = new ResizeObserver(measure);
    size.observe(el);
    return () => { el.removeEventListener("scroll", measure); size.disconnect(); };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (el && card) el.scrollBy({ left: dir * card.getBoundingClientRect().width, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const down = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = "";
  };
  const slide = (e: PointerEvent<HTMLUListElement>) => {
    if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const up = (e: PointerEvent<HTMLUListElement>) => {
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
  };

  return (
    <div className="reel">
      <ul className="reel__track" ref={track} tabIndex={0} aria-label="Executive committee, scrolls sideways" onPointerDown={down} onPointerMove={slide} onPointerUp={up} onPointerCancel={up}>
        {leaders.map((m, i) => (
          <li key={m.role} className="leader">
            <div className="rough"><Portrait member={m} index={i} sizes="(max-width: 700px) 80vw, 34vw" /></div>
            <h2 className="display">{m.name[0]}<br />{m.name[1]}</h2>
            <p className="lead">{m.role}</p>
          </li>
        ))}
      </ul>
      <div className="reel__controls">
        <button type="button" onClick={() => move(-1)} disabled={range.start} aria-label="Previous people"><Arrow className="arrow--back" /></button>
        <p className="display display--s">{range.first === range.last ? range.first : `${range.first}–${range.last}`} of {leaders.length}</p>
        <button type="button" onClick={() => move(1)} disabled={range.end} aria-label="Next people"><Arrow /></button>
      </div>
    </div>
  );
}
