"use client";

import { useState } from "react";
import type { ChapterEvent } from "@/content/events";
import { EventRow } from "./EventRow";

export function EventList({ events }: { events: ChapterEvent[] }) {
  const types = ["All", ...new Set(events.map((e) => e.type))];
  const [type, setType] = useState("All");
  const shown = events.filter((e) => type === "All" || e.type === type);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter events by type">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} events shown</p>
      <ul className="events">{shown.map((e) => <EventRow key={e.slug} event={e} level={2} />)}</ul>
    </>
  );
}
