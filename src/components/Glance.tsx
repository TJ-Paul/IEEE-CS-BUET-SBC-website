"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { words } from "@/content/words";
import { type ChapterEvent, digits, eventHref, formatDate, formatTime, hasPage, isAhead, type Lang, photoSrc } from "@/data/events";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** On these the events of a month cover the months instead of standing beside them. */
const narrow = () => matchMedia("(max-width: 900px)").matches;
const pad = (i: number) => String(i + 1).padStart(2, "0");
const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  bn: ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"],
};

/** Where the cards of a year lie, from the middle outwards. */
const SPOTS = [0, -1, 1, -2, 2];
/** Pictures for a year: one of each event, photographs before posters, then more photographs if there is room. */
const pictures = (events: ChapterEvent[]) => {
  const shot = events.filter((e) => e.photos?.length), drawn = events.filter((e) => !e.photos?.length && e.poster);
  return [...shot.map((e) => [e.slug, e.photos![0].id]), ...drawn.map((e) => [e.slug, e.poster!.id]), ...shot.flatMap((e) => e.photos!.slice(1).map((p) => [e.slug, p.id]))].slice(0, SPOTS.length);
};

/** What is open is kept in the address, as #at-2024 or #at-2024-10, so the back button steps out of it and returns to it from an event. */
const MARK = "#at-";
const placeInAddress = () => (location.hash.startsWith(MARK) ? location.hash.slice(MARK.length) : "");
/** How many steps of the browser's history the open view has added. */
const steps = () => (history.state as { glance?: number } | null)?.glance ?? 0;

