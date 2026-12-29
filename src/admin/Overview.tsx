"use client";

import Link from "next/link";
import { useAllEvents, useChapter, useEntries, usePeople, useSubscribers, useTaken } from "@/data/demo";
import { formatDate, formatTime, isAhead } from "@/data/events";
import { Desk, useBuilt } from "./Frame";
import { count } from "./kit";

export function Overview() {
  const built = useBuilt(), events = useAllEvents(built.events), { people } = usePeople(built.people), { applications: a, openNow } = useChapter(built.chapter, built.today);
  const ahead = events.filter((e) => !e.draft && isAhead(e)).reverse(), taken = useTaken(), readers = useSubscribers().length;
  const fresh = (list: { status: string }[]) => (list.some((e) => e.status === "new") ? `${list.filter((e) => e.status === "new").length} new` : "Nothing new") + `, ${list.length} in all`;
  const jobs = [
    { href: "/admin/messages", label: "Messages", text: fresh(useEntries("message")) },
    { href: "/admin/applications", label: "Applications", text: fresh(useEntries("application")) },
    { href: "/admin/updates", label: "Email updates", text: count(readers, "person", "people") + " on the list" },
  ];
  // What would make the public site better, worked out from what is missing
  const gaps = [
    { n: events.filter((e) => e.draft).length, one: "draft is waiting to be finished", many: "drafts are waiting to be finished", href: "/admin/events?show=drafts" },
    { n: events.filter((e) => !e.draft && !isAhead(e) && !e.photos).length, one: "past event has no photographs", many: "past events have no photographs", href: "/admin/events?show=unpictured" },
    { n: people.filter((p) => !p.photo).length, one: "person has no photograph", many: "people have no photograph", href: "/admin/people" },
  ].filter((g) => g.n);
  return (
    <Desk title="Overview" side={<Link className="btn btn--blue" href="/admin/events/edit">Add an event</Link>}>
      <ul className="tiles">{jobs.map((j) => <li key={j.href}><Link href={j.href}><strong>{j.label}</strong><span>{j.text}</span></Link></li>)}</ul>
      <section>
        <h2>Coming up</h2>
        {ahead.length ? <ul className="rows">{ahead.map((e) => (
          <li key={e.slug}><div><Link href={`/admin/events/edit?event=${e.slug}`}>{e.title}</Link><p>{[formatDate(e), formatTime(e), e.venue].filter(Boolean).join(", ")}</p></div>
            {e.registration?.open && !e.registration.link && <Link href={`/admin/registrations?event=${e.slug}`}>{taken[e.slug] ?? 0}{e.registration.seats ? ` of ${e.registration.seats}` : ""} registered</Link>}</li>
        ))}</ul> : <p>No event is announced. <Link href="/admin/events/edit">Add the next one</Link> and it appears on the home and events pages.</p>}
      </section>
      <section>
        <h2>Applications</h2>
        <p>{openNow ? `Open to ${a.who}${a.closes ? ` until ${formatDate({ date: a.closes })}` : ""}.` : "Closed."} <Link href="/admin/membership">Change</Link></p>
      </section>
      {gaps.length > 0 && <section>
        <h2>To improve</h2>
        <ul className="plain-list">{gaps.map((g) => <li key={g.one}><Link href={g.href}>{g.n} {g.n === 1 ? g.one : g.many}</Link></li>)}</ul>
      </section>}
    </Desk>
  );
}
