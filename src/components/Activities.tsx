"use client";

import { useEffect, useRef, useState } from "react";
import { programmes } from "@/content/site";

// One picture per activity, in the order of `programmes`
const pictures = [
  [".............", ".###########.", "#...........#", "#.#######...#", "#...........#", "#.####.####.#", "#...........#", ".###########.", "...###.......", "..##.........", ".#..........."],
  ["#############", "#.#.#.......#", "#############", "#...........#", "#.##........#", "#..##.......#", "#...##......#", "#..##.......#", "#.##..#####.#", "#...........#", "#############"],
  ["..#########..", "#############", "#.#########.#", "#.#########.#", ".###########.", "...#######...", "....#####....", "......#......", "......#......", "....#####....", "...#######..."],
  ["....#####....", "....#...#....", "#############", "#...........#", "#...........#", "#####.#.#####", "#...#####...#", "#...........#", "#...........#", "#############", "............."],
];
const COLS = 17, ROWS = 17;
const isLit = (p: string[], i: number) => p[Math.floor(i / COLS) - 3]?.[(i % COLS) - 2] === "#";

/** What the chapter organises, with a wall of windows that draws whichever activity is being read. */
export function Activities() {
  const [now, setNow] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const read = () => {
      const { top, height } = root.current!.getBoundingClientRect();
      const t = (innerHeight * 0.62 - top) / height;
      setNow(Math.max(0, Math.min(programmes.length - 1, Math.floor(t * programmes.length))));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, []);

  return (
    <section className="activities" ref={root}>
      <div className="activities__wall" aria-hidden="true">
        <svg viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`}>
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <rect key={i} x={(i % COLS) * 20 + 2} y={Math.floor(i / COLS) * 20 + 2} width="16" height="16" data-lit={isLit(pictures[now], i) || undefined} style={{ transitionDelay: `${(i * 37) % 320}ms` }} />
          ))}
        </svg>
      </div>
      <ul>
        {programmes.map((p, i) => (
          <li key={p.title} data-now={i === now || undefined} onPointerEnter={() => setNow(i)}><h3>{p.title}</h3><p>{p.text}</p></li>
        ))}
      </ul>
    </section>
  );
}
