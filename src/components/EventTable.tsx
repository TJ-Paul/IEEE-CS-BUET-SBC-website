import Link from "next/link";
import { type ChapterEvent, formatDate, hasPage } from "@/content/events";

export function EventTable({ events }: { events: ChapterEvent[] }) {
  return (
    <ul className="listing">
      {events.map((e) => (
        <li key={e.slug} data-link={hasPage(e) || undefined}>
          <p className="listing__type">{e.type}</p>
          <div>
            <h3>{hasPage(e) ? <Link href={`/events/${e.slug}`}>{e.title}</Link> : e.title}</h3>
            <p>{e.summary}</p>
          </div>
          <p className="listing__date">{formatDate(e)}</p>
        </li>
      ))}
    </ul>
  );
}
