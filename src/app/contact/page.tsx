import type { Metadata } from "next";
import { ContactPanels } from "@/components/ContactPanels";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Join, speak at or sponsor the IEEE Computer Society chapter at BUET." };

export default function Contact() {
  return (
    <>
      <section className="intro tone-sky">
        <h1 className="display display--xl">Talk to us</h1>
        <p className="lead intro__lead">Pick a reason below, or write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
      <ContactPanels />
    </>
  );
}
