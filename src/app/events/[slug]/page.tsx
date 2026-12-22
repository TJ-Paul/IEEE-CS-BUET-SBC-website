import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EventRow } from "@/components/EventRow";
import { Poster } from "@/components/Poster";
import { events, formatDate } from "@/content/events";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => events.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  return event ? { title: event.title, description: event.summary } : {};
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const at = events.findIndex((e) => e.slug === slug);
  if (at < 0) notFound();
  const event = events[at];
  const next = [1, 2].map((n) => events[(at + n) % events.length]);
  return (
    <>
      <article className="tone-navy detail">
        <h1 className="display display--xl">{event.title}</h1>
        <p className="lead intro__lead">{event.summary}</p>
        <div className="detail__art rough"><Poster kind={event.poster} /></div>
        <div className="detail__body">
          <dl>
            <div><dt>Date</dt><dd>{formatDate(event.date)}</dd></div>
            <div><dt>Place</dt><dd>{event.venue ?? "Venue to be announced"}</dd></div>
            <div><dt>Type</dt><dd>{event.type}</dd></div>
          </dl>
          <div className="detail__text">
            {event.details.map((d) => <p key={d}>{d}</p>)}
            {event.registerUrl
              ? <a className="btn btn--orange" href={event.registerUrl}>Register for this event</a>
              : <p>Registration has not opened yet.</p>}
          </div>
        </div>
      </article>
      <section className="tone-sky section">
        <div className="section__head">
          <h2 className="display">More events</h2>
          <Link className="btn btn--ink" href="/events">See all events</Link>
        </div>
        <ul className="events">{next.map((e) => <EventRow key={e.slug} event={e} />)}</ul>
      </section>
    </>
  );
}
