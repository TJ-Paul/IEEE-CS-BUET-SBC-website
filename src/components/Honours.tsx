"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Award } from "@/content/site";
import { words } from "@/content/words";
import { digits, type Lang } from "@/data/events";

const BRIEF = 5;

/** Awards by year. `brief` shows only the first five on phones until the rest are asked for. */
export function Honours({ awards, row, brief, lang = "en" }: { awards: Award[]; lang?: Lang; row?: boolean; brief?: boolean }) {
  const [all, setAll] = useState(false);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const short = brief && awards.length > BRIEF && !all;

  // The list opens downwards and the new awards follow one another in
  const show = () => {
    const el = box.current!, from = el.offsetHeight;
    flushSync(() => setAll(true));
    const added = [...el.querySelectorAll<HTMLElement>("li")].slice(BRIEF);
    added[0].tabIndex = -1;
    added[0].focus({ preventScroll: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const easing = "cubic-bezier(.2, .7, .2, 1)";
    el.animate([{ height: `${from}px`, overflow: "clip" }, { height: `${el.offsetHeight}px`, overflow: "clip" }], { duration: 650, easing });
    added.forEach((li, i) => li.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: 500, delay: i * 60, easing, fill: "backwards" }));
  };

  return (
    <div ref={box}>
      <ul className="honours" id={id} data-row={row || undefined} data-brief={short || undefined}>
        {awards.map((a) => <li key={a.year + a.title + a.by}><span>{digits(a.year, lang)}</span><div lang="en"><h3>{a.title}</h3><p>{a.by}</p></div></li>)}
      </ul>
      {short && <button type="button" className="btn btn--line honours__all" aria-controls={id} onClick={show}>{words[lang].showAllAwards(digits(awards.length, lang))}</button>}
    </div>
  );
}
