"use client";

import { useSearchParams } from "next/navigation";
import { useState, ViewTransition } from "react";
import { changeEntry, deleteEntry, type Entry, statuses, useAllEvents, useEntries } from "@/data/demo";
import { type FormKind, forms } from "@/data/forms";
import { Ask, Choices, count, download, moment } from "./kit";
import { Desk, useBuilt } from "./Frame";

const titles: Record<FormKind, string> = { message: "Messages", application: "Applications", registration: "Registrations" };
const empty: Record<FormKind, string> = {
  message: "Messages from the Contact page appear here.",
  application: "Applications appear here. Open or close them under Membership.",
  registration: "Registrations appear here. Turn them on when you edit an upcoming event.",
};
const word = (s: string) => s[0].toUpperCase() + s.slice(1);
const labels = (kind: FormKind) => forms[kind].filter((f) => f.name !== "name" && f.name !== "email").map((f) => [f.name, f.label.en.replace(" (optional)", "")] as const);

function reply(e: Entry, event?: string) {
  const subject = e.kind === "message" ? `Re: ${e.answers.subject ?? "Your message"}` : e.kind === "application" ? "Your application to IEEE CS BUET" : `Your registration for ${event ?? "our event"}`;
  const quoted = e.kind === "message" ? `\n\n\nYou wrote:\n${e.answers.message}` : "";
  return `mailto:${encodeURIComponent(e.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Dear ${e.name},\n\n${quoted}`.slice(0, 1500))}`;
}

/** Messages, applications or registrations, newest first. */
export function Inbox({ kind }: { kind: FormKind }) {
  const all = useEntries(kind), events = useAllEvents(useBuilt().events), title = (slug?: string) => events.find((e) => e.slug === slug)?.title ?? slug;
  const [event, setEvent] = useState(useSearchParams().get("event") ?? ""), [status, setStatus] = useState("");
  const here = all.filter((e) => !event || e.event === event), list = here.filter((e) => !status || e.status === status);
  const held = [...new Set([...all.map((e) => e.event!), ...(event ? [event] : [])])];
  const save = () => download(kind === "registration" && event ? `registrations-${event}` : `${kind}s`, ["Name", "Email", "Received", "Status", ...(kind === "registration" ? ["Event"] : []), ...labels(kind).map(([, l]) => l), ...(kind === "application" ? ["Notes"] : [])],
    list.map((e) => [e.name, e.email, moment(e.created), word(e.status), ...(kind === "registration" ? [title(e.event) ?? ""] : []), ...labels(kind).map(([n]) => e.answers[n] ?? ""), ...(kind === "application" ? [e.note ?? ""] : [])]));
  return (
    <Desk title={titles[kind]} side={list.length > 0 && <button type="button" className="btn btn--line" onClick={save}>Download for Excel</button>}>
      {kind === "registration" && all.length > 0 && (
        <div className="field admin-event"><label htmlFor="event">Event</label><select id="event" value={event} onChange={(e) => setEvent(e.target.value)}><option value="">All events</option>{held.map((s) => <option key={s} value={s}>{title(s)}</option>)}</select></div>
      )}
      {all.length > 0 && <Choices label="Status" now={status} pick={setStatus} options={[{ value: "", label: "All", count: here.length }, ...statuses[kind].map((s) => ({ value: s, label: word(s), count: here.filter((e) => e.status === s).length }))]} />}
      {!list.length && <p>{all.length ? "Nothing here with this choice." : empty[kind]}</p>}
      <p className="unseen" role="status">{count(list.length, "entry", "entries")}</p>
      <ul className="entries">{list.map((e) => (
        <ViewTransition key={e.id}><li>
          <div className="entries__head">
            <h2>{e.name}</h2>
            <span className="status"><label className="unseen" htmlFor={`status-${e.id}`}>Status of {e.name}</label>
              <select id={`status-${e.id}`} value={e.status} data-status={e.status} onChange={(x) => changeEntry(e.id, { status: x.target.value })}>{statuses[kind].map((s) => <option key={s} value={s}>{word(s)}</option>)}</select></span>
          </div>
          <p className="entries__meta"><a href={`mailto:${e.email}`}>{e.email}</a><span>{moment(e.created)}</span>{e.event && !event && <span>{title(e.event)}</span>}</p>
          <dl>{labels(kind).filter(([n]) => e.answers[n]).map(([n, l]) => <div key={n}><dt>{l}</dt><dd>{e.answers[n]}</dd></div>)}</dl>
          {kind === "application" && <div className="field entries__note"><label htmlFor={`note-${e.id}`}>Notes for the committee</label><textarea id={`note-${e.id}`} rows={2} defaultValue={e.note} onBlur={(x) => { const note = x.target.value.trim(); if (note !== (e.note ?? "")) changeEntry(e.id, { note: note || undefined }); }} /></div>}
          <div className="entries__tools"><a className="text-button" href={reply(e, title(e.event))}>Reply by email</a><Ask label={`Delete ${kind}`} question="Delete it for good?" run={() => deleteEntry(e.id)} /></div>
        </li></ViewTransition>
      ))}</ul>
    </Desk>
  );
}
