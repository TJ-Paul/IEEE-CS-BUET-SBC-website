"use client";

import { type FormEvent, type ReactNode, startTransition, useEffect, useId, useRef, useState, ViewTransition } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import { asset } from "@/content/asset";
import { type EventPhoto, photoSrc } from "@/data/events";
import { portrait } from "@/data/people";

/** How saving went. */
export type Outcome = { error?: string; saved?: string } | undefined;
export const of = (form: FormData, name: string) => String(form.get(name) ?? "").replace(/\r\n/g, "\n").trim();
export const lines = (text: string) => text.split("\n").map((l) => l.trim()).filter(Boolean);
/** Leaves a field out when it is empty. */
export const some = <T,>(list: T[]) => (list.length ? list : undefined);
export const web = (address: string) => { try { return /^https?:$/.test(new URL(address).protocol); } catch { return false; } };
const plain = (text: string) => text.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
/** A name for the address of a page, not used by anything else. */
export function newId(text: string, taken: string[]) {
  const wanted = plain(text) || "item";
  let id = wanted, n = 2;
  while (taken.includes(id)) id = `${wanted}-${n++}`;
  return id;
}
export const moment = (t: number) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).format(t);
export const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

type FieldProps = { label: string; name: string; value?: string | number; hint?: string; type?: string; rows?: number; required?: boolean; placeholder?: string; autoComplete?: string; lang?: string; id?: string; min?: number };
export function Field({ label, name, value, hint, rows, id = name, ...rest }: FieldProps) {
  const common = { id, name, defaultValue: value, "aria-describedby": hint ? `${id}-hint` : undefined, ...rest };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea {...common} rows={rows} /> : <input {...common} />}
      {hint && <p className="field__hint" id={`${id}-hint`}>{hint}</p>}
    </div>
  );
}
export const Pick = ({ label, name, value, options, id = name }: { label: string; name: string; value?: string; options: [string, string][]; id?: string }) => (
  <div className="field"><label htmlFor={id}>{label}</label><select id={id} name={name} defaultValue={value}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
);
export const Tick = ({ label, name, on, hint, id = name }: { label: string; name: string; on?: boolean; hint?: string; id?: string }) => (
  <div className="field tick"><label htmlFor={id}><input id={id} name={name} type="checkbox" defaultChecked={on} /><span>{label}{hint && <small>{hint}</small>}</span></label></div>
);

/** Says how saving went, and warns before unsaved changes are left behind. */
export function Form({ save, button, children, clear }: { save: (form: FormData) => Outcome; button: string; children: ReactNode; /** Empties the form once saved. */ clear?: boolean }) {
  const [result, setResult] = useState<Outcome>(), [changed, setChanged] = useState(false), title = useId();
  const router = useRouter(), ask = useRef<HTMLDialogElement>(null), leave = useRef(() => {});
  useEffect(() => {
    if (!changed) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    const stop = (e: Event, go: () => void) => { e.preventDefault(); e.stopPropagation(); leave.current = go; ask.current!.showModal(); };
    // Links inside the site do not load a new page, so the browser's own warning never shows for them
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin || a.pathname + a.search === location.pathname + location.search) return;
      const base = asset("/").replace(/\/$/, ""), to = a.pathname.slice(base.length) + a.search + a.hash;
      stop(e, () => router.push(to));
    };
    // The Back button, in browsers that let a page ask first
    const way = (window as unknown as { navigation?: EventTarget }).navigation;
    const step = (e: Event) => { const n = e as Event & { navigationType: string; destination: { key: string } }; if (n.navigationType === "traverse" && n.cancelable) stop(n, () => history.back()); };
    addEventListener("beforeunload", warn);
    document.addEventListener("click", click, true);
    way?.addEventListener("navigate", step);
    return () => { removeEventListener("beforeunload", warn); document.removeEventListener("click", click, true); way?.removeEventListener("navigate", step); };
  }, [changed, router]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const r = save(new FormData(e.currentTarget));
    setResult(r);
    if (r?.error) return;
    setChanged(false);
    if (clear) e.currentTarget.reset();
  };
  return (
    <form className="form admin-form" onSubmit={submit} onChange={() => setChanged(true)}>
      {children}
      <div className="admin-form__end">
        <button type="submit" className="btn btn--blue">{button}</button>
        <p role="status">{!changed && result?.saved && <span className="saved">{result.saved}</span>}</p>
        <p role="alert">{result?.error && <span className="field__error">{result.error}</span>}</p>
      </div>
      <dialog ref={ask} className="unsaved" aria-labelledby={title} onClick={(e) => { if (e.target === e.currentTarget) ask.current!.close(); }}>
        <h2 id={title}>Leave without saving?</h2>
        <p>Your changes on this screen will be lost.</p>
        <div className="actions">
          <button type="button" className="btn btn--blue" autoFocus onClick={() => ask.current!.close()}>Keep editing</button>
          <button type="button" className="btn btn--line" onClick={() => { flushSync(() => setChanged(false)); ask.current!.close(); leave.current(); }}>Leave</button>
        </div>
      </dialog>
    </form>
  );
}

