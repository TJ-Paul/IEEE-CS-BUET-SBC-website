import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { asset } from "@/content/asset";
import { type ChapterEvent, eventHref, formatDate, type Lang, photoSrc } from "@/data/events";

/** An event's line of description, marked as English where there is no Bangla. */
export function Summary({ event, lang }: { event: ChapterEvent; lang: Lang }) {
  const own = lang === "bn" && event.summaryBn;
  return <p lang={lang === "bn" && !own ? "en" : undefined}>{own || event.summary}</p>;
}

/** Events with photographs. `lead` gives the first one the large place. */
export function EventCards({ events, lead, lang = "en" }: { events: ChapterEvent[]; lead?: boolean; lang?: Lang }) {
  return (
    <ul className="cards" data-lead={lead || undefined}>
      {events.map((e, i) => {
        const big = (lead && i === 0) || events.length === 1;
        // In the large place a wide group photograph keeps its own shape, so nobody at the ends is cut off
        const { w, h } = e.photos![0], whole = lead && i === 0 && w / h > 1.6;
        return (
          <li key={e.slug}>
            <ViewTransition name={`photo-${e.slug}`} share="photo" default="none"><div className="cards__photo" data-whole={whole || undefined} style={whole ? { aspectRatio: w / h } : undefined}><Image src={asset(photoSrc(e.slug, e.photos![0].id, !big))} alt="" fill sizes={big ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 40vw"} /></div></ViewTransition>
            <div className="cards__text">
              <h3 lang="en"><Link href={eventHref(e)}>{e.title}</Link></h3>
              <Summary event={e} lang={lang} />
              <p className="cards__date">{formatDate(e, lang)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
