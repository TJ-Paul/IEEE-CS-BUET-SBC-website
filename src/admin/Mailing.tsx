"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { sendUpdate, unsubscribe, useAllEvents, useSubscribers, useUpdates } from "@/data/demo";
import { type ChapterEvent, eventHref, formatDate, formatTime, isAhead } from "@/data/events";
import { Desk, useBuilt } from "./Frame";
import { Ask, count, download, moment } from "./kit";

/** A first draft of the email about an event. */
const about = (e: ChapterEvent) => ({
  subject: e.title,
  body: `Hello,\n\n${e.summary}\n\n${[formatDate(e), formatTime(e), e.venue].filter(Boolean).join(", ")}\n\n${e.registration?.open ? "Register" : "Read more"}: ${location.origin}${asset(eventHref(e))}\n\nSee you there,\n${site.shortName}`,
});

/** People who asked for news, and the emails written to them. */
export function Mailing() {
  const readers = useSubscribers(), sent = useUpdates(), ahead = useAllEvents(useBuilt().events).filter((e) => !e.draft && isAhead(e)).reverse();
  const first = useSearchParams().get("event") ?? "", start = ahead.find((e) => e.slug === first);
  const [event, setEvent] = useState(start ? first : ""), [mail, setMail] = useState(start ? about(start) : { subject: "", body: "" }), [note, setNote] = useState<{ error?: string; saved?: string }>({});
  const people = count(readers.length, "person", "people"), ready = mail.subject.trim() && mail.body.trim() && readers.length > 0;
  const send = () => {
    const error = sendUpdate(mail.subject.trim(), mail.body.trim());
    setNote(error ? { error } : { saved: `Marked as sent to ${people}. In the demo no email leaves this browser.` });
    if (!error) { setMail({ subject: "", body: "" }); setEvent(""); }
  };
  return (
    <Desk title="Email updates">
      <p>Visitors join the list from the foot of every page. Nobody needs an account.</p>
      <section><h2>Write an update</h2>
        <div className="mailing">
          <div className="form">
            <div className="field"><label htmlFor="about">About</label>
              <select id="about" value={event} onChange={(x) => { setEvent(x.target.value); const e = ahead.find((y) => y.slug === x.target.value); if (e) setMail(about(e)); }}><option value="">Something else</option>{ahead.map((e) => <option key={e.slug} value={e.slug}>{e.title}</option>)}</select>
              <p className="field__hint">Choosing an event writes a first draft for you.</p></div>
            <div className="field"><label htmlFor="subject">Subject</label><input id="subject" value={mail.subject} maxLength={150} onChange={(e) => { setMail({ ...mail, subject: e.target.value }); setNote({}); }} /></div>
            <div className="field"><label htmlFor="body">Message</label><textarea id="body" rows={11} value={mail.body} onChange={(e) => { setMail({ ...mail, body: e.target.value }); setNote({}); }} /></div>
            <div>
              {ready ? <Ask calm label={`Send to ${people}`} question={`Send it to ${people} now?`} yes="Send" no="Not yet" run={send} /> : <p>{readers.length ? "Write a subject and a message to send it." : "Nobody is on the list yet."}</p>}
              <p role="status">{note.saved && <span className="saved">{note.saved}</span>}</p><p role="alert">{note.error && <span className="field__error">{note.error}</span>}</p>
            </div>
          </div>
          <div className="letter" aria-label="How it will look" role="group">
            <p className="letter__from">From {site.shortName}</p>
            <h3>{mail.subject || "Subject"}</h3>
            <div>{(mail.body || "Your message appears here as you write.").split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>
            <p className="letter__end">You get this because you signed up on our website. <Link href="/unsubscribe">Leave the list</Link></p>
          </div>
        </div>
      </section>
      <section><h2>Sent</h2>
        {sent.length ? sent.map((u) => <details className="more-fields" key={u.id}><summary>{u.subject}<span>{moment(u.created)}, to {count(u.to, "person", "people")}</span></summary><div><p className="letter__text">{u.body}</p></div></details>) : <p>No update has been sent.</p>}
      </section>
      <section>
        <div className="admin-head"><h2>On the list</h2>{readers.length > 0 && <button type="button" className="btn btn--line" onClick={() => download("mailing-list", ["Email", "Joined", "Language"], readers.map((r) => [r.email, moment(r.created), r.lang === "bn" ? "Bangla" : "English"]))}>Download for Excel</button>}</div>
        {readers.length ? <ul className="rows">{readers.map((r) => <li key={r.email}><div><strong>{r.email}</strong><p>Joined {moment(r.created)}{r.lang === "bn" && ", reads Bangla"}</p></div><Ask label="Remove" question="Take them off?" yes="Remove" run={() => { unsubscribe(r.email); }} /></li>)}</ul> : <p>Nobody is on the list yet.</p>}
      </section>
    </Desk>
  );
}