/** Asks once more, in place, before anything is removed or sent. */
export function Ask({ label, question, yes = "Delete", no = "Keep", calm, run }: { label: string; question: string; yes?: string; no?: string; /** For the main action of a screen, not for deleting. */ calm?: boolean; run: () => void }) {
  const [asking, setAsking] = useState(false), red = calm ? "" : " text-button--red";
  return asking ? (
    <span key="ask" className={`fresh ask${calm ? " ask--main" : ""}`}>
      <span>{question}</span>
      <button type="button" className={calm ? "btn btn--blue" : `text-button${red}`} autoFocus onClick={() => { setAsking(false); startTransition(run); }}>{yes}</button>
      <button type="button" className="text-button" onClick={() => setAsking(false)}>{no}</button>
    </span>
  ) : <button key="first" type="button" className={`fresh ${calm ? "btn btn--blue" : `text-button${red}`}`} onClick={() => setAsking(true)}>{label}</button>;
}

/** Up and down buttons for the order people are shown in. */
export const Move = ({ name, first, last, run }: { name: string; first: boolean; last: boolean; run: (by: -1 | 1) => void }) => (
  <span className="move">
    <button type="button" disabled={first} aria-label={`Move ${name} up`} onClick={() => startTransition(() => run(-1))}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 12 5-5 5 5" /></svg></button>
    <button type="button" disabled={last} aria-label={`Move ${name} down`} onClick={() => startTransition(() => run(1))}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5" /></svg></button>
  </span>
);

/** A row of choices, always one line. */
export const Choices = <T extends string>({ label, options, now, pick }: { label: string; options: { value: T; label: string; count?: number }[]; now: T; pick: (value: T) => void }) => (
  <div className="browse"><ul className="kinds admin-kinds" aria-label={label}>{options.map((o) => (
    <li key={o.value}><button type="button" aria-pressed={o.value === now} onClick={() => startTransition(() => pick(o.value))}>{o.label}{o.count !== undefined && <span>{o.count}</span>}</button></li>
  ))}</ul></div>
);

