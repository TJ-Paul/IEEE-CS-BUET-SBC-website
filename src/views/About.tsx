import Image from "next/image";
import Link from "next/link";
import { History } from "@/components/History";
import { HistorySwipe } from "@/components/HistorySwipe";
import { Honours } from "@/components/Honours";
import { JumpNav } from "@/components/JumpNav";
import { Lineage } from "@/components/Lineage";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { asset } from "@/content/asset";
import { sources } from "@/content/history";
import { branchAwards, chapterAwards } from "@/content/site";
import { to, words } from "@/content/words";
import type { Lang } from "@/data/events";

// One photograph per activity, in the order of `programmes`
const scenes = ["future-of-ai-in-healthcare/05", "django-workshop/02", "gamejam-2023/03", "privacy-avengers-roadshow/02"];
const ids = ["purpose", "activities", "history", "recognition", "partners"];

export function About({ lang }: { lang: Lang }) {
  const t = words[lang];
  return (
    <>
      <PageHeader title={t.aboutChapter} photo={{ src: "/photos/events/club-fair-2026/01.webp", alt: t.aboutAlt, position: "50% 62%" }}>{t.aboutLead}</PageHeader>
      <JumpNav phoneOnly label={t.parts} items={ids.map((id, i) => ({ id, label: t.aboutParts[i] }))} />
      <section className="section purpose" id="purpose">
        <div className="wrap">
          <h2>{t.ourPurpose}</h2>
          <p className="purpose__text">{t.purposeText}</p>
          <Lineage lang={lang} />
        </div>
      </section>
      <section className="section section--tint" id="activities">
        <div className="wrap">
          <div className="section__head"><h2>{t.whatWeOrganise}</h2></div>
          <ul className="scenes">{t.programmes.map((p, i) => (
            <li key={p.title}>
              <div className="scenes__photo"><Image src={asset(`/photos/events/${scenes[i]}.webp`)} alt={t.sceneAlts[i]} width={1600} height={1200} sizes="(max-width: 900px) 100vw, 48vw" /></div>
              <h3>{p.title}</h3><p>{p.text}</p>
            </li>
          ))}</ul>
        </div>
      </section>
      <div id="history"><History lang={lang} /><HistorySwipe lang={lang} /></div>
      <section className="section" id="recognition">
        <div className="wrap split">
          <div>
            <h2>{t.awards}</h2>
            <p className="lead">{t.awardsLead}</p>
            <Image className="certificate" src={asset("/photos/best-chapter-2022.webp")} alt={t.certificateAlt} width={1700} height={1202} sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <Honours brief lang={lang} awards={chapterAwards} />
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap split">
          <div>
            <h2>{t.parentBranch}</h2>
            <p className="lead">{t.parentLead}</p>
          </div>
          <Honours brief lang={lang} awards={branchAwards} />
        </div>
      </section>
      <section className="section" id="partners">
        <div className="wrap split">
          <div>
            <h2>{t.workedWith}</h2>
            <p className="partners__more"><Link className="btn btn--line" href={to(lang, "/partners")}>{t.forCompanies}</Link></p>
          </div>
          <ul className="plain">{t.partners.map((p) => <li key={p.group}><h3>{p.group}</h3><p>{p.few}</p></li>)}</ul>
        </div>
      </section>
      <section className="wrap sources"><h2>{t.sources}</h2><ul lang="en">{sources.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul></section>
      <Onward href={to(lang, "/team")} title={t.meetCommittee} photo="/photos/events/privacy-avengers-roadshow/12.webp" position="50% 40%">{t.meetText}</Onward>
    </>
  );
}
