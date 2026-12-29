"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { deleteEvent, saveEvent, useAllEvents } from "@/data/demo";
import { type ChapterEvent, dhakaToday, eventHref, formatDate, hasPage, isAhead, kinds, type Kind } from "@/data/events";
import { Desk, useBuilt } from "./Frame";
import { Ask, Choices, Field, Form, lines, newId, of, type Outcome, PhotoDesk, Pick, some, Tick, web } from "./kit";

type Show = "all" | "ahead" | "drafts" | "unpictured";
const shows: Record<Show, { label: string; fits: (e: ChapterEvent) => boolean }> = {
  all: { label: "All", fits: () => true },
  ahead: { label: "Upcoming", fits: (e) => !e.draft && isAhead(e) },
  drafts: { label: "Drafts", fits: (e) => Boolean(e.draft) },
  unpictured: { label: "No photographs", fits: (e) => !e.draft && !isAhead(e) && !e.photos },
};

export function EventList() {
  const all = useAllEvents(useBuilt().events), asked = useSearchParams().get("show") as Show;
  const [show, setShow] = useState<Show>(asked in shows ? asked : "all"), [q, setQ] = useState("");
  const found = all.filter((e) => `${e.title} ${e.partners ?? ""} ${e.date}`.toLowerCase().includes(q.trim().toLowerCase())), list = found.filter(shows[show].fits);
  return (
    <Desk title="Events" side={<Link className="btn btn--blue" href="/admin/events/edit">Add an event</Link>}>
      <div className="field admin-search"><label htmlFor="q">Find an event</label><input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Title, partner or year" /></div>
      <Choices label="Show" now={show} pick={setShow} options={(Object.keys(shows) as Show[]).map((s) => ({ value: s, label: shows[s].label, count: found.filter(shows[s].fits).length }))} />
      {!list.length && <p>No event here.</p>}
      <ul className="rows">{list.map((e) => (
        <li key={e.slug}><div><Link href={`/admin/events/edit?event=${e.slug}`}>{e.title}</Link><p>{formatDate(e)}, {e.type.toLowerCase()}</p></div><span>{e.draft ? "Draft" : isAhead(e) ? "Upcoming" : e.photos ? `${e.photos.length} photos` : e.poster ? "Poster only" : ""}</span></li>
      ))}</ul>
    </Desk>
  );
}

function Registration({ of: r }: { of: ChapterEvent["registration"] }) {
  const [now, setNow] = useState(!r ? "none" : r.link ? "link" : r.open ? "site" : "closed");
  return (
    <>
      <div className="field"><label htmlFor="registration">Registration</label>
        <select id="registration" name="registration" value={now} onChange={(e) => setNow(e.target.value)}><option value="none">Not needed</option><option value="site">Open, on this site</option><option value="link">Open, on another site</option><option value="closed">Closed</option></select></div>
      {(now === "site" || now === "closed") && <div className="opens"><Field label="Number of places" name="seats" type="number" min={1} value={r?.seats} hint="Leave empty for no limit." /></div>}
      {now === "link" && <div className="opens"><Field label="Where people register" name="registrationLink" type="url" value={r?.link} placeholder="https://" /></div>}
    </>
  );
}

