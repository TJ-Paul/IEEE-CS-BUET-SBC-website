"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PlayIcon } from "@/components/PlayIcon";
import { useHold } from "@/components/useHold";

import { words } from "@/content/words";
import type { Lang } from "@/data/events";

export type Headline = { href: string; title: string; when: string };

/** Event headlines that run across the page like a news line. Pointing at it, touching it or the button holds it still. */
export function Ticker({ label, items, lang }: { label: string; lang: Lang; items: Headline[] }) {
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const line = useRef<HTMLDivElement>(null);
  useHold(line, "news", paused || touched);
  const free = () => setTouched(false);
  return (
    <aside className="ticker" aria-labelledby="ticker-title">
      <h2 id="ticker-title">{label}</h2>
      {/* Tabbing to a headline scrolls it into view, so go back to the start afterwards */}
      <div className="ticker__line" ref={line} onPointerEnter={() => setTouched(true)} onPointerLeave={free} onPointerCancel={free} onBlur={(e) => { e.currentTarget.scrollLeft = 0; }}>
        <div className="ticker__track">
          {/* The second set follows the first so the line never shows a gap */}
          {[0, 1].map((set) => (
            <ul key={set} aria-hidden={set === 1 || undefined}>
              {items.map((e) => <li key={e.href}><Link href={e.href} tabIndex={set ? -1 : undefined}><strong>{e.title}</strong> <span>{e.when}</span></Link></li>)}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" aria-label={paused ? words[lang].playNews : words[lang].pauseNews} onClick={() => setPaused(!paused)}>
        <PlayIcon paused={paused} />
      </button>
    </aside>
  );
}
