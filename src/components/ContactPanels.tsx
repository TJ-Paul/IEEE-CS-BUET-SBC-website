"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { Arrow } from "./Arrow";

type Panel = { id: string; title: string; line: string; tone: string; ask: string; extra: { name: string; label: string } };

const panels: Panel[] = [
  { id: "join", title: "Join us", line: "Tell us who you are and what you want to learn. Any department, any year.", tone: "blue", ask: "What would you like to do with us?", extra: { name: "department", label: "Department and batch" } },
  { id: "speak", title: "Speak", line: "Have something to teach? We find the room, the projector and the audience.", tone: "cyan", ask: "What would you talk about?", extra: { name: "affiliation", label: "Where you work or study" } },
  { id: "sponsor", title: "Sponsor", line: "Help pay for a contest, a prize or a workshop.", tone: "orange", ask: "What would you like to support?", extra: { name: "organisation", label: "Organisation" } },
];

export function ContactPanels() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const open = () => {
      const el = root.current?.querySelector<HTMLDetailsElement>(`details[id="${CSS.escape(location.hash.slice(1))}"]`);
      if (el) { el.open = true; el.scrollIntoView({ behavior: "instant" }); }
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, []);
  return (
    <div className="panels" ref={root}>
      {panels.map((p) => (
        <details key={p.id} id={p.id} name="contact" className={`panel tone-${p.tone}`}>
          <summary><h2 className="display">{p.title}</h2><Arrow /></summary>
          <div className="panel__body">
            <p className="lead">{p.line}</p>
            <ContactForm panel={p} />
          </div>
        </details>
      ))}
    </div>
  );
}

const messages: Record<string, string> = {
  name: "Enter your name.",
  email: "Enter an email like name@example.com so we can reply.",
  message: "Write a line or two so we know how to help.",
};

function ContactForm({ panel }: { panel: Panel }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);

  // No backend yet: hand the message to the visitor's own email app.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = [...form.elements].filter((el): el is HTMLInputElement => "validity" in el && !(el as HTMLInputElement).validity.valid);
    setErrors(Object.fromEntries(bad.map((el) => [el.name, messages[el.name]])));
    setReady(false);
    if (bad.length) return bad[0].focus();
    const d = new FormData(form);
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}\n${d.get(panel.extra.name) ?? ""}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${panel.title}: ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  };

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const id = `${panel.id}-${name}`;
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <input id={id} name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${id}-error` : undefined} {...props} />
        {errors[name] && <p className="field__error" id={`${id}-error`}>{errors[name]}</p>}
      </div>
    );
  };
  const mid = `${panel.id}-message`;
  return (
    <form className="form" noValidate onSubmit={submit}>
      {field("name", "Your name", { required: true, autoComplete: "name" })}
      {field("email", "Email", { required: true, type: "email", autoComplete: "email" })}
      {field(panel.extra.name, `${panel.extra.label} (optional)`)}
      <div className="field">
        <label htmlFor={mid}>{panel.ask}</label>
        <textarea id={mid} name="message" rows={4} required aria-invalid={!!errors.message} aria-describedby={errors.message ? `${mid}-error` : undefined} />
        {errors.message && <p className="field__error" id={`${mid}-error`}>{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn--ink">Write the email</button>
      <p role="status">{ready && `Your email app should now have the message ready to send. If it did not open, write to ${site.email}.`}</p>
    </form>
  );
}