/** Reads the form. Gives the event, or what has to be put right. */
function eventFrom(form: FormData, was: ChapterEvent | undefined, taken: string[]): ChapterEvent | string {
  const title = of(form, "title"), date = of(form, "date"), summary = of(form, "summary"), start = of(form, "start"), end = of(form, "end");
  if (!title || !date || !summary) return "Enter a title, a date and one sentence about the event.";
  if (end && !start) return "Enter a starting time as well as the ending time.";
  const links: NonNullable<ChapterEvent["links"]> = [];
  for (const l of lines(of(form, "links"))) {
    const at = l.lastIndexOf("|"), label = l.slice(0, at).trim(), href = l.slice(at + 1).trim();
    if (at < 1 || !label || !(web(href) || /^\/[a-z]/.test(href))) return `Write each link as “Name | https://address”. This one could not be read: ${l}`;
    links.push({ label, href });
  }
  const results: NonNullable<ChapterEvent["results"]> = [];
  for (const l of lines(of(form, "results"))) {
    if (l.startsWith("#")) { results.push({ heading: l.replace(/^#+\s*/, ""), rows: [] }); continue; }
    const at = l.indexOf(":");
    if (at < 1 || !results.length) return `Start the results with a “# Heading” line, then write each as “Place: name”. This one could not be read: ${l}`;
    results.at(-1)!.rows.push([l.slice(0, at).trim(), l.slice(at + 1).trim()]);
  }
  const slides = of(form, "slides"), recording = of(form, "recording"), mode = of(form, "registration"), link = of(form, "registrationLink"), seats = Math.floor(Number(of(form, "seats"))) || undefined;
  for (const [what, address] of [["slides", slides], ["recording", recording]]) if (address && !web(address)) return `The address of the ${what} must start with https://`;
  if (mode === "link" && !web(link)) return "Enter the address where people register. It must start with https://";
  const text = (name: string) => of(form, name) || undefined;
  return {
    ...was, slug: was?.slug ?? newId(title, taken), title, date, summary, type: of(form, "type") as Kind,
    when: text("when"), start: text("start"), end: text("end"), venue: text("venue"), partners: text("partners"), summaryBn: text("summaryBn"),
    speakers: some(lines(of(form, "speakers"))), details: some(of(form, "details").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)), results: some(results), links: some(links),
    slides: slides || undefined, recording: recording || undefined,
    registration: mode === "site" ? { open: true, seats } : mode === "link" ? { open: true, link } : mode === "closed" ? { open: false, seats } : undefined,
    draft: form.get("draft") ? true : undefined,
  };
}

export function EditEvent() {
  const asked = useSearchParams(), slug = asked.get("event"), router = useRouter();
  const all = useAllEvents(useBuilt().events), kept = all.find((e) => e.slug === slug), e: Partial<ChapterEvent> = kept ?? { date: dhakaToday() };
  if (slug && !kept) return <Desk title="Event not found" back={{ href: "/admin/events", label: "All events" }}><p>It may have been deleted.</p></Desk>;
  const save = (form: FormData): Outcome => {
    const event = eventFrom(form, kept, [...all.map((x) => x.slug), "preview"]);
    if (typeof event === "string") return { error: event };
    const error = saveEvent(event);
    if (error) return { error };
    if (!kept) router.push(`/admin/events/edit?event=${event.slug}&added=1`);
    return { saved: event.draft ? "Saved as a draft. It is not on the site yet." : "Saved. The site shows it now." };
  };
  return (
    <Desk title={kept?.title ?? "Add an event"} back={{ href: "/admin/events", label: "All events" }}
      side={kept && !kept.draft && hasPage(kept) && <Link className="btn btn--line" href={eventHref(kept)}>See it on the site</Link>}>
      {kept && asked.get("added") && <p className="admin-note">{kept.draft ? "Added as a draft." : <>Added, and on the site. {isAhead(kept) && <Link href={`/admin/updates?event=${kept.slug}`}>Email the people on the list</Link>}{isAhead(kept) && "."}</>} You can put photographs on it below.</p>}
      <Form key={slug} save={save} button={kept ? "Save event" : "Add event"}>
        <Tick label="Draft" name="draft" on={e.draft} hint="Keep it off the site until it is ready." />
        <Field label="Title" name="title" value={e.title} required />
        <div className="two"><Pick label="Kind" name="type" value={e.type} options={kinds.map((k) => [k, k])} /><Field label="Date" name="date" type="date" value={e.date} required hint="The last day, if it runs over several." /></div>
        <div className="two"><Field label="Starts" name="start" type="time" value={e.start} /><Field label="Ends" name="end" type="time" value={e.end} /></div>
        <Field label="Venue" name="venue" value={e.venue} />
        <Field label="In one sentence" name="summary" value={e.summary} rows={2} required hint="Shown in the list of events and at the top of its page." />
        <Registration of={e.registration} />
        <details className="more-fields" open={Boolean(kept?.details || kept?.speakers)}>
          <summary>More about it</summary>
          <div>
            <Field label="The sentence in Bangla" name="summaryBn" value={e.summaryBn} rows={2} lang="bn" hint="For the Bangla pages. English is shown if this is empty." />
            <Field label="Date as shown" name="when" value={e.when} hint="Only for several days or an unknown day, such as “3 to 5 May 2027” or “May 2027”." />
            <Field label="Speakers" name="speakers" value={e.speakers?.join("\n")} rows={3} hint="One on each line, with their position: “Name, Company”." />
            <Field label="Partners" name="partners" value={e.partners} />
            <Field label="Description" name="details" value={e.details?.join("\n\n")} rows={6} hint="Leave an empty line between paragraphs." />
            <Field label="Results" name="results" value={e.results?.map((x) => [`# ${x.heading}`, ...x.rows.map(([k, v]) => `${k}: ${v}`)].join("\n")).join("\n")} rows={4} hint="A heading after #, then one place on each line: “# Winners”, “Champion: Team name”." />
            <Field label="Slides" name="slides" type="url" value={e.slides} placeholder="https://" hint="An address anyone can open, such as a shared Google Drive link." />
            <Field label="Recording" name="recording" type="url" value={e.recording} placeholder="https://" hint="A YouTube recording plays on the page. Any other address becomes a button." />
            <Field label="Other links" name="links" value={e.links?.map((l) => `${l.label} | ${l.href}`).join("\n")} rows={2} hint="One on each line: “Name | https://address”." />
          </div>
        </details>
      </Form>
      {kept && <>
        <section><h2>Photographs</h2><p>The first is the cover. A poster is used only when there are no photographs.</p>
          <PhotoDesk key={kept.slug} slug={kept.slug} photos={kept.photos ?? []} poster={kept.poster} save={(photos, poster) => saveEvent({ ...kept, photos: some(photos), poster })} /></section>
        <section className="danger">
          {kept.registration && !kept.registration.link && <Link className="text-button" href={`/admin/registrations?event=${kept.slug}`}>See who registered</Link>}
          <Ask label="Delete this event" question="Delete it with its photographs?" run={() => { deleteEvent(kept.slug); router.push("/admin/events"); }} />
        </section>
      </>}
    </Desk>
  );
}
