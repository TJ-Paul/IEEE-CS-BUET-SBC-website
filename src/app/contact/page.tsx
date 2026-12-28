import type { Metadata } from "next";
import { ContactLink } from "@/components/ContactLink";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Contact the IEEE Computer Society chapter at BUET." };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact" photo={{ src: "/photos/events/how-to-research-paper/05.webp", alt: "A seminar hall in the ECE Building during an event, seen from the back row" }} actions={<><a className="btn btn--white" href={`mailto:${site.email}`}>Email us</a><a className="btn btn--clear" href={site.facebook}>Find us on Facebook</a></>}>Ask about membership, offer a talk or sponsor an event.</PageHeader>
      <section className="section">
        <div className="wrap split split--reverse">
          <div><h2>Send a message</h2><ContactForm /></div>
          <dl className="facts">
            <div><dt>Email</dt><dd><ContactLink to="email">{site.email}</ContactLink></dd></div>
            <div><dt>Facebook</dt><dd><ContactLink to="facebook">IEEE Computer Society BUET Student Branch Chapter</ContactLink></dd></div>
            <div><dt>Events</dt><dd>Usually in the IAC Seminar Room, ground floor, ECE Building</dd></div>
            <div><dt>Address</dt><dd>{site.address.join(", ")}</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
