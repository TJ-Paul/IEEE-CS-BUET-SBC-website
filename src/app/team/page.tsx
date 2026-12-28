import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Person } from "@/components/Person";
import { committees, members, officers, pastLeaders, term } from "@/content/team";

export const metadata: Metadata = { title: "Committee", description: `The ${term} executive committee of the IEEE Computer Society chapter at BUET, and its past leaders.` };

export default function Team() {
  return (
    <>
      <PageHeader title={`Committee ${term}`}>The students who run the chapter this year.</PageHeader>
      <section className="section">
        <div className="wrap split">
          <h2>Officers</h2>
          <ul className="people">{officers.map((m) => <Person key={m.role} member={m} />)}</ul>
        </div>
      </section>
      <section className="section section--tint">
        <div className="wrap">
          <div className="section__head"><h2>Committees</h2></div>
          <table className="table">
            <thead><tr><th scope="col">Committee</th><th scope="col">Chair</th><th scope="col">Coordinator</th><th scope="col">Executive</th></tr></thead>
            <tbody>{committees.map((c) => (
              <tr key={c.name}>
                <th scope="row">{c.name}</th>
                <td data-label="Chair">{c.chair}</td>
                <td data-label="Coordinator">{c.coordinators}</td>
                <td data-label="Executive">{c.executive}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>Members</h2>
          <div className="rolls">{members.map((g) => <div key={g.group}><h3>{g.group}</h3><ul>{g.names.map((n) => <li key={n}>{n}</li>)}</ul></div>)}</div>
        </div>
      </section>
      <section className="section section--tint">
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
    </>
  );
}
