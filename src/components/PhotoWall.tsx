"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useRef, useState } from "react";
import { PlayIcon } from "@/components/PlayIcon";
import { useHold } from "@/components/useHold";
import { asset } from "@/content/asset";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";

export type WallPhoto = { href: string; title: string; src: string };

const COLUMNS = 4;

/**
 * Event photographs in columns that glide without end, each against its neighbour. Pointing at the wall, or
 * the button, holds it still. The list below holds the same links, so these are left out for screen readers and the Tab key.
 */
export function PhotoWall({ photos, lang }: { photos: WallPhoto[]; lang: Lang }) {
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  const wall = useRef<HTMLDivElement>(null);
  useHold(wall, "wall-loop", paused || over);
  return (
    <>
      <div className="wall" ref={wall} aria-hidden="true" onPointerEnter={(e) => setOver(e.pointerType === "mouse")} onPointerLeave={() => setOver(false)}>
        {Array.from({ length: COLUMNS }, (_, c) => (
          <div key={c} style={{ "--c": c } as CSSProperties}>
            <div className="wall__track">
              {/* The second set follows the first so the column never shows a gap */}
              {[0, 1].map((set) => photos.filter((_, i) => i % COLUMNS === c).map((p) => (
                <Link key={set + p.href} href={p.href} tabIndex={-1}>
                  <Image src={asset(p.src)} alt="" fill loading="eager" sizes="(max-width: 900px) 40vw, 18vw" />
                  <span>{p.title}</span>
                </Link>
              )))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="wall__pause" aria-label={paused ? words[lang].playPhotos : words[lang].pausePhotos} onClick={() => setPaused(!paused)}>
        <PlayIcon paused={paused} />
      </button>
    </>
  );
}