/** Every event since the first. Each year is a tile; it opens into its months, and a month shows its events at the side. */
export function Glance({ events, today, lang }: { events: ChapterEvent[]; today: string; lang: Lang }) {
  const t = words[lang], names = MONTHS[lang];
  const [place, setPlace] = useState("");
  // While something closes it still shows what it held
  const [held, setHeld] = useState({ year: "", month: "" });
  const tiles = useRef<HTMLUListElement>(null), pop = useRef<HTMLDialogElement>(null), side = useRef<HTMLHeadingElement>(null), moving = useRef<Animation[]>([]), leaving = useRef(false);

  // From the first event to the latest
  const inOrder = [...events].reverse(), months = new Map<string, ChapterEvent[]>();
  for (const e of inOrder) months.set(e.date.slice(0, 7), [...(months.get(e.date.slice(0, 7)) ?? []), e]);
  const last = Math.max(...events.map((e) => +e.date.slice(0, 4))), first = Math.min(...events.map((e) => +e.date.slice(0, 4)));
  const years = Array.from({ length: last - first + 1 }, (_, i) => String(last - i));
  const inYear = (y: string) => inOrder.filter((e) => e.date.startsWith(y));
  const count = (n: number) => (n === 1 ? t.glance.one : t.glance.many(digits(n, lang)));

  const year = years.includes(place.slice(0, 4)) ? place.slice(0, 4) : "", month = year && months.has(place) ? place : "";
  if ((year && held.year !== year) || (month && held.month !== month)) setHeld({ year: year || held.year, month: month || held.month });
  const shown = held.month ? months.get(held.month) ?? [] : [];

  const go = (next: string, add: boolean) => {
    history[add ? "pushState" : "replaceState"]({ glance: steps() + (add ? 1 : 0) }, "", next ? MARK + next : location.pathname + location.search);
    setPlace(next);
  };
  const openMonth = (key: string) => (key === month ? back() : go(key, !month));
  const back = () => {
    if (leaving.current) return;
    const from = month;
    if (steps() > 1) { leaving.current = true; history.back(); } else go(year, false);
    pop.current!.querySelector<HTMLElement>(`[data-month="${from}"]`)?.focus({ preventScroll: true });
  };
  const close = () => {
    if (leaving.current) return;
    if (steps()) { leaving.current = true; history.go(-steps()); } else go("", false);
  };

  useEffect(() => {
    const read = () => { leaving.current = false; setPlace(placeInAddress()); };
    read();
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, []);

  // The tile grows into the view in the middle of the screen, and the view shrinks back into it
  useEffect(() => {
    const box = pop.current!;
    if (Boolean(year) === box.open && !moving.current.length) return;
    if (year && !box.open) box.showModal();
    if (year) box.querySelector<HTMLElement>("h3")!.focus({ preventScroll: true });
    moving.current.forEach((a) => a.cancel());
    moving.current = [];
    if (calm()) { if (!year) box.close(); return; }
    const tile = tiles.current!.querySelector(`[data-year="${held.year}"]`)!.getBoundingClientRect(), b = box.getBoundingClientRect();
    const near = tile.bottom > 0 && tile.top < innerHeight;
    const away = near
      ? { opacity: .4, transform: `translate(${tile.left + tile.width / 2 - b.left - b.width / 2}px, ${tile.top + tile.height / 2 - b.top - b.height / 2}px) scale(${tile.width / b.width}, ${tile.height / b.height})` }
      : { opacity: 0, transform: "scale(.96)" };
    const here = { opacity: 1, transform: "none" }, way = year ? [away, here] : [here, away];
    const timing: KeyframeAnimationOptions = { duration: year ? 480 : 360, easing: year ? "cubic-bezier(.2, .8, .2, 1)" : "cubic-bezier(.5, 0, .3, 1)", fill: "both" };
    const parts = [
      box.animate(way, timing),
      box.animate(year ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], { ...timing, pseudoElement: "::backdrop" }),
      // Text would be stretched on the way, so it fades in once the shape is nearly there
      ...[...box.children].map((el) => el.animate(year ? [{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0, offset: .5 }, { opacity: 0 }], timing)),
    ];
    moving.current = parts;
    Promise.all(parts.map((p) => p.finished)).then(() => {
      if (!year) box.close();
      parts.forEach((p) => p.cancel());
      moving.current = [];
    }, () => {});
    // Only opening and closing move the view, not a change of month
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year]);
  useEffect(() => { if (month && narrow()) side.current!.focus({ preventScroll: true }); }, [month]);

  // The cards are dealt out, one year after another, once the tiles are reached
  useEffect(() => {
    const el = tiles.current!;
    if (calm() || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.dealt = "no";
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.dealt = "yes"; seen.disconnect(); } }, { rootMargin: "100000px 0px -25% 0px" });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const spot = (n: number) => ({ "--k": SPOTS[n], zIndex: SPOTS.length - n }) as CSSProperties;
  // A year with no picture yet shows the dates of its events, like leaves of a calendar
  const cards = (y: string) => {
    const list = inYear(y).reverse(), found = pictures(list);
    return found.length
      ? found.map(([slug, id], n) => <Image key={slug + id} src={asset(photoSrc(slug, id, true))} alt="" width={320} height={240} sizes="(max-width: 600px) 24vw, 200px" style={spot(n)} />)
      : list.reverse().slice(0, 3).map((e, n, all) => <span key={e.slug} className="leaf" style={{ "--at": n - (all.length - 1) / 2 } as CSSProperties}><span>{lang === "en" ? names[+e.date.slice(5, 7) - 1].slice(0, 3) : names[+e.date.slice(5, 7) - 1]}</span><b>{digits(+e.date.slice(8, 10), lang)}</b></span>);
  };
  const lamp = (e: ChapterEvent, n: number) => <i key={e.slug} data-ahead={isAhead(e, today) || undefined} style={{ "--n": n } as CSSProperties} />;
  return (
    <section className="section glance" id="glance">
      <div className="wrap">
        <h2>{t.glance.title}</h2>
        <ul className="glance__years" ref={tiles}>
          {years.map((y, i) => {
            const n = inYear(y).length;
            return (
              <li key={y}>
                <button type="button" data-year={y} aria-haspopup="dialog" disabled={!n} style={{ "--i": i } as CSSProperties} aria-label={`${digits(y, lang)}, ${count(n)}`} onClick={() => go(y, true)}>
                  <span className="glance__label"><strong>{digits(y, lang)}</strong><span>{count(n)}</span></span>
                  <span className="fan" aria-hidden="true">{cards(y)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <dialog
        ref={pop}
        className="pop"
        data-lenis-prevent
        data-side={month ? "" : undefined}
        aria-labelledby="pop-year"
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); if (month) back(); else close(); } }}
        onCancel={(e) => { if (e.cancelable) { e.preventDefault(); close(); } }}
        onClose={() => { if (placeInAddress()) close(); }}
      >
        <div className="pop__months">
          <header><h3 id="pop-year" tabIndex={-1}>{digits(held.year, lang)}</h3><p>{count(inYear(held.year || "none").length)}</p></header>
          <ul key={held.year}>
            {names.map((name, i) => {
              const key = `${held.year}-${pad(i)}`, here = months.get(key), now = today.startsWith(key) || undefined;
              return (
                <li key={key}>
                  {here
                    ? <button type="button" data-month={key} data-now={now} aria-expanded={month === key} aria-label={`${name}, ${count(here.length)}`} onClick={() => openMonth(key)}><strong>{name}</strong><span>{here.map((e, n) => lamp(e, n + i))}</span></button>
                    : <span data-now={now}><strong>{name}</strong></span>}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="pop__side" inert={!month}>
          <div key={held.month}>
            <header>
              <button type="button" className="pop__back" onClick={back}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M8 1.500 3.500 6 8 10.500" /></svg>{digits(held.year, lang)}</button>
              <h3 ref={side} tabIndex={-1}>{held.month && `${names[+held.month.slice(5) - 1]} ${digits(held.month.slice(0, 4), lang)}`}</h3>
            </header>
            <ul data-lenis-prevent>
              {shown.map((e) => {
                const picture = e.photos?.[0] ?? e.poster, open = hasPage(e);
                const facts = [formatDate(e, lang), lang === "en" && formatTime(e), e.venue].filter(Boolean).join(", ");
                return (
                  <li key={e.slug}>
                    {picture ? <Image src={asset(photoSrc(e.slug, picture.id, true))} alt="" width={96} height={96} sizes="96px" /> : <i />}
                    <div>
                      <h4 lang="en">{open ? <Link href={eventHref(e)}>{e.title}</Link> : e.title}</h4>
                      <p className="pop__facts">{t.kind[e.type]}, {facts}</p>
                      <p>{(lang === "bn" && e.summaryBn) || e.summary}</p>
                      {open && <p className="pop__visit" aria-hidden="true">{t.glance.visit}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <button type="button" className="pop__close" aria-label={t.close} onClick={close}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14" /></svg></button>
      </dialog>
    </section>
  );
}
