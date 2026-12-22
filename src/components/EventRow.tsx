import Link from "next/link";
import { type ChapterEvent, formatDate } from "@/content/events";
import { Poster } from "./Poster";

export function EventRow({ event, level = 3 }: { event: ChapterEvent; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <li className="event">
      <Link href={`/events/${event.slug}`}>
        <p className="event__meta"><span>{event.type}</span><span>{formatDate(event.date)}</span></p>
        <div className="event__text">
          <H className="display display--m">{event.title}</H>
          <p>{event.summary}</p>
        </div>
        <div className="event__art rough"><Poster kind={event.poster} /></div>
      </Link>
    </li>
  );
}
