"use client";

import { type CSSProperties, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { type EventPhoto, photoSrc } from "@/content/photos";

/** An event's photographs in even rows. Choosing one opens it large, with arrows to move through the set. */
export function Gallery({ slug, photos }: { slug: string; photos: EventPhoto[] }) {
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = (by: number) => setAt((n) => (n + by + photos.length) % photos.length);
  const shown = photos[at];

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.id} style={{ "--r": p.w / p.h } as CSSProperties}>
            <button type="button" onClick={() => { setAt(i); dialog.current!.showModal(); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(photoSrc(slug, p.id, true))} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        data-lenis-prevent
        aria-label="Photographs"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
      >
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={shown.id} src={asset(photoSrc(slug, shown.id))} width={shown.w} height={shown.h} alt={shown.alt} loading="lazy" />
          <figcaption aria-live="polite">{shown.alt} <span>{at + 1} of {photos.length}</span></figcaption>
        </figure>
        <div className="viewer__bar">
          {photos.length > 1 && <><button type="button" onClick={() => move(-1)}>Previous</button><button type="button" onClick={() => move(1)}>Next</button></>}
          <button type="button" onClick={() => dialog.current!.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
