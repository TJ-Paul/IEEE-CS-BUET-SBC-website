import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Contact the IEEE Computer Society chapter at BUET." };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" photo={{ src: "/photos/events/how-to-research-paper/05.webp", alt: "A seminar hall in the ECE Building during an event, seen from the back row" }}>For membership, speaking, sponsorship and general enquiries.</PageHeader>
      <section className="section">
        <div className="wrap split split--reverse">
          <div><h2>Send a message</h2><ContactForm /></div>
          <dl className="facts">
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Facebook</dt><dd><a href={site.facebook}>IEEE Computer Society BUET Student Branch Chapter</a></dd></div>
            <div><dt>Events</dt><dd>Usually in the IAC Seminar Room, ground floor, ECE Building</dd></div>
            <div><dt>Address</dt><dd>{site.address.join(", ")}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
