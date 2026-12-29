import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Summary } from "@/components/EventCards";
import { asset } from "@/content/asset";
import { words } from "@/content/words";
import { type ChapterEvent, eventHref, formatDate, hasPage, type Lang, photoSrc } from "@/data/events";

/** Events as rows. One that has a poster shows it beside its date. `ahead` also says which can be registered for. */
export function EventTable({ events, lang = "en", ahead }: { events: ChapterEvent[]; lang?: Lang; ahead?: boolean }) {
  return (
    <ul className="listing">
      {events.map((e) => {
        const picture = e.poster ?? e.photos?.[0];
        return (
          <li key={e.slug} data-link={hasPage(e) || undefined} data-picture={picture ? "" : undefined}>
            <p className="listing__type">{words[lang].kind[e.type]}</p>
            <div>
              <h3 lang="en">{hasPage(e) ? <Link href={eventHref(e)}>{e.title}</Link> : e.title}</h3>
              <Summary event={e} lang={lang} />
              {ahead && e.registration?.open && <p className="listing__open">{words[lang].registerOpen}</p>}
            </div>
            <p className="listing__date">{formatDate(e, lang)}</p>
            {picture && <ViewTransition name={`photo-${e.slug}`} share="photo" default="none"><Image className="listing__picture" src={asset(photoSrc(e.slug, picture.id, true))} width={160} height={160} sizes="160px" alt="" /></ViewTransition>}
          </li>
        );
      })}
    </ul>
  );
}
