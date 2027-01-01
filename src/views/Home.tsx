"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Activities } from "@/components/Activities";
import { EventCards } from "@/components/EventCards";
import { EventPanels } from "@/components/EventPanels";
import { EventTable } from "@/components/EventTable";
import { History } from "@/components/History";
import { HistorySwipe } from "@/components/HistorySwipe";
import { Honours } from "@/components/Honours";
import { LitBuilding } from "@/components/LitBuilding";
import { Ticker } from "@/components/Ticker";
import { asset } from "@/content/asset";
import { chapterAwards, site } from "@/content/site";
import { to, words } from "@/content/words";
import { useChapter, useEvents } from "@/data/demo";
import { type ChapterEvent, eventHref, formatDate, hasPage, type Lang, photoSrc } from "@/data/events";
import type { Chapter } from "@/data/people";

// The picture row: the five latest events with photographs, then DevSprint. For each, its group photograph and how far across it
// (in %) the middle of the closed panel sits. `as` places one as if it was held on that date, and newer events still go before it.
const covers: Record<string, { photo: string; focus: number; as?: string }> = {
  "future-of-ai-in-healthcare": { photo: "01", focus: 52 },
  "privacy-avengers-roadshow": { photo: "01", focus: 45, as: "2026-10-10" },
  "farewell-cse-20": { photo: "02", focus: 54 },
  "gamefront-2026": { photo: "01", focus: 52 },
  "club-fair-2026": { photo: "01", focus: 52 },
  "devsprint-2024": { photo: "02", focus: 45 },
};
const always = "devsprint-2024";

export function Home({ lang, built, chapter, today: builtOn }: { lang: Lang; built: ChapterEvent[]; chapter: Chapter; today: string }) {
  const t = words[lang], { past, upcoming } = useEvents(built, builtOn), { applications, openNow } = useChapter(chapter, builtOn);
  const pictured = past.filter((e) => e.photos?.length && !e.slug.startsWith("sample-"));
  const placed = (e: ChapterEvent) => covers[e.slug]?.as ?? e.date;
  const row = pictured.filter((e) => e.slug !== always).sort((a, b) => placed(b).localeCompare(placed(a))).slice(0, 5);
  const panels = [...row, ...pictured.filter((e) => e.slug === always)].map((e) => {
    const cover = covers[e.slug], photo = e.photos!.find((x) => x.id === cover?.photo) ?? e.photos![0];
    return { href: eventHref(e), focus: cover?.focus ?? 50, title: e.title, when: formatDate(e, lang), summary: (lang === "bn" && e.summaryBn) || e.summary, src: asset(photoSrc(e.slug, photo.id)), alt: photo.alt };
  });
  // Events dated ahead if there are any real ones, otherwise the last four held
  const ahead = upcoming.filter((e) => !e.slug.startsWith("sample-"));
  const news = (ahead.length ? ahead : past).filter(hasPage).slice(0, 4);
  const purpose = t.purpose.split(" ");
  return (
    <>
      <section className="hero">
        <div className="hero__stage">
          <div className="wrap hero__text">
            <h1>{t.hero}</h1>
            <p className="lead">{t.heroLead}</p>
            <div className="actions">
              <Link className="btn btn--white" href={to(lang, "/membership")}>{t.becomeMember}</Link>
              <Link className="btn btn--clear" href={to(lang, "/about")}>{t.aboutChapter}</Link>
            </div>
          </div>
          <LitBuilding lang={lang} />
        </div>
      </section>
      <Ticker lang={lang} label={ahead.length ? t.comingUp : t.latestEvents} items={news.map((e) => ({ href: eventHref(e), title: e.title, when: formatDate(e, lang) }))} />

      <section className="section intro">
        <div className="wrap">
          <h2>{purpose.map((w, i) => <span key={i} style={{ "--i": i / purpose.length } as CSSProperties}>{w} </span>)}</h2>
        </div>
      </section>

      <section className="featured" aria-label={t.held}>
        <div className="wrap"><EventPanels panels={panels} /></div>
      </section>

      {upcoming.length > 0 && (
        <section className="section next-up">
          <div className="wrap">
            <div className="section__head"><h2>{t.upcoming}</h2><Link href={to(lang, "/events#upcoming")}>{t.viewUpcoming}</Link></div>
            <EventTable events={upcoming.slice(0, 3)} lang={lang} ahead />
          </div>
        </section>
      )}

      <Activities lang={lang} />

      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>{t.together}</h2><Link href={to(lang, "/events")}>{t.viewAllEvents}</Link></div>
          <EventCards lead lang={lang} events={pictured.filter((e) => e.type === "Community").slice(0, 3)} />
          <Link className="btn btn--blue all-events" href={to(lang, "/events")}>{t.viewAllEvents}</Link>
        </div>
      </section>

      <History lang={lang} />
      <HistorySwipe lang={lang} />

      <section className="section">
        <div className="wrap">
          <div className="award">
            <Image src={asset("/photos/best-chapter-2022.webp")} alt={t.certificateAlt} width={1700} height={1202} sizes="(max-width: 900px) 100vw, 56vw" />
            <div>
              <h2>{t.bestTitle}</h2>
              <p className="lead">{t.bestText}</p>
              <p><Link className="more" href={to(lang, "/about#recognition")}>{t.viewAllAwards}</Link></p>
            </div>
          </div>
          <Honours row lang={lang} awards={chapterAwards.filter((a) => !a.title.startsWith("Best CS")).slice(0, 4)} />
        </div>
      </section>

      <section className="closing">
        <div className="closing__photo"><Image src={asset("/photos/campus-aerial.webp")} alt={t.campusAlt} fill sizes="(max-width: 900px) 240vw, 100vw" /></div>
        <div className="wrap">
          <div className="closing__panel">
            <h2>{t.join}</h2>
            <p>{openNow ? <>{t.joinOpen}{applications.sample && t.sample}</> : <>{t.joinText[0]}<a href={site.facebook}>{t.joinText[1]}</a>{t.joinText[2]}</>}</p>
            <div className="actions">
              <Link className="btn btn--blue" href={to(lang, openNow ? "/membership/apply" : "/membership")}>{openNow ? t.applyNow : t.seeHow}</Link>
              <Link className="btn btn--line" href={to(lang, "/contact")}>{t.contactUs}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
