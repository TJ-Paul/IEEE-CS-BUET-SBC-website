"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CalendarLinks } from "@/components/CalendarLinks";
import { EventPager } from "@/components/EventPager";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { Recording } from "@/components/Recording";
import { SendForm } from "@/components/SendForm";
import { asset } from "@/content/asset";
import { useEvent, useTaken, useToday } from "@/data/demo";
import { type ChapterEvent, formatDate, formatTime, isAhead, photoSrc } from "@/data/events";

const kindName = { Talk: "Talk", Workshop: "Workshop", Competition: "Competition", Careers: "Career session", Community: "Community event" };

function Register({ event }: { event: ChapterEvent }) {
  const r = event.registration, left = r?.seats ? Math.max(0, r.seats - (useTaken()[event.slug] ?? 0)) : undefined, full = left === 0;
  // Whoever takes the last place still sees that it worked
  const [sent, setSent] = useState(false);
  return (
    <section className="section section--tint" id="register">
      <div className="wrap split">
        <div>
          <h2>{r?.open ? "Register" : r ? "Registration" : "Save the date"}</h2>
          <p className="lead">{!r ? "Add it to your calendar so you do not miss it." : !r.open ? "Registration is not open. You can still add the date to your calendar." : r.link ? "Registration for this event is on another site." : full && !sent ? "All places are taken." : "Tell us you are coming."}</p>
          {r?.open && !r.link && left !== undefined && !full && <p className="places"><strong>{left}</strong> of {r.seats} places left</p>}
          <CalendarLinks event={event} />
        </div>
        {r?.open && (r.link
          ? <p><a className="btn btn--blue" href={r.link}>Register for this event</a></p>
          : (!full || sent) && <SendForm kind="registration" onSent={() => setSent(true)} event={{ slug: event.slug, title: event.title }} />)}
      </div>
    </section>
  );
}

type Props = { slug: string; built?: ChapterEvent; earlier?: ChapterEvent; later?: ChapterEvent; today: string };
/** An event's own page. In the demo it also shows changes made in the dashboard of this browser. */
export function EventView({ slug, built, earlier, later, today: builtOn }: Props) {
  const event = useEvent(slug, built), today = useToday(builtOn);
  if (!event) return <PageHeader title="This event is not on the site" parent={{ href: "/events", label: "All events" }}>It may have been taken off, or not published yet.</PageHeader>;
  const { photos, poster } = event, ahead = isAhead(event, today);
  const cover = photos?.[0];
  const words = event.details || event.speakers || event.results || event.links || event.slides || event.recording;
  // Links to other pages of this site read as a list; those that lead elsewhere are buttons
  const inside = event.links?.filter((l) => l.href.startsWith("/")) ?? [], outside = event.links?.filter((l) => !l.href.startsWith("/")) ?? [];
  const facts = [["Time", formatTime(event)], ["Venue", event.venue], ["With", event.partners]].filter(([, v]) => v);
  const facts_ = facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
  return (
    <>
      <PageHeader
        event={event.slug} title={event.title} parent={{ href: "/events", label: "All events" }}
        facts={`${kindName[event.type]}, ${formatDate(event)}${ahead && event.start ? `, ${formatTime(event)}` : ""}`}
        photo={cover && { src: photoSrc(event.slug, cover.id), alt: cover.alt }}
        picture={!cover && poster ? <div className="poster-head"><Image src={asset(photoSrc(event.slug, poster.id))} alt={poster.alt} width={poster.w} height={poster.h} preload sizes="(max-width: 900px) 90vw, 50vw" /></div> : undefined}
        actions={ahead && event.registration?.open ? <a className="btn btn--white" href="#register">Register</a> : undefined}
      >{event.summary}</PageHeader>
      {(words || facts_) && <section className="section">
        <div className={words ? "wrap split split--reverse event" : "wrap"}>
          {words && <div className="prose">
            {event.details && <><h2>About this event</h2>{event.details.map((d) => <p key={d}>{d}</p>)}</>}
            {event.recording && <div><h2>Recording</h2><Recording href={event.recording} title={event.title} /></div>}
            {event.speakers && <><h2>{event.speakers.length > 1 ? "Speakers" : "Speaker"}</h2><ul className="speakers">{event.speakers.map((s) => <li key={s}>{s}</li>)}</ul></>}
            {event.results?.map((r) => (
              <div key={r.heading}>
                <h2>{r.heading}</h2>
                <dl className="facts">{r.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            ))}
            {inside.length > 0 && <><h2>See also</h2><ul className="speakers">{inside.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></>}
            {(event.slides || outside.length > 0) && <div className="actions">
              {event.slides && <a className="btn btn--line" href={event.slides}>See the slides</a>}
              {outside.map((l) => <a key={l.href} className="btn btn--line" href={l.href}>{l.label}</a>)}
            </div>}
          </div>}
          {facts_}
        </div>
      </section>}
      {ahead && <Register event={event} />}
      {photos && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section__head"><h2>Photographs</h2></div>
            <Gallery slug={event.slug} photos={photos} />
          </div>
        </section>
      )}
      <EventPager earlier={earlier} later={later} />
    </>
  );
}
