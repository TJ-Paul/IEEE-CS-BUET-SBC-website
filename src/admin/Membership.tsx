"use client";

import Link from "next/link";
import { saveChapter, useChapter, usePeople } from "@/data/demo";
import type { Chapter, Voice } from "@/data/people";
import { Desk, useBuilt } from "./Frame";
import { Ask, Field, Form, newId, of, type Outcome, Pick, Tick } from "./kit";

export function Membership() {
  const built = useBuilt(), { openNow, ...chapter } = useChapter(built.chapter, built.today), { applications: a, voices } = chapter;
  const photos = usePeople(built.people).people.filter((p) => p.photo && !p.photo.startsWith("data:")).map((p): [string, string] => [p.photo!, p.name]);
  const put = (next: Partial<Chapter>, saved: string): Outcome => { const error = saveChapter({ ...chapter, ...next }); return error ? { error } : { saved }; };
  const saveApplications = (form: FormData) => {
    const open = Boolean(form.get("open"));
    return put({ applications: { open, who: of(form, "who"), closes: of(form, "closes") || undefined } }, open ? "Saved. Applications are open." : "Saved. Applications are closed.");
  };
  const story = (v?: Voice) => {
    const id = v?.id ?? "new", options: [string, string][] = [["", "No photograph"], ...photos];
    if (v?.photo && !photos.some(([p]) => p === v.photo)) options.push([v.photo, v.name]);
    const save = (form: FormData) => {
      const voice: Voice = { id: v?.id ?? newId(of(form, "name"), voices.map((x) => x.id)), name: of(form, "name"), detail: of(form, "detail"), text: of(form, "text"), textBn: of(form, "textBn") || undefined, quote: form.get("quote") ? true : undefined, photo: of(form, "photo") || undefined };
      return put({ voices: v ? voices.map((x) => (x.id === v.id ? voice : x)) : [...voices, voice] }, "Saved. The Membership page shows it now.");
    };
    return (
      <Form save={save} button={v ? "Save story" : "Add story"} clear={!v}>
        <Field id={`name-${id}`} label="Name" name="name" value={v?.name} required />
        <Field id={`detail-${id}`} label="Who they are" name="detail" value={v?.detail} required hint="Such as “Treasurer, 2023”." />
        <Tick id={`quote-${id}`} label="These are their own words" name="quote" on={v?.quote} hint="Shown as a quotation. Tick it only if they wrote or said exactly this." />
        <Field id={`text-${id}`} label="Text" name="text" value={v?.text} rows={4} required hint="Two or three sentences." />
        <Field id={`textBn-${id}`} label="The same in Bangla" name="textBn" value={v?.textBn} rows={4} lang="bn" />
        <Pick id={`photo-${id}`} label="Photograph" name="photo" value={v?.photo} options={options} />
      </Form>
    );
  };
  return (
    <Desk title="Membership" side={<Link className="btn btn--line" href="/membership">See the Membership page</Link>}>
      <section><h2>Applications</h2>
        {a.open && !openNow && <p className="admin-note">The closing date has passed, so the site shows applications as closed.</p>}
        <Form save={saveApplications} button="Save">
          <Tick label="Applications are open" name="open" on={a.open} hint="Shows the form on the site, with buttons to it on the home and Membership pages." />
          <Field label="Who can apply" name="who" value={a.who} required />
          <Field label="Last day to apply" name="closes" type="date" value={a.closes} hint="Applications close by themselves after this day. Leave empty to close them yourself." />
        </Form>
      </section>
      <section><h2>Member stories</h2><p>Shown on the Membership page. Ask each person before you publish.</p>
        {voices.map((v) => <details className="more-fields" key={v.id}><summary>{v.name}<span>{v.detail}</span></summary><div>{story(v)}<div><Ask label="Delete this story" question="Delete it?" run={() => { put({ voices: voices.filter((x) => x !== v) }, ""); }} /></div></div></details>)}
        <details className="more-fields"><summary>Add a story</summary><div>{story()}</div></details>
      </section>
    </Desk>
  );
}
