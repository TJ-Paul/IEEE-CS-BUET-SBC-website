import type { Metadata } from "next";
import { History } from "@/components/History";
import { Honours } from "@/components/Honours";
import { PageHeader } from "@/components/PageHeader";
import { sources } from "@/content/history";
import { branchAwards, chapterAwards, partners, programmes } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "The IEEE Computer Society chapter at BUET, its activities and its parent student branch." };

const facts = [
  ["Society", "IEEE Computer Society"],
  ["Started", "15 July 2019"],
  ["Parent branch", "IEEE BUET Student Branch, founded 19 November 1994"],
  ["Section", "IEEE Bangladesh Section"],
  ["Usual venue", "IAC Seminar Room, ground floor, ECE Building"],
  ["University", "Bangladesh University of Engineering and Technology, Dhaka"],
];

export default function About() {
  return (
    <>
      <PageHeader title="About the chapter" photo={{ src: "/photos/campus-aerial.webp", alt: "Dhaka from the air, with the BUET campus in the foreground", position: "30% 50%" }}>We represent the IEEE Computer Society at BUET and support students who study and work in computing.</PageHeader>
      <section className="section">
        <div className="wrap split">
          <h2>Our purpose</h2>
          <div className="prose">
            <p>We help students build technical knowledge beyond the curriculum, meet practising engineers and researchers, and gain experience in leading professional activities.</p>
            <p>Our work follows the core purpose of IEEE: to foster technological innovation and excellence for the benefit of humanity.</p>
            <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap split">
          <h2>What we organise</h2>
          <ul className="plain">{programmes.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul>
        </div>
      </section>
      <History />
      <section className="section" id="recognition">
        <div className="wrap split">
          <div>
            <h2>Awards</h2>
            <p className="lead">Won by the chapter and its members.</p>
          </div>
          <Honours awards={chapterAwards} />
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap split">
          <div>
            <h2>Our parent branch</h2>
            <p className="lead">Awards of the IEEE BUET Student Branch and its members.</p>
          </div>
          <Honours awards={branchAwards} />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>Who we have worked with</h2>
          <ul className="plain">{partners.map((p) => <li key={p.group}><h3>{p.group}</h3><p>{p.names}.</p></li>)}</ul>
        </div>
      </section>
      <section className="wrap sources"><h2>Sources</h2><ul>{sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul></section>
    </>
  );
}
