import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Activities } from "@/components/Activities";
import { EventCards } from "@/components/EventCards";
import { EventPanels } from "@/components/EventPanels";
import { History } from "@/components/History";
import { HistorySwipe } from "@/components/HistorySwipe";
import { Honours } from "@/components/Honours";
import { LitBuilding } from "@/components/LitBuilding";
import { Ticker } from "@/components/Ticker";
import { asset } from "@/content/asset";
import { events, formatDate, hasPage, past, upcoming } from "@/content/events";
import { eventPhotos, photoSrc } from "@/content/photos";
import { chapterAwards, site } from "@/content/site";

const purpose = "Learn computing beyond the syllabus, meet the people who practise it, and lead work of your own.".split(" ");

// Event, photograph, and how far across it (in %) the middle of the closed panel sits
const featured: [string, string, number][] = [["devsprint-2024", "02", 45], ["gamejam-2023", "03", 45], ["how-to-research-paper", "02", 35], ["event-extraction", "01", 50], ["django-workshop", "02", 57]];
const panels = featured.map(([slug, id, focus]) => {
  const e = events.find((x) => x.slug === slug)!;
  return { slug, focus, title: e.title, when: formatDate(e), summary: e.summary, src: asset(photoSrc(slug, id)), alt: eventPhotos[slug].find((x) => x.id === id)!.alt };
});

export default function Home() {
  // Events dated ahead if there are any, otherwise the last four held
  const news = (upcoming.length ? upcoming : past).filter(hasPage).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="hero__stage">
        <div className="wrap hero__text">
          <h1>IEEE Computer Society at BUET</h1>
          <p className="lead">The student chapter for computing at Bangladesh University of Engineering and Technology.</p>
          <div className="actions">
            <Link className="btn btn--white" href="/membership">Become a member</Link>
            <Link className="btn btn--clear" href="/about">About the chapter</Link>
          </div>
        </div>
        <LitBuilding />
        </div>
      </section>
      <Ticker label={upcoming.length ? "Coming up" : "Latest events"} items={news.map((e) => ({ href: `/events/${e.slug}`, title: e.title, when: formatDate(e) }))} />

      <section className="section intro">
        <div className="wrap">
          <h2>{purpose.map((w, i) => <span key={i} style={{ "--i": i / purpose.length } as CSSProperties}>{w} </span>)}</h2>
        </div>
      </section>

      <section className="featured" aria-label="Events we have held">
        <div className="wrap"><EventPanels panels={panels} /></div>
      </section>

      <Activities />

      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>Recent events</h2><Link href="/events">View all events</Link></div>
          <EventCards lead events={past.filter((e) => eventPhotos[e.slug]).slice(0, 4)} />
          <Link className="btn btn--blue all-events" href="/events">View all events</Link>
        </div>
      </section>

      <History />
      <HistorySwipe />

      <section className="section">
        <div className="wrap">
          <div className="award">
            <Image src={asset("/photos/best-chapter-2022.webp")} alt="Certificate of achievement: Best CS Student Branch Chapter, 2022" width={1700} height={1202} sizes="(max-width: 900px) 100vw, 56vw" />
            <div>
              <h2>Best CS Student Branch Chapter, 2022</h2>
              <p className="lead">Awarded to us by the IEEE Computer Society Bangladesh Chapter. Our members have won scholarships and contests of their own.</p>
              <p><Link className="more" href="/about#recognition">View all awards</Link></p>
            </div>
          </div>
          <Honours row awards={chapterAwards.filter((a) => !a.title.startsWith("Best CS")).slice(0, 4)} />
        </div>
      </section>

      <section className="closing">
        <div className="closing__photo"><Image src={asset("/photos/campus-aerial.webp")} alt="Dhaka from the air, with the BUET campus in the foreground" fill sizes="(max-width: 900px) 240vw, 100vw" /></div>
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
