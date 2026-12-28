import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Activities } from "@/components/Activities";
import { EventTable } from "@/components/EventTable";
import { History } from "@/components/History";
import { Honours } from "@/components/Honours";
import { LitBuilding } from "@/components/LitBuilding";
import { asset } from "@/content/asset";
import { events, formatDate, hasPage, upcoming } from "@/content/events";
import { chapterAwards, site } from "@/content/site";

const purpose = "We help BUET students learn computing beyond the syllabus, meet the people who practise it, and lead work of their own.".split(" ");

export default function Home() {
  // The next event if one is dated ahead, otherwise the last one held
  const lead = upcoming[0] ?? events.find(hasPage)!;
  return (
    <>
      <section className="hero">
        <div className="wrap hero__text">
          <h1>IEEE Computer Society at BUET</h1>
          <p className="lead">The student chapter for computing at Bangladesh University of Engineering and Technology.</p>
          <div className="actions">
            <Link className="btn btn--white" href="/membership">Become a member</Link>
            <Link className="btn btn--clear" href="/about">About the chapter</Link>
          </div>
        </div>
        <LitBuilding />
      </section>
      <aside className="next" aria-labelledby="next-title">
        <div className="wrap">
          <h2 id="next-title">{upcoming.length ? "Next event" : "Latest event"}</h2>
          <p className="next__title"><Link href={`/events/${lead.slug}`}>{lead.title}</Link></p>
          <p>{formatDate(lead)}</p>
        </div>
      </aside>

      <section className="section intro">
        <div className="wrap">
          <h2>{purpose.map((w, i) => <span key={i} style={{ "--i": i / purpose.length } as CSSProperties}>{w} </span>)}</h2>
        </div>
      </section>

      <Activities />

      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>Recent events</h2><Link href="/events">View all events</Link></div>
          <EventTable events={events.filter((e) => e !== lead).slice(0, 5)} />
        </div>
      </section>

      <History />

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Best CS Student Branch Chapter, 2022</h2>
            <p className="lead">Awarded to us by the IEEE Computer Society Bangladesh Chapter. Our members have won scholarships and contests of their own.</p>
            <p><Link href="/about#recognition">View all awards</Link></p>
          </div>
          <Honours awards={chapterAwards.filter((a) => !a.title.startsWith("Best CS")).slice(0, 4)} />
        </div>
      </section>

      <section className="closing">
        <div className="closing__photo"><Image src={asset("/photos/campus-aerial.webp")} alt="Dhaka from the air, with the BUET campus in the foreground" fill sizes="100vw" /></div>
        <div className="wrap">
          <div className="closing__panel">
            <h2>Join the chapter</h2>
            <p>We last recruited at the BUET Club Fair in August 2026. Follow <a href={site.facebook}>our Facebook page</a> for the next call.</p>
            <div className="actions">
              <Link className="btn btn--blue" href="/membership">See how to join</Link>
              <Link className="btn btn--line" href="/contact">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
