"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { asset } from "@/content/asset";
import { type EventPhoto, photoSrc } from "@/data/events";

/** An event's photographs in even rows. Choosing one opens it large; swipe, use the arrow keys or the buttons to move through the set. */
export function Gallery({ slug, photos }: { slug: string; photos: EventPhoto[] }) {
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const show = (i: number, behavior: ScrollBehavior) => track.current!.scrollTo({ left: i * track.current!.clientWidth, behavior });
  const list = useRef<HTMLUListElement>(null);
  const closing = useRef(false), leaving = useRef(false);
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Moves the large photograph from (or to) its place in the page, while the dark behind it comes up (or clears). */
  const grow = (i: number, back: boolean) => {
    const box = dialog.current!, big = track.current!.children[i].querySelector("img")!, small = list.current!.children[i].querySelector("img")!;
    const a = small.getBoundingClientRect(), b = big.getBoundingClientRect();
    const scale = Math.max(a.width / b.width, a.height / b.height);
    // Trim what the small picture does not show
    const x = Math.max(0, (b.width - a.width / scale) / 2), y = Math.max(0, (b.height - a.height / scale) / 2);
    const away = { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${scale})`, clipPath: `inset(${y}px ${x}px)` };
    const timing: KeyframeAnimationOptions = { duration: back ? 340 : 460, easing: "cubic-bezier(.3, .7, .1, 1)", direction: back ? "reverse" : "normal", fill: "both" };
    const parts = [
      big.animate([away, { transform: "none", clipPath: "inset(0px)" }], { ...timing, easing: back ? "cubic-bezier(.6, 0, .4, 1)" : timing.easing }),
      box.animate([{ backgroundColor: "rgb(0 22 48 / 0)" }, { backgroundColor: "rgb(0 22 48)" }], timing),
      ...[...box.children].slice(1).map((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], timing)),
    ];
    small.style.visibility = "hidden";
    return Promise.allSettled(parts.map((p) => p.finished)).then(() => { small.style.visibility = ""; return () => parts.forEach((p) => p.cancel()); });
  };
  const open = (i: number) => {
    if (closing.current) return;
    flushSync(() => setAt(i));
    // A step of its own in the browser's history, so Back closes the photograph. The page stays where it is on the way back
    history.scrollRestoration = "manual";
    history.pushState({ photograph: true }, "");
    dialog.current!.showModal();
    show(i, "instant");
    if (!still()) grow(i, false).then((clear) => clear());
  };
  const shut = useRef(async () => {});
  shut.current = async () => {
    if (closing.current || !dialog.current?.open) return;
    if (still()) return dialog.current.close();
    closing.current = true;
    list.current!.children[at].scrollIntoView({ block: "nearest", behavior: "instant" });
    const clear = await grow(at, true);
    dialog.current!.close();
    clear();
    closing.current = false;
  };
  /** Closing is always the step back that opening added, once however often it is asked for. */
  const close = () => { if (!leaving.current && !closing.current) { leaving.current = true; history.back(); } };
  useEffect(() => {
    const back = () => { leaving.current = false; if (dialog.current?.open) { history.scrollRestoration = "auto"; shut.current(); } };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  const move = (by: number) => {
    const next = (at + by + photos.length) % photos.length;
    const jump = Math.abs(next - at) > 1;
    show(next, jump || still() ? "instant" : "smooth");
    // From the last to the first there is nothing to slide past, so it fades
    if (jump && !still()) track.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  };

  return (
    <>
      <ul className="gallery" ref={list}>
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
        onClick={(e) => { if (!(e.target as Element).closest("img, button, p")) close(); }}
        onCancel={(e) => { e.preventDefault(); close(); }}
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
              <img src={asset(photoSrc(slug, p.id))} width={p.w} height={p.h} alt={p.alt} style={{ "--r": p.w / p.h, "--full": `${p.w}px`, backgroundImage: `url(${asset(photoSrc(slug, p.id, true))})` } as CSSProperties} loading={Math.abs(i - at) < 2 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
        <p aria-live="polite"><span key={at} className="fresh">{photos[at].alt} <span>{at + 1} of {photos.length}</span></span></p>
        <div className="viewer__bar">
          {photos.length > 1 && <><button type="button" onClick={() => move(-1)}>Previous</button><button type="button" onClick={() => move(1)}>Next</button></>}
          <button type="button" onClick={close}>Close</button>
        </div>
      </dialog>
    </>
  );
}
