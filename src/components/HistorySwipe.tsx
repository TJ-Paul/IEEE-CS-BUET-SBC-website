"use client";

import { useRef, useState, type CSSProperties } from "react";
import { asset } from "@/content/asset";
import { history as entries } from "@/content/history";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";
import { useCarousel } from "./useCarousel";

/** The history on small screens: one card a year to swipe through without end, under a line of years that fills as it goes. */
export function HistorySwipe({ lang }: { lang: Lang }) {
  const history = entries[lang];
  const [now, setNow] = useState(0);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const last = entries.en.length - 1;
  const go = useCarousel(track, {
    loop: true,
    onMove: (at) => {
      const n = entries.en.length, year = ((at % n) + n) % n;
      // Between the last year and the first the line empties again
      root.current!.style.setProperty("--t", `${year <= last ? year / last : n - year}`);
      setNow(Math.round(year) % n);
    },
  });

  return (
    <section className="ages" ref={root} aria-labelledby="ages-title">
      <div className="wrap">
        <h2 id="ages-title">{words[lang].historyTitle}</h2>
        <div className="ages__years" role="group" aria-label={words[lang].goToYear} style={{ "--n": history.length } as CSSProperties}>
          {history.map((h, i) => <button key={h.year} type="button" aria-current={i === now || undefined} data-past={i <= now || undefined} onClick={() => go(i)}>{h.year}</button>)}
        </div>
      </div>
      <ol className="ages__track" ref={track}>
        {history.map((h, i) => (
          <li key={h.year} style={{ "--i": i } as CSSProperties}>
            <figure>
              <div className="ages__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(h.photo.src)} alt={h.photo.alt} loading="lazy" decoding="async" style={{ objectPosition: h.photo.position }} />
                <h3>{h.year}</h3>
              </div>
              <figcaption>{h.photo.caption}</figcaption>
            </figure>
            <p className="ages__text">{h.text}</p>
            <p>{h.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
