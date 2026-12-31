"use client";

import { useEffect, useRef, useState } from "react";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";

// One picture per activity, in the order of `programmes`
const pictures = [
  [".............", ".###########.", "#...........#", "#.#######...#", "#...........#", "#.####.####.#", "#...........#", ".###########.", "...###.......", "..##.........", ".#..........."],
  ["#############", "#.#.#.......#", "#############", "#...........#", "#.##........#", "#..##.......#", "#...##......#", "#..##.......#", "#.##..#####.#", "#...........#", "#############"],
  ["..#########..", "#############", "#.#########.#", "#.#########.#", ".###########.", "...#######...", "....#####....", "......#......", "......#......", "....#####....", "...#######..."],
  ["....#####....", "....#...#....", "#############", "#...........#", "#...........#", "#####.#.#####", "#...#####...#", "#...........#", "#...........#", "#############", "............."],
];
const COLS = 17, ROWS = 17;
const isLit = (p: string[], i: number) => p[Math.floor(i / COLS) - 3]?.[(i % COLS) - 2] === "#";

const TURN = 6000;

/**
 * What the chapter organises, with a wall of windows that draws whichever activity is being read.
 * On small screens it all fits one screen: the wall takes turns by itself until it is swiped or a small picture is tapped.
 */
export function Activities({ lang }: { lang: Lang }) {
  const { programmes } = words[lang];
  const [now, setNow] = useState(0);
  const [auto, setAuto] = useState(false);
  const touched = useRef(false);
  const from = useRef({ x: 0, y: 0 });
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const phone = matchMedia("(max-width: 900px)");
    const read = () => {
      if (phone.matches || !root.current) return;
      const { top, height } = root.current.getBoundingClientRect();
      const t = (innerHeight * 0.62 - top) / height;
      setNow(Math.max(0, Math.min(pictures.length - 1, Math.floor(t * pictures.length))));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    const seen = new IntersectionObserver(([e]) => {
      setAuto(e.isIntersecting && !touched.current && phone.matches && !matchMedia("(prefers-reduced-motion: reduce)").matches);
    }, { threshold: 0.5 });
    seen.observe(root.current!);
    return () => { removeEventListener("scroll", read); seen.disconnect(); };
  }, []);

  useEffect(() => {
    if (!auto) return;
    const turn = setTimeout(() => setNow((now + 1) % pictures.length), TURN);
    return () => clearTimeout(turn);
  }, [auto, now]);

  const choose = (i: number) => {
    touched.current = true;
    setAuto(false);
    setNow((i + programmes.length) % programmes.length);
  };

  return (
    <section
      className="activities"
      ref={root}
      onTouchStart={(e) => { from.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={(e) => {
        const x = e.changedTouches[0].clientX - from.current.x, y = e.changedTouches[0].clientY - from.current.y;
        if (innerWidth <= 900 && Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) choose(now + (x < 0 ? 1 : -1));
      }}
    >
      <div className="activities__wall" aria-hidden="true">
        <svg viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`}>
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <rect key={i} x={(i % COLS) * 20 + 2} y={Math.floor(i / COLS) * 20 + 2} width="16" height="16" data-lit={isLit(pictures[now], i) || undefined} style={{ transitionDelay: `${(i * 37) % 320}ms` }} />
          ))}
        </svg>
      </div>
      <ul>
        {programmes.map((p, i) => (
          <li key={p.title} data-now={i === now || undefined} onPointerEnter={(e) => { if (e.pointerType === "mouse") setNow(i); }}><h3>{p.title}</h3><p>{p.text}</p></li>
        ))}
      </ul>
      <div className="activities__picks" data-auto={auto || undefined}>
        {programmes.map((p, i) => (
          <button key={p.title} type="button" aria-label={p.title} aria-pressed={i === now} onClick={() => choose(i)}>
            <svg viewBox="0 0 130 110" aria-hidden="true">
              {pictures[i].flatMap((line, y) => [...line].map((c, x) => c === "#" && <rect key={`${x} ${y}`} x={x * 10 + 1} y={y * 10 + 1} width="8" height="8" />))}
            </svg>
          </button>
        ))}
      </div>
    </section>
  );
}
