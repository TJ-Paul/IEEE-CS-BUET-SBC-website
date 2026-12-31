"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { asset } from "@/content/asset";
import { savePeople, usePeople } from "@/data/demo";
import { type Person, portrait } from "@/data/people";
import { Desk, useBuilt } from "./Frame";
import { Ask, Field, Form, Move, newId, of, type Outcome, Pick, Portrait } from "./kit";

export function PeopleList() {
  const all = usePeople(useBuilt().people);
  const move = (id: string, by: -1 | 1) => {
    const list = [...all.people], at = list.findIndex((p) => p.id === id);
    let next = at + by;
    while (list[next] && list[next].team !== list[at].team) next += by;
    if (!list[next]) return;
    [list[at], list[next]] = [list[next], list[at]];
    savePeople({ ...all, people: list });
  };
  return (
    <Desk title={`People, ${all.term}`} side={<Link className="btn btn--blue" href="/admin/people/edit">Add a person</Link>}>
      {all.teams.map((t) => {
        const people = all.people.filter((p) => p.team === t.name);
        return (
          <section key={t.name}><h2>{t.name}</h2>
            {people.length ? <ul className="rows rows--people">{people.map((p, i) => (
              <li key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.photo ? <img src={asset(portrait(p.photo))} alt="" width={48} height={60} loading="lazy" /> : <span className="rows__none" />}
                <div><Link href={`/admin/people/edit?id=${p.id}`}>{p.name}</Link>{p.role && <p>{p.role}</p>}</div>
                <Move name={p.name} first={i === 0} last={i === people.length - 1} run={(by) => move(p.id, by)} />
              </li>
            ))}</ul> : <p>Nobody yet.</p>}
          </section>
        );
      })}
    </Desk>
  );
}

/** Accepts a full address or only the name used on the site. Null if it is neither. */
function profile(text: string, site: "linkedin.com/in/" | "github.com/") {
  if (!text) return undefined;
  const name = text.replace(/^https?:\/\//, "").replace(/^(www\.|[a-z]{2}\.)/, "").replace(site, "").replace(/^@/, "").replace(/[/?#].*$/, "");
  return /^[\p{L}\p{N}_%.-]{1,100}$/u.test(name) && !/\.com$/.test(name) ? `https://${site === "github.com/" ? "" : "www."}${site}${name}` : null;
}

export function EditPerson() {
  const asked = useSearchParams(), id = asked.get("id"), router = useRouter(), all = usePeople(useBuilt().people), p = all.people.find((x) => x.id === id);
  const put = (person: Person) => savePeople({ ...all, people: p ? all.people.map((x) => (x === p ? person : x)) : [...all.people, person] });
  if (id && !p) return <Desk title="Person not found" back={{ href: "/admin/people", label: "Everyone" }}><p>They may have been removed.</p></Desk>;
  const save = (form: FormData): Outcome => {
    const name = of(form, "name"), linkedin = profile(of(form, "linkedin"), "linkedin.com/in/"), github = profile(of(form, "github"), "github.com/");
    if (!name) return { error: "Enter a name." };
    if (linkedin === null) return { error: "Enter the LinkedIn address of their profile, such as linkedin.com/in/name." };
    if (github === null) return { error: "Enter the GitHub address of their profile, such as github.com/name." };
    const person: Person = { ...p, id: p?.id ?? newId(name, all.people.map((x) => x.id)), name, team: of(form, "team"), role: of(form, "role") || undefined, linkedin, github };
    const error = put(person);
    if (error) return { error };
    if (!p) router.push(`/admin/people/edit?id=${person.id}&added=1`);
    return { saved: "Saved. The site shows it now." };
  };
  return (
    <Desk title={p?.name ?? "Add a person"} back={{ href: "/admin/people", label: "Everyone" }} side={p && <Link className="btn btn--line" href="/team">See the committee page</Link>}>
      {p && asked.get("added") && <p className="admin-note">Added, and on the site. You can add their photograph now.</p>}
      <div className={p ? "admin-pair" : undefined}>
        <Form key={id} save={save} button={p ? "Save person" : "Add person"}>
          <Field label="Name" name="name" value={p?.name} required />
          <Pick label="Team" name="team" value={p?.team} options={all.teams.map((t) => [t.name, t.name])} />
          <Field label="Position" name="role" value={p?.role} hint="Such as Chairperson or Coordinator. Leave empty for members." />
          <Field label="LinkedIn" name="linkedin" value={p?.linkedin} placeholder="linkedin.com/in/name" hint="Only with their agreement." />
          <Field label="GitHub" name="github" value={p?.github} placeholder="github.com/name" />
        </Form>
        {p && <Portrait key={p.id} photo={p.photo} save={(photo) => put({ ...p, photo })} />}
      </div>
      {p && <section className="danger"><Ask label="Remove this person" question={`Remove ${p.name} from the site?`} yes="Remove" run={() => { savePeople({ ...all, people: all.people.filter((x) => x !== p) }); router.push("/admin/people"); }} /></section>}
    </Desk>
  );
}
