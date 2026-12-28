"use client";

import { type CSSProperties, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { type EventPhoto, photoSrc } from "@/content/photos";

/** An event's photographs in even rows. Choosing one opens it large; swipe, use the arrow keys or the buttons to move through the set. */
export function Gallery({ slug, photos }: { slug: string; photos: EventPhoto[] }) {
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const show = (i: number, behavior: ScrollBehavior) => track.current!.scrollTo({ left: i * track.current!.clientWidth, behavior });
  const open = (i: number) => { setAt(i); dialog.current!.showModal(); show(i, "instant"); };
  const move = (by: number) => {
    const next = (at + by + photos.length) % photos.length;
    const jump = Math.abs(next - at) > 1 || matchMedia("(prefers-reduced-motion: reduce)").matches;
    show(next, jump ? "instant" : "smooth");
  };

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={p.id} style={{ "--r": p.w / p.h } as CSSProperties}>
            <button type="button" onClick={() => open(i)}>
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
        onClick={(e) => { if (!(e.target as Element).closest("img, button, p")) e.currentTarget.close(); }}
        onKeyDown={(e) => {
          const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (by) { e.preventDefault(); move(by); }
        }}
      >
        <div
          className="viewer__track"
          ref={track}
          tabIndex={-1}
          onScroll={(e) => { const { scrollLeft, clientWidth } = e.currentTarget; if (clientWidth) setAt(Math.round(scrollLeft / clientWidth)); }}
        >
          {photos.map((p, i) => (
            <div key={p.id} aria-hidden={i !== at}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(photoSrc(slug, p.id))} width={p.w} height={p.h} alt={p.alt} loading={Math.abs(i - at) < 2 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
        <p aria-live="polite">{photos[at].alt} <span>{at + 1} of {photos.length}</span></p>
        <div className="viewer__bar">
          {photos.length > 1 && <><button type="button" onClick={() => move(-1)}>Previous</button><button type="button" onClick={() => move(1)}>Next</button></>}
          <button type="button" onClick={() => dialog.current!.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
