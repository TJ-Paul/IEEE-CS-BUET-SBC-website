import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { asset } from "@/content/asset";
import { useEvent } from "@/data/demo";
import { type ChapterEvent, eventHref, formatDate, photoSrc } from "@/data/events";

function Side({ label, built }: { label: string; built: ChapterEvent }) {
  const to = useEvent(built.slug, built), picture = to?.photos?.[0] ?? to?.poster;
  return to && (
    <Link href={eventHref(to)} data-side={label}>
      {picture && <ViewTransition name={`photo-${to.slug}`} share="photo" default="none"><Image src={asset(photoSrc(to.slug, picture.id, true))} alt="" width={320} height={240} sizes="180px" /></ViewTransition>}
      <span><span>{label}, {formatDate(to)}</span><strong>{to.title}</strong></span>
    </Link>
  );
}

/** The events just before and just after one, out of all that have a page. */
export const EventPager = ({ earlier, later }: { earlier?: ChapterEvent; later?: ChapterEvent }) => (earlier || later) && (
  <nav className="wrap pager" aria-label="More events">
    {earlier && <Side label="Earlier" built={earlier} />}
    {later && <Side label="Later" built={later} />}
  </nav>
);
