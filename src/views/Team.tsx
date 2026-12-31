"use client";

import { JumpNav } from "@/components/JumpNav";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { Person } from "@/components/Person";
import { post, to, words } from "@/content/words";
import { usePeople } from "@/data/demo";
import { digits, type Lang } from "@/data/events";
import type { People } from "@/data/people";

const ids = ["officers", "committees", "members", "past-leaders"];

export function Team({ built, lang }: { built: People; lang: Lang }) {
  const t = words[lang], { term, teams, people, pastLeaders } = usePeople(built), [officers, committees, members, past] = t.team.parts;
  const of = (kind: string) => teams.filter((x) => x.kind === kind).map((x) => ({ name: x.name, people: people.filter((p) => p.team === x.name) })).filter((x) => x.people.length);
  return (
    <>
      <PageHeader title={t.team.title(digits(term, lang))} photo={{ src: "/photos/events/future-of-ai-in-healthcare/01.webp", alt: t.team.alt, position: "50% 70%" }}>{t.meetText}</PageHeader>
      <JumpNav phoneOnly label={t.parts} items={ids.map((id, i) => ({ id, label: t.team.parts[i] }))} />
      <section className="section" id="officers">
        <div className="wrap">
          <div className="section__head"><h2>{officers}</h2></div>
          <ul className="people">{of("officers").flatMap((x) => x.people).map((p) => <Person key={p.id} person={p} lang={lang} />)}</ul>
        </div>
      </section>
      <section className="section section--tint" id="committees">
        <div className="wrap">
          <div className="section__head"><h2>{committees}</h2></div>
          <div className="teams">{of("committee").map((c) => (
            <section key={c.name}>
              <h3>{post(c.name, lang)}</h3>
              <ul className="people people--row">{c.people.map((p) => <Person key={p.id} person={p} lang={lang} />)}</ul>
            </section>
          ))}</div>
        </div>
      </section>
      <section className="section" id="members">
        <div className="wrap">
          <div className="section__head"><h2>{members}</h2></div>
          <div className="groups">{of("group").map((g) => <section key={g.name}><h3>{post(g.name, lang)}</h3><ul className="people people--small">{g.people.map((p) => <Person key={p.id} person={p} lang={lang} />)}</ul></section>)}</div>
        </div>
      </section>
      <section className="section section--tint" id="past-leaders">
        <div className="wrap">
          <div className="section__head"><h2>{past}</h2></div>
          <table className="table">
            <thead><tr><th scope="col">{t.team.term}</th><th scope="col">{t.team.chair}</th><th scope="col">{t.team.secretary}</th><th scope="col">{t.team.treasurer}</th></tr></thead>
            <tbody>{pastLeaders.map((p) => (
              <tr key={p.term}>
                <th scope="row">{digits(p.term, lang)}</th>
                <td data-label={t.team.chair}>{p.chair}</td>
                <td data-label={t.team.secretary}>{p.secretary}</td>
                <td data-label={t.team.treasurer}>{p.treasurer}</td>
              </tr>
            ))}</tbody>
          </table>
          <p className="table__note">{t.team.advisor}</p>
        </div>
      </section>
      <Onward href={to(lang, "/membership")} title={t.join} photo="/photos/events/club-fair-2026/02.webp">{t.seeHow}</Onward>
    </>
  );
}
