"use client";

import Image from "next/image";
import Link from "next/link";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { SendForm } from "@/components/SendForm";
import { Voices } from "@/components/Voices";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { to, words } from "@/content/words";
import { useChapter } from "@/data/demo";
import { formatDate, type Lang } from "@/data/events";
import type { Chapter } from "@/data/people";

type Props = { lang: Lang; chapter: Chapter; today: string };

const photos = ["/photos/events/future-of-ai-in-healthcare/07.webp", "/photos/events/devsprint-2024/14.webp", "/photos/award-handover.webp"];

export function Membership({ lang, chapter, today }: Props) {
  const t = words[lang], { applications, voices, openNow } = useChapter(chapter, today);
  const apply = <Link className="btn btn--blue" href={to(lang, "/membership/apply")}>{t.applyNow}</Link>;
  return (
    <>
      <PageHeader title={t.membership} photo={{ src: "/photos/events/club-fair-2026/03.webp", alt: t.membershipAlt, position: "50% 55%" }}
        actions={<>{openNow ? <Link className="btn btn--white" href={to(lang, "/membership/apply")}>{t.applyNow}</Link> : <a className="btn btn--white" href="#how">{t.seeHow}</a>}<a className="btn btn--clear" href={site.facebook}>{t.follow}</a></>}
      >{t.membershipLead}{openNow ? ` ${t.joinOpen}${applications.sample ? t.sample : ""}` : t.lastRecruited}</PageHeader>
      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>{t.whyJoin}</h2></div>
          <ul className="scenes scenes--three">{t.reasons.map((r, i) => (
            <li key={r.title}>
              <div className="scenes__photo"><Image src={asset(photos[i])} alt={r.alt} width={1600} height={1200} sizes="(max-width: 600px) 40vw, (max-width: 900px) 100vw, 32vw" /></div>
              <h3>{r.title}</h3><p>{r.text}</p>
            </li>
          ))}</ul>
        </div>
      </section>
      {voices.length > 0 && (
        <section className="section voices-section">
          <div className="wrap"><div className="section__head"><h2>{t.voices}</h2></div><Voices voices={voices} lang={lang} /></div>
        </section>
      )}
      <section className="section section--tint" id="how">
        <div className="wrap split">
          <div>
            <h2>{t.howRecruitment}</h2>
            <p className="lead">{openNow
              ? <>{t.howOpen(applications.who)}{applications.closes && t.closes(formatDate({ date: applications.closes }, lang))}</>
              : <>{t.howClosed[0]}{applications.who}{t.howClosed[1]}<a href={site.facebook}>{t.howClosed[2]}</a>{t.howClosed[3]}</>}</p>
            {openNow && <div className="actions">{apply}</div>}
          </div>
          <ol className="steps">{(openNow ? t.openSteps : t.steps).map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>{t.joinSociety}</h2>
          <div className="prose">
            <p>{t.joinSocietyText}</p>
            <div className="actions"><a className="btn btn--blue" href="https://www.ieee.org/membership/join/">{t.goToIeee}</a><Link className="btn btn--line" href={to(lang, "/contact")}>{t.askUs}</Link></div>
          </div>
        </div>
      </section>
      <Onward href={to(lang, "/events")} title={t.seeWhatWeDo} photo="/photos/events/gamejam-2023/03.webp" position="50% 40%">{t.seeWhatText}</Onward>
    </>
  );
}

export function Apply({ lang, chapter, today }: Props) {
  const t = words[lang], { applications, openNow } = useChapter(chapter, today);
  return (
    <>
      <PageHeader title={t.apply} parent={{ href: to(lang, "/membership"), label: t.membership }} photo={{ src: "/photos/events/devsprint-2024/02.webp", alt: t.reasons[1].alt }}>{t.applyLead}</PageHeader>
      <section className="section">
        {openNow ? (
          <div className="wrap split split--reverse">
            <div>{applications.sample && <p className="sample-note">{t.sampleApply}</p>}<SendForm kind="application" lang={lang} /></div>
            <dl className="facts">
              <div><dt>{t.whoCanApply}</dt><dd>{applications.who}</dd></div>
              {applications.closes && <div><dt>{t.closesLabel}</dt><dd>{formatDate({ date: applications.closes }, lang)}</dd></div>}
              <div><dt>{t.whatNext}</dt><dd>{t.whatNextText}</dd></div>
              <div><dt>{t.privacy}</dt><dd>{t.privacyText}</dd></div>
            </dl>
          </div>
        ) : (
          <div className="wrap split">
            <h2>{t.applyClosed}</h2>
            <div className="prose">
              <p>{t.applyClosedText[0]}<a href={site.facebook}>{t.applyClosedText[1]}</a>{t.applyClosedText[2]}</p>
              <div className="actions"><Link className="btn btn--blue" href={to(lang, "/membership#how")}>{t.seeHow}</Link><Link className="btn btn--line" href={to(lang, "/contact")}>{t.askUs}</Link></div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
