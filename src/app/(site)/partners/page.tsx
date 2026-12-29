import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JumpNav } from "@/components/JumpNav";
import { PageHeader } from "@/components/PageHeader";
import { SendForm } from "@/components/SendForm";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { words } from "@/content/words";

export const metadata: Metadata = { title: "For companies and sponsors", description: "Meet BUET students through talks, contests and career sessions with the IEEE Computer Society chapter at BUET." };

const formats = [
  { title: "A session on campus", text: "Your team speaks about its work or careers and answers questions. Robi’s data privacy roadshow drew more than 170 people; Hammershot Games spoke about making games and working in them.", photo: "/photos/events/privacy-avengers-roadshow/02.webp", alt: "A Robi speaker with a full room of students", slug: "privacy-avengers-roadshow", link: "See the Robi roadshow" },
  { title: "Sponsor a contest", text: "DevSprint is our inter-university software contest, last run in 2024 with CodeCrafters International as title sponsor. GameJam 2023 had 68 teams, with Airwrk and Era InfoTech.", photo: "/photos/events/gamejam-2023/03.webp", alt: "The winning team at GameJam 2023 with their cheque", slug: "devsprint-2024", link: "See DevSprint 2024" },
  { title: "Bring your own challenge", text: "We have helped take hackathons and online challenges by Sheba Platform, NetCom Learning and Marico Bangladesh to BUET students.", photo: "/photos/events/devsprint-2024/02.webp", alt: "The team behind DevSprint with a winner", slug: "solvio-ai-hackathon-2025", link: "See the Solvio hackathon" },
];
const turnout = [
  ["More than 800", "visitors to our stall at the BUET Club Fair", "August 2026"],
  ["More than 270", "people at a seminar on AI in healthcare", "October 2026"],
  ["More than 170", "people at Robi’s data privacy roadshow", "September 2026"],
  ["68 teams", "in our game-making contest, GameJam", "January 2023"],
  ["About 6,100", "followers of our Facebook page, where events are announced", "December 2026"],
];

export default function Partners() {
  return (
    <>
      <PageHeader title="Work with us" photo={{ src: "/photos/events/gamefront-2026/01.webp", alt: "Speakers from a partner company with students at a chapter event" }}
        actions={<><a className="btn btn--white" href="#talk">Write to us</a><a className="btn btn--clear" href={`mailto:${site.email}?subject=Sponsorship%20and%20partnership`}>Email us</a></>}>
        Meet BUET students who study and build software, through a talk, a contest or a career session.
      </PageHeader>
      <JumpNav phoneOnly label="Parts of this page" items={[{ id: "ways", label: "Ways to take part" }, { id: "reach", label: "Turnout" }, { id: "partners", label: "Partners" }, { id: "talk", label: "Write to us" }]} />
      <section className="section" id="ways">
        <div className="wrap">
          <div className="section__head"><h2>Ways to take part</h2></div>
          <ul className="scenes scenes--three">{formats.map((f) => (
            <li key={f.title}>
              <div className="scenes__photo"><Image src={asset(f.photo)} alt={f.alt} width={1600} height={1200} sizes="(max-width: 600px) 40vw, (max-width: 900px) 100vw, 32vw" /></div>
              <h3>{f.title}</h3><p>{f.text} <Link href={`/events/${f.slug}`}>{f.link}</Link>.</p>
            </li>
          ))}</ul>
        </div>
      </section>
      <section className="section section--tint" id="reach">
        <div className="wrap split">
          <div><h2>Who comes</h2><p className="lead">Turnout at recent events, as the chapter reported it.</p></div>
          <dl className="turnout">{turnout.map(([n, what, when]) => <div key={what}><dt>{n}</dt><dd>{what}<span>{when}</span></dd></div>)}</dl>
        </div>
      </section>
      <section className="section" id="partners">
        <div className="wrap split">
          <h2>Who we have worked with</h2>
          <ul className="plain">{words.en.partners.map((p) => <li key={p.group}><h3>{p.group}</h3><p>{p.names}</p></li>)}</ul>
        </div>
      </section>
      <section className="section section--tint" id="talk">
        <div className="wrap split split--reverse">
          <div><h2>Tell us what you have in mind</h2><SendForm kind="message" subject={3} /></div>
          <dl className="facts">
            <div><dt>Helpful to know</dt><dd>What you would like to do, roughly when, and how many people you hope to meet</dd></div>
            <div><dt>Where</dt><dd>Usually the IAC Seminar Room in the ECE Building at BUET, or online</dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
