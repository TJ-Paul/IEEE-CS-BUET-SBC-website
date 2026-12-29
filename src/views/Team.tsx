"use client";

import { JumpNav } from "@/components/JumpNav";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { Person } from "@/components/Person";
import { usePeople } from "@/data/demo";
import type { People } from "@/data/people";

const parts = [{ id: "officers", label: "Officers" }, { id: "committees", label: "Committees" }, { id: "members", label: "Members" }, { id: "past-leaders", label: "Past leaders" }];

export function Team({ built }: { built: People }) {
  const { term, teams, people, pastLeaders } = usePeople(built);
  const of = (kind: string) => teams.filter((t) => t.kind === kind).map((t) => ({ name: t.name, people: people.filter((p) => p.team === t.name) })).filter((t) => t.people.length);
  return (
    <>
      <PageHeader title={`Committee ${term}`} photo={{ src: "/photos/events/future-of-ai-in-healthcare/01.webp", alt: "Members and guests after the seminar in October 2026", position: "50% 70%" }}>The students who run the chapter this year.</PageHeader>
      <JumpNav phoneOnly label="Parts of this page" items={parts} />
      <section className="section" id="officers">
        <div className="wrap">
          <div className="section__head"><h2>Officers</h2></div>
          <ul className="people">{of("officers").flatMap((t) => t.people).map((p) => <Person key={p.id} person={p} />)}</ul>
        </div>
      </section>
      <section className="section section--tint" id="committees">
        <div className="wrap">
          <div className="section__head"><h2>Committees</h2></div>
          <div className="teams">{of("committee").map((c) => (
            <section key={c.name}>
              <h3>{c.name}</h3>
              <ul className="people people--row">{c.people.map((p) => <Person key={p.id} person={p} />)}</ul>
            </section>
          ))}</div>
        </div>
      </section>
      <section className="section" id="members">
        <div className="wrap">
          <div className="section__head"><h2>Members</h2></div>
          <div className="groups">{of("group").map((g) => <section key={g.name}><h3>{g.name}</h3><ul className="people people--small">{g.people.map((p) => <Person key={p.id} person={p} />)}</ul></section>)}</div>
        </div>
      </section>
      <section className="section section--tint" id="past-leaders">
        <div className="wrap">
          <div className="section__head"><h2>Past leaders</h2></div>
          <table className="table">
            <thead><tr><th scope="col">Term</th><th scope="col">Chairperson</th><th scope="col">General Secretary</th><th scope="col">Treasurer</th></tr></thead>
            <tbody>{pastLeaders.map((p) => (
              <tr key={p.term}>
                <th scope="row">{p.term}</th>
                <td data-label="Chairperson">{p.chair}</td>
                <td data-label="General Secretary">{p.secretary}</td>
                <td data-label="Treasurer">{p.treasurer}</td>
              </tr>
            ))}</tbody>
          </table>
          <p className="table__note">Dr. M. Sohel Rahman, Professor of CSE at BUET, was named as chapter advisor on committees from 2019–20 to 2024.</p>
        </div>
      </section>
      <Onward href="/membership" title="Join the chapter" photo="/photos/events/club-fair-2026/02.webp">See who can apply and how recruitment works.</Onward>
    </>
  );
}
