"use client";

import { startTransition, useEffect, useState, ViewTransition } from "react";
import { EventCards } from "@/components/EventCards";
import { EventTable } from "@/components/EventTable";
import { JumpNav } from "@/components/JumpNav";
import type { ChapterEvent } from "@/content/events";
import { eventPhotos } from "@/content/photos";

type Kind = ChapterEvent["type"];
const kinds: { type: Kind; label: string }[] = [
  { type: "Talk", label: "Talks" }, { type: "Workshop", label: "Workshops" }, { type: "Competition", label: "Competitions" },
  { type: "Careers", label: "Careers" }, { type: "Community", label: "Community" },
];

/** Past events by year, narrowed to one kind at a tap. The choice is kept in the address, so it can be shared and survives going back. */
export function EventBrowser({ events }: { events: ChapterEvent[] }) {
  const [kind, setKind] = useState<Kind>();
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("type");
    setKind(kinds.find((k) => k.label.toLowerCase() === asked)?.type);
  }, []);
  const choose = (k?: (typeof kinds)[number]) => {
    startTransition(() => setKind(k?.type));
    history.replaceState(null, "", location.pathname + (k ? `?type=${k.label.toLowerCase()}` : ""));
  };

  const found = kind ? events.filter((e) => e.type === kind) : events;
  const years = [...new Set(found.map((e) => e.date.slice(0, 4)))];
  const option = (label: string, count: number, on: boolean, pick: () => void) => (
    <li key={label}><button type="button" aria-pressed={on} onClick={pick}>{label} <span>{count}</span></button></li>
  );

  return (
    <>
      <div className="wrap browse">
        <h2>Past events</h2>
        <ul className="kinds" aria-label="Show">
          {option("All", events.length, !kind, () => choose())}
          {kinds.map((k) => option(k.label, events.filter((e) => e.type === k.type).length, kind === k.type, () => choose(k)))}
        </ul>
        <p className="unseen" role="status">{kind && `${found.length} events shown`}</p>
      </div>
      <JumpNav key={`years-${kind}`} label="Past events by year" items={years.map((y) => ({ id: `y${y}`, label: y }))} />
      <ViewTransition key={`fade-${kind}`} name="results" share="results" default="none"><div className="results" data-chosen={kind}>
        {years.map((y) => {
          const held = found.filter((e) => e.date.startsWith(y));
          const pictured = held.filter((e) => eventPhotos[e.slug]), others = held.filter((e) => !eventPhotos[e.slug]);
          return (
            <section className="section section--slim" id={`y${y}`} key={y}>
              <div className="wrap">
                <div className="section__head"><h2>{y}</h2></div>
                {pictured.length > 0 && <EventCards events={pictured} />}
                {others.length > 0 && <EventTable events={others} />}
              </div>
            </section>
          );
        })}
      </div></ViewTransition>
    </>
  );
}
