import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { asset } from "@/content/asset";
import { type ChapterEvent, events, formatDate, hasPage } from "@/content/events";
import { eventPhotos, photoSrc } from "@/content/photos";

const pages = events.filter(hasPage);

/** The events just before and just after this one. */
export function EventPager({ event }: { event: ChapterEvent }) {
  const at = pages.indexOf(event);
  const sides = [{ label: "Earlier", to: pages[at + 1] }, { label: "Later", to: pages[at - 1] }].filter((s) => s.to);
  return (
    <nav className="wrap pager" aria-label="More events">
      {sides.map(({ label, to }) => (
        <Link key={label} href={`/events/${to.slug}`} data-side={label}>
          {eventPhotos[to.slug] && <ViewTransition name={`photo-${to.slug}`} share="photo" default="none"><Image src={asset(photoSrc(to.slug, eventPhotos[to.slug][0].id, true))} alt="" width={320} height={240} sizes="180px" /></ViewTransition>}
          <span><span>{label}, {formatDate(to)}</span><strong>{to.title}</strong></span>
        </Link>
      ))}
    </nav>
  );
}
