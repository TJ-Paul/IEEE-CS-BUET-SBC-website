import type { Metadata } from "next";
import { ContactBands } from "@/components/ContactBands";
import { EventList } from "@/components/EventList";
import { events } from "@/content/events";

export const metadata: Metadata = { title: "Events", description: "Talks, workshops and contests from the IEEE Computer Society chapter at BUET." };

export default function Events() {
  return (
    <>
      <section className="intro intro--events tone-sky">
        <h1 className="display display--xl">Events</h1>
        <p className="lead intro__lead">Come to one. You do not need to be a member, or any good yet.</p>
      </section>
      <section className="tone-sky section section--flush"><EventList events={events} /></section>
      <ContactBands />
    </>
  );
}
