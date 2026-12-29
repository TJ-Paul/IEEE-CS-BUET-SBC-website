"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { words } from "@/content/words";
import { addEntry, registered } from "@/data/demo";
import type { Lang } from "@/data/events";
import { type Field, type FormKind, forms, problems } from "@/data/forms";

type Props = { kind: FormKind; lang?: Lang; /** For a registration. */ event?: { slug: string; title: string }; /** The subject already chosen, by its place in the list. */ subject?: number; onSent?: () => void };

/** Reads every answer. Ticked choices are joined into one line. */
const answersOf = (form: HTMLFormElement) => {
  const data = new FormData(form);
  return Object.fromEntries([...new Set(data.keys())].map((k) => [k, data.getAll(k).join(", ")]));
};

/** Messages, applications and registrations. In the demo they arrive in the dashboard of the same browser, and can also be sent as an email. */
export function SendForm({ kind, lang = "en", event, subject, onSent }: Props) {
  const t = words[lang].form;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mail, setMail] = useState(""), [ready, setReady] = useState(false), [failed, setFailed] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (ready) heading.current?.focus({ preventScroll: true }); }, [ready]);

  const submit = (form: HTMLFormElement) => {
    const answers = answersOf(form), wrong = problems(kind, answers, lang);
    setErrors(wrong);
    const first = forms[kind].find((f) => wrong[f.name]);
    if (first) return form.querySelector<HTMLElement>(`[name="${first.name}"]`)!.focus();
    const about = answers.subject ?? (kind === "application" ? "Application to join" : `Registration: ${event?.title}`);
    const body = forms[kind].filter((f) => f.name !== "subject" && answers[f.name]).map((f) => `${f.label.en.replace(" (optional)", "")}: ${answers[f.name]}`).join("\n\n");
    if (event && registered(event.slug, answers.email)) {
      setErrors({ email: t.already });
      return form.querySelector<HTMLElement>('[name="email"]')!.focus();
    }
    const trouble = addEntry(kind, answers, event?.slug) ?? "";
    setFailed(trouble);
    if (trouble) return;
    setMail(`mailto:${site.email}?subject=${encodeURIComponent(about)}&body=${encodeURIComponent(body)}`);
    setReady(true);
    onSent?.();
  };
  const check = (f: Field, form: HTMLFormElement) => { const now = problems(kind, answersOf(form), lang)[f.name] ?? ""; setErrors((was) => ({ ...was, [f.name]: now })); };
  const again = () => { form.current?.reset(); setErrors({}); setReady(false); };

  return (
    <>
      {ready && (
        <div className="sent">
          <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" pathLength="1" /><path d="m15 24.500 6.500 6.500L34 18" pathLength="1" /></svg>
          <h3 ref={heading} tabIndex={-1}>{t.done[kind]}</h3>
          <p>{t.doneText}</p>
          <div className="actions">
            <Link className="btn btn--blue" href={`/admin/${kind}s`}>{t.dashboard}</Link>
            <a className="btn btn--line" href={mail}>{t.byMail}</a>
            <button type="button" className="btn btn--line" onClick={again}>{t.another}</button>
          </div>
        </div>
      )}
      <form className="form" ref={form} noValidate hidden={ready} onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}>
        {forms[kind].map((f) => {
          const id = `${kind}-${f.name}`, wrong = errors[f.name];
          const about = [f.hint && `${id}-hint`, wrong && `${id}-error`].filter(Boolean).join(" ") || undefined;
          const common = {
            id, name: f.name, required: Boolean(f.required), "aria-invalid": Boolean(wrong), "aria-describedby": about, autoComplete: f.autoComplete,
            onBlur: (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => { if (e.currentTarget.value) check(f, e.currentTarget.form!); },
            onChange: (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => { if (wrong) check(f, e.currentTarget.form!); },
          };
          const notes = <>
            {f.hint && <p className="field__hint" id={`${id}-hint`}>{f.hint[lang]}</p>}
            {wrong && <p className="field__error" id={`${id}-error`}>{wrong}</p>}
          </>;
          if (f.type === "choices") return (
            <fieldset key={f.name} className="field choices" aria-describedby={about} data-wrong={wrong ? "" : undefined}>
              <legend>{f.label[lang]}</legend>
              <div>{f.options!.map((o) => <label key={o.en}><input type="checkbox" name={f.name} value={o.en} onChange={(e) => { if (wrong) check(f, e.currentTarget.form!); }} /><span>{o[lang]}</span></label>)}</div>
              {notes}
            </fieldset>
          );
          return (
            <div key={f.name} className="field">
              <label htmlFor={id}>{f.label[lang]}</label>
              {f.type === "textarea" ? <textarea {...common} rows={kind === "message" ? 6 : 5} />
                : f.type === "select" ? <select id={id} name={f.name} defaultValue={f.options![subject ?? 0].en}>{f.options!.map((o) => <option key={o.en} value={o.en}>{o[lang]}</option>)}</select>
                : <input {...common} type={f.type ?? "text"} inputMode={f.pattern ? "numeric" : undefined} maxLength={f.pattern ? f.max : undefined} />}
              {notes}
            </div>
          );
        })}
        <div><button type="submit" className="btn btn--blue">{t.send[kind]}</button>
          <p className="form__demo">{t.demo}</p>
          <p role="alert">{failed && <span className="field__error">{failed}</span>}</p></div>
      </form>
    </>
  );
}