/** A table Excel opens. Text that Excel would run as a formula is kept as text. */
export function download(name: string, heads: string[], rows: string[][]) {
  const cell = (v: string) => `"${(/^[=+\-@\t]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  const file = new Blob([`\ufeff${[heads, ...rows].map((r) => r.map(cell).join(",")).join("\r\n")}`], { type: "text/csv" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: `${name}.csv` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

const ACCEPT = "image/jpeg,image/png,image/webp";
/** Makes a photograph small enough to keep in the browser. */
async function shrink(file: File, longest: number, shape?: number) {
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" });
  // An upright portrait keeps the top of the picture, where the face is
  const across = shape ? Math.min(picture.width, picture.height * shape) : picture.width, down = shape ? across / shape : picture.height;
  const scale = Math.min(1, longest / Math.max(across, down)), w = Math.round(across * scale), h = Math.round(down * scale);
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), pen = canvas.getContext("2d")!;
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, w, h);
  pen.drawImage(picture, (picture.width - across) / 2, (picture.height - down) * .2, across, down, 0, 0, w, h);
  return { id: canvas.toDataURL("image/jpeg", .74), w, h };
}

/** Photographs of one event. Every change is saved at once. */
export function PhotoDesk({ slug, photos, poster, save }: { slug: string; photos: EventPhoto[]; poster?: EventPhoto; save: (photos: EventPhoto[], poster?: EventPhoto) => string | undefined }) {
  const [note, setNote] = useState(""), [errors, setErrors] = useState<string[]>([]), [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const keep = (next: EventPhoto[], as = poster) => {
    const wrong = save(next, as);
    setErrors(wrong ? [wrong] : []);
    setNote(wrong ? "" : "Saved");
    return !wrong;
  };
  const add = async (files: File[]) => {
    const wrong: string[] = [], added: EventPhoto[] = [];
    setErrors([]);
    for (const [i, file] of files.entries()) {
      setNote(`Adding ${i + 1} of ${files.length}`);
      try { added.push({ ...(await shrink(file, 1200)), alt: "" }); } catch { wrong.push(`${file.name} is not a photograph this browser can open.`); }
    }
    if (input.current) input.current.value = "";
    if (!added.length) setNote("");
    else if (!keep([...photos, ...added])) return;
    if (wrong.length) setErrors(wrong);
  };
  const swap = (at: number, by: number) => { const next = [...photos]; [next[at], next[at + by]] = [next[at + by], next[at]]; startTransition(() => { keep(next); }); };
  const card = (p: EventPhoto, name: string, tools: ReactNode, describe: (alt: string) => void) => (
    <ViewTransition key={p.id}><li>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(photoSrc(slug, p.id, true))} alt="" width={p.w} height={p.h} loading="lazy" />
      <p>{name}</p>
      <label>What it shows<input defaultValue={p.alt} placeholder="For people who cannot see it" onBlur={(e) => { const alt = e.target.value.trim(); if (alt !== p.alt) describe(alt); }} /></label>
      <div className="desk__tools">{tools}</div>
    </li></ViewTransition>
  );
  return (
    <div className="desk">
      <label className="desk__add" data-over={over || undefined} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add([...e.dataTransfer.files]); }}>
        <input ref={input} type="file" accept={ACCEPT} multiple onChange={(e) => add([...(e.target.files ?? [])])} />
        <strong>Add photographs</strong><span>Choose several at once, or drop them here. In the demo there is room for about 15.</span>
      </label>
      <p role="status" className="desk__note"><span key={note} className="fresh">{note}</span></p>
      <div role="alert">{errors.map((e) => <p key={e} className="field__error">{e}</p>)}</div>
      <ul>
        {photos.map((p, at) => card(p, at ? `Photograph ${at + 1}` : "Cover", <>
          {at > 0 && <button type="button" className="text-button" onClick={() => swap(at, -1)}>Move earlier</button>}
          {at < photos.length - 1 && <button type="button" className="text-button" onClick={() => swap(at, 1)}>Move later</button>}
          <button type="button" className="text-button" onClick={() => startTransition(() => { keep([...photos.filter((x) => x !== p), ...(poster ? [poster] : [])], p); })}>Use as poster</button>
          <Ask label="Delete" question="Delete it?" run={() => { keep(photos.filter((x) => x !== p)); }} />
        </>, (alt) => keep(photos.map((x) => (x === p ? { ...x, alt } : x)))))}
        {poster && card(poster, "Poster", <>
          <button type="button" className="text-button" onClick={() => startTransition(() => { const wrong = save([...photos, poster], undefined); setNote(wrong ?? "Saved"); })}>Use as photograph</button>
          <Ask label="Delete" question="Delete it?" run={() => { const wrong = save(photos, undefined); setNote(wrong ?? "Saved"); }} />
        </>, (alt) => keep(photos, { ...poster, alt }))}
      </ul>
    </div>
  );
}

export function Portrait({ photo, save }: { photo?: string; save: (photo?: string) => string | undefined }) {
  const [note, setNote] = useState("");
  return (
    <div className="portrait">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo ? <img key={photo} className="fresh" src={asset(portrait(photo))} alt="Current photograph" width={480} height={600} /> : <div className="portrait__none">No photograph yet</div>}
      <label className="btn btn--line"><input type="file" accept={ACCEPT} onChange={async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try { setNote(save((await shrink(file, 600, 4 / 5)).id) ?? "Saved"); } catch { setNote("This file is not a photograph this browser can open."); }
        e.target.value = "";
      }} />{photo ? "Change photograph" : "Add photograph"}</label>
      {photo && <Ask label="Remove photograph" question="Remove it?" yes="Remove" run={() => setNote(save(undefined) ?? "Removed")} />}
      <p role="status">{note}</p>
    </div>
  );
}
