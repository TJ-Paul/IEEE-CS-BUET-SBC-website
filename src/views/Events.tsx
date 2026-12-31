"use client";

import { EventBrowser } from "@/components/EventBrowser";
import { EventTable } from "@/components/EventTable";
import { Glance } from "@/components/Glance";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { PhotoWall } from "@/components/PhotoWall";
import { Updates } from "@/components/Updates";
import { to, words } from "@/content/words";
import { useEvents } from "@/data/demo";
import { type ChapterEvent, digits, eventHref, type Lang, photoSrc } from "@/data/events";

export function Events({ lang, built, today }: { lang: Lang; built: ChapterEvent[]; today: string }) {
  const t = words[lang], { events, past, upcoming, today: now } = useEvents(built, today);
  // The twelve latest events with photographs: three for each column of the wall
  const wall = past.filter((e) => e.photos).slice(0, 12).map((e) => ({ href: eventHref(e), title: e.title, src: photoSrc(e.slug, e.photos![0].id, true) }));
  return (
    <>
      <PageHeader
        title={t.events}
        picture={<PhotoWall photos={wall} lang={lang} />}
        actions={<>{upcoming.length > 0 && <a className="btn btn--white" href="#upcoming">{t.seeNext}</a>}<a className={`btn ${upcoming.length ? "btn--clear" : "btn--white"}`} href="#updates">{t.updates.button}</a></>}
      >
        {t.eventsLead(digits(past.length, lang))}{upcoming.length === 0 && t.newDates}
      </PageHeader>
      {upcoming.length > 0 && (
        <section className="section section--slim upcoming" id="upcoming">
          <div className="wrap">
            <div className="section__head"><h2>{t.upcoming}</h2></div>
            <EventTable events={upcoming} lang={lang} ahead />
          </div>
        </section>
      )}
      {/* The bar of years stays in reach only as long as this list */}
      <div><EventBrowser events={past} lang={lang} /></div>
      <section className="section section--tint" id="updates"><div className="wrap split"><div><h2>{t.updates.title}</h2><p className="lead">{t.updates.text}</p></div><Updates lang={lang} place="events" /></div></section>
      <Glance events={events} today={now} lang={lang} />
      <Onward href={to(lang, "/membership")} title={t.join} photo="/photos/events/club-fair-2026/02.webp">{t.joinEvents}</Onward>
    </>
  );
}
