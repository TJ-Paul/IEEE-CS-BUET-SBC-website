import type { Metadata } from "next";
import { EventTable } from "@/components/EventTable";
import { PageHeader } from "@/components/PageHeader";
import { past, upcoming } from "@/content/events";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Events", description: "Every talk, workshop and competition of the IEEE Computer Society chapter at BUET since 2019." };

const years = [...new Set(past.map((e) => e.date.slice(0, 4)))];

export default function Events() {
  return (
    <>
      <PageHeader title="Events" photo={{ src: "/photos/ece-aerial.webp", alt: "The ECE Building at BUET from the air", position: "48% 60%" }}>Talks, workshops, contests and career sessions since 2019.</PageHeader>
      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>Upcoming</h2></div>
          {upcoming.length > 0
            ? <EventTable events={upcoming} />
            : <p className="lead">Nothing is scheduled at the moment. New events are announced on <a href={site.facebook}>our Facebook page</a>.</p>}
        </div>
      </section>
      <nav className="years" aria-label="Past events by year"><ul className="wrap">{years.map((y) => <li key={y}><a href={`#y${y}`}>{y}</a></li>)}</ul></nav>
      {years.map((y) => (
        <section className="section section--slim" id={`y${y}`} key={y}>
          <div className="wrap">
            <div className="section__head"><h2>{y}</h2></div>
            <EventTable events={past.filter((e) => e.date.startsWith(y))} />
          </div>
        </section>
      ))}
    </>
  );
}
