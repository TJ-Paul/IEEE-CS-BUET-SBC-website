import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { asset } from "@/content/asset";
import { type ChapterEvent, formatDate } from "@/content/events";
import { eventPhotos, photoSrc } from "@/content/photos";

/** Events with photographs. `lead` gives the first one the large place. */
export function EventCards({ events, lead }: { events: ChapterEvent[]; lead?: boolean }) {
  return (
    <ul className="cards" data-lead={lead || undefined}>
      {events.map((e, i) => {
        const big = (lead && i === 0) || events.length === 1;
        return (
          <li key={e.slug}>
            <ViewTransition name={`photo-${e.slug}`} share="photo" default="none"><div className="cards__photo"><Image src={asset(photoSrc(e.slug, eventPhotos[e.slug][0].id, !big))} alt="" fill sizes={big ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 40vw"} /></div></ViewTransition>
            <div className="cards__text">
              <h3><Link href={`/events/${e.slug}`}>{e.title}</Link></h3>
              <p>{e.summary}</p>
              <p className="cards__date">{formatDate(e)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
