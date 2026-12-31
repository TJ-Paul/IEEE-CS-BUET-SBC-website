"use client";

import { startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import { EventCards } from "@/components/EventCards";
import { EventTable } from "@/components/EventTable";
import { JumpNav } from "@/components/JumpNav";
import { words } from "@/content/words";
import { type ChapterEvent, digits, formatDate, type Kind, kinds, type Lang } from "@/data/events";

const slug = (k: Kind) => words.en.kinds[k].toLowerCase();
const hasMedia = (e: ChapterEvent) => Boolean(e.slides || e.recording);
type Choice = { kind?: Kind; media?: boolean; q: string };

/** Every word asked for has to appear somewhere in what is known about the event. */
function matches(e: ChapterEvent, q: string) {
  const known = [e.title, e.summary, e.summaryBn, e.partners, e.venue, e.speakers?.join(" "), e.details?.join(" "), formatDate(e), formatDate(e, "bn"), words.en.kinds[e.type], words.bn.kinds[e.type], e.date.slice(0, 4)].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).every((w) => known.includes(w));
}

/** Years opened in full stay open when a visitor comes back from an event. */
const opened = new Set<string>();

/** A long year starts with its latest events; the rest unfold when asked for. */
function YearTable({ events, year, lang, whole }: { events: ChapterEvent[]; year: string; lang: Lang; whole: boolean }) {
  const [open, setOpen] = useState(() => opened.has(year));
  const rest = useRef<HTMLDivElement>(null);
  if (whole || events.length <= 8) return <EventTable events={events} lang={lang} />;
  const show = () => {
    opened.add(year);
    setOpen(true);
    requestAnimationFrame(() => rest.current?.querySelector("a")?.focus({ preventScroll: true }));
  };
  return (
    <div className="long">
      <EventTable events={events.slice(0, 5)} lang={lang} />
      <div className="fold" data-open={open || undefined} inert={!open} ref={rest}><div><EventTable events={events.slice(5)} lang={lang} /></div></div>
      <div className="fold" data-open={!open || undefined} inert={open}><div><button type="button" className="btn btn--line" aria-expanded={open} onClick={show}>{words[lang].moreOf(digits(events.length - 5, lang), digits(year, lang))}</button></div></div>
    </div>
  );
}

/** Past events by year, narrowed by kind or by search. The choice is kept in the address, so it can be shared and survives going back. */
export function EventBrowser({ events, lang = "en" }: { events: ChapterEvent[]; lang?: Lang }) {
  const t = words[lang];
  const [choice, setChoice] = useState<Choice>({ q: "" });
  const [text, setText] = useState("");
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined), latest = useRef(choice);
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const asked = new URLSearchParams(location.search), type = asked.get("type"), q = asked.get("q") ?? "";
    setText(q);
    setChoice(latest.current = { kind: kinds.find((k) => slug(k) === type), media: type === "recorded" || undefined, q });
    return () => clearTimeout(wait.current);
  }, []);
  /** Changes a part of the choice. Whatever was typed a moment ago counts as well. */
  const choose = (part: Partial<Choice>) => {
    clearTimeout(wait.current);
    const next = latest.current = { ...latest.current, q: text.trim(), ...part };
    startTransition(() => setChoice(next));
    const query = new URLSearchParams();
    if (next.kind || next.media) query.set("type", next.kind ? slug(next.kind) : "recorded");
    if (next.q) query.set("q", next.q);
    history.replaceState(null, "", location.pathname + (query.size ? `?${query}` : ""));
  };
  const type = (value: string) => {
    setText(value);
    clearTimeout(wait.current);
    wait.current = setTimeout(() => choose({ q: value.trim() }), 220);
  };

  const { kind, media, q } = choice;
  // Slide the chosen button fully into view within its row
  useEffect(() => {
    const list = row.current!, on = list.querySelector<HTMLElement>("[aria-pressed=true]")!.getBoundingClientRect(), box = list.getBoundingClientRect();
    list.scrollBy({ left: on.left + on.width / 2 - (box.left + box.width / 2), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [kind, media]);
  const asked = q ? events.filter((e) => matches(e, q)) : events;
  const found = asked.filter((e) => (!kind || e.type === kind) && (!media || hasMedia(e)));
  const years = [...new Set(found.map((e) => e.date.slice(0, 4)))];
  const key = `${kind}-${media}-${q}`;
  const option = (label: string, count: number, on: boolean, pick: Partial<Choice>) => (
    <li key={label}><button type="button" aria-pressed={on} onClick={() => choose(pick)}>{label} <span>{digits(count, lang)}</span></button></li>
  );

  return (
    <>
      <div className="wrap browse">
        <div className="browse__head">
          <h2>{t.pastEvents}</h2>
          <form role="search" className="search" onSubmit={(e) => { e.preventDefault(); choose({}); (e.currentTarget.elements[0] as HTMLElement).blur(); }}>
            <label htmlFor="event-search">{t.search}</label>
            <input id="event-search" type="search" enterKeyHint="search" autoComplete="off" placeholder={t.searchHint} value={text} onChange={(e) => type(e.target.value)} />
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500" /><path d="m13 13 5 5" /></svg>
            <button type="button" aria-label={t.clear} data-shown={text ? "" : undefined} tabIndex={text ? 0 : -1} onClick={(e) => { setText(""); choose({ q: "" }); (e.currentTarget.form!.elements[0] as HTMLElement).focus(); }}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg></button>
          </form>
        </div>
        <ul className="kinds" ref={row} aria-label={t.show}>
          {option(t.all, asked.length, !kind && !media, { kind: undefined, media: undefined })}
          {kinds.map((k) => option(t.kinds[k], asked.filter((e) => e.type === k).length, kind === k, { kind: k, media: undefined }))}
          {events.some(hasMedia) && option(t.withMedia, asked.filter(hasMedia).length, Boolean(media), { kind: undefined, media: true })}
        </ul>
        <p className="unseen" role="status">{(kind || media || q) && (found.length === 1 ? t.foundOne : t.found(digits(found.length, lang)))}</p>
      </div>
      {years.length > 1 && <JumpNav key={`years-${key}`} label={t.byYear} items={years.map((y) => ({ id: `y${y}`, label: digits(y, lang) }))} />}
      <ViewTransition key={`fade-${key}`} name="results" share="results" default="none"><div className="results" data-chosen={kind || media || q ? "" : undefined}>
        {years.map((y) => {
          const held = found.filter((e) => e.date.startsWith(y));
          const pictured = held.filter((e) => e.photos), others = held.filter((e) => !e.photos);
          return (
            <section className="section section--slim" id={`y${y}`} key={y}>
              <div className="wrap">
                <div className="section__head"><h2>{digits(y, lang)}</h2></div>
                {pictured.length > 0 && <EventCards events={pictured} lang={lang} />}
                {others.length > 0 && <YearTable events={others} year={y} lang={lang} whole={Boolean(q)} />}
              </div>
            </section>
          );
        })}
        {!found.length && (
          <div className="wrap empty">
            <p>{q ? t.none(q) : t.noneKind}</p>
            {q && <button type="button" className="btn btn--line" onClick={() => { setText(""); choose({ kind: undefined, media: undefined, q: "" }); }}>{t.clear}</button>}
          </div>
        )}
      </div></ViewTransition>
    </>
  );
}
