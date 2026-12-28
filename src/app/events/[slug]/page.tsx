import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EventPager } from "@/components/EventPager";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { events, formatDate, hasPage, upcoming } from "@/content/events";
import { eventPhotos, photoSrc } from "@/content/photos";

type Props = { params: Promise<{ slug: string }> };

const kindName = { Talk: "Talk", Workshop: "Workshop", Competition: "Competition", Careers: "Career session", Community: "Community event" };

const find = (slug: string) => events.find((e) => e.slug === slug && hasPage(e));

export const generateStaticParams = () => events.filter(hasPage).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = find((await params).slug);
  return event ? { title: event.title, description: event.summary } : {};
}

export default async function EventPage({ params }: Props) {
  const event = find((await params).slug);
  if (!event) notFound();
  const photos = eventPhotos[event.slug];
  const words = event.details || event.speakers || event.results || event.links || upcoming.includes(event);
  const facts = [["Time", event.time], ["Venue", event.venue], ["With", event.partners]].filter(([, v]) => v);
  return (
    <>
      <PageHeader event={event.slug} title={event.title} parent={{ href: "/events", label: "All events" }} facts={`${kindName[event.type]}, ${formatDate(event)}`} photo={photos && { src: photoSrc(event.slug, photos[0].id), alt: photos[0].alt }}>{event.summary}</PageHeader>
      {(words || facts.length > 0) && <section className="section">
        <div className={words ? "wrap split split--reverse event" : "wrap"}>
          {words && <div className="prose">
            {event.details && <><h2>About this event</h2>{event.details.map((d) => <p key={d}>{d}</p>)}</>}
            {event.speakers && <><h2>{event.speakers.length > 1 ? "Speakers" : "Speaker"}</h2><ul className="speakers">{event.speakers.map((s) => <li key={s}>{s}</li>)}</ul></>}
            {event.results?.map((r) => (
              <div key={r.heading}>
                <h2>{r.heading}</h2>
                <dl className="facts">{r.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            ))}
            {event.links?.map((l) => <p key={l.href}><a className="btn btn--line" href={l.href}>{l.label}</a></p>)}
            {upcoming.includes(event) && (event.registerUrl
              ? <p><a className="btn btn--blue" href={event.registerUrl}>Register for this event</a></p>
              : <p>Registration has not opened yet.</p>)}
          </div>}
          {facts.length > 0 && <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
      </section>}
      {photos && (
        <section className="section section--tint">
          <div className="wrap">
            <div className="section__head"><h2>Photographs</h2></div>
            <Gallery slug={event.slug} photos={photos} />
          </div>
        </section>
      )}
      <EventPager event={event} />
    </>
  );
}
