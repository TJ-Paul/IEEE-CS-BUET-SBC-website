import type { Metadata } from "next";
import Image from "next/image";
import { History } from "@/components/History";
import { Honours } from "@/components/Honours";
import { Lineage } from "@/components/Lineage";
import { PageHeader } from "@/components/PageHeader";
import { asset } from "@/content/asset";
import { photoSrc } from "@/content/photos";
import { sources } from "@/content/history";
import { branchAwards, chapterAwards, partners, programmes } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "The IEEE Computer Society chapter at BUET, its activities and its parent student branch." };

// One photograph per activity, in the order of `programmes`
const scenes = [
  { slug: "future-of-ai-in-healthcare", id: "05", alt: "A speaker addresses a full seminar room" },
  { slug: "django-workshop", id: "02", alt: "Students write code at a workshop" },
  { slug: "gamejam-2023", id: "03", alt: "The winning team at GameJam 2023 with their cheque" },
  { slug: "privacy-avengers-roadshow", id: "02", alt: "A company speaker with a full room of students" },
];

export default function About() {
  return (
    <>
      <PageHeader title="About the chapter" photo={{ src: "/photos/events/club-fair-2026/01.webp", alt: "Faculty members and the chapter team at the chapter’s Club Fair stall, August 2026", position: "50% 62%" }}>We represent the IEEE Computer Society at BUET and support students who study and work in computing.</PageHeader>
      <section className="section purpose">
        <div className="wrap">
          <h2>Our purpose</h2>
          <p className="purpose__text">We help students build technical knowledge beyond the curriculum, meet practising engineers and researchers, and gain experience in leading professional activities.</p>
          <Lineage />
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap">
          <div className="section__head"><h2>What we organise</h2></div>
          <ul className="scenes">{programmes.map((p, i) => (
            <li key={p.title}>
              <div className="scenes__photo"><Image src={asset(photoSrc(scenes[i].slug, scenes[i].id))} alt={scenes[i].alt} width={1600} height={1200} sizes="(max-width: 900px) 100vw, 48vw" /></div>
              <h3>{p.title}</h3><p>{p.text}</p>
            </li>
          ))}</ul>
        </div>
      </section>
      <History />
      <section className="section" id="recognition">
        <div className="wrap split">
          <div>
            <h2>Awards</h2>
            <p className="lead">Won by the chapter and its members.</p>
            <Image className="certificate" src={asset("/photos/best-chapter-2022.webp")} alt="Certificate of achievement: Best CS Student Branch Chapter, 2022" width={1700} height={1202} sizes="(max-width: 900px) 100vw, 40vw" />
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
