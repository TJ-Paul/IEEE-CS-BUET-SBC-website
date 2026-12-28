import type { Metadata } from "next";
import { EventBrowser } from "@/components/EventBrowser";
import { EventTable } from "@/components/EventTable";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { PhotoWall } from "@/components/PhotoWall";
import { past, upcoming } from "@/content/events";
import { eventPhotos, photoSrc } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Events", description: "Every talk, workshop and competition of the IEEE Computer Society chapter at BUET since 2019." };

// The twelve latest events with photographs: three for each column of the wall
const wall = past.filter((e) => eventPhotos[e.slug]).slice(0, 12)
  .map((e) => ({ href: `/events/${e.slug}`, title: e.title, src: photoSrc(e.slug, eventPhotos[e.slug][0].id, true) }));

export default function Events() {
  return (
    <>
      <PageHeader
        title="Events"
        picture={<PhotoWall photos={wall} />}
        actions={upcoming.length > 0
          ? <a className="btn btn--white" href="#upcoming">See what is next</a>
          : <a className="btn btn--white" href={site.facebook}>Follow us for the next one</a>}
      >
        {past.length} talks, workshops, contests and career sessions since 2019.{upcoming.length === 0 && " New dates are announced on our Facebook page."}
      </PageHeader>
      {upcoming.length > 0 && (
        <section className="section section--slim" id="upcoming">
          <div className="wrap">
            <div className="section__head"><h2>Upcoming</h2></div>
            <EventTable events={upcoming} />
          </div>
        </section>
      )}
      <EventBrowser events={past} />
      <Onward href="/membership" title="Join the chapter" photo="/photos/events/club-fair-2026/02.webp">Members plan and run these events. See how to become one.</Onward>
    </>
  );
}
