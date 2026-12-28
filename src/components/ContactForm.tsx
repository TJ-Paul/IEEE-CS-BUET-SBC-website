"use client";

import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { site } from "@/content/site";

type Field = HTMLInputElement | HTMLTextAreaElement;
const messages: Record<string, string> = {
  name: "Enter your name.",
  email: "Enter an email address in the form name@example.com.",
  message: "Enter your message.",
};
const subjects = ["General enquiry", "Membership", "Speaking at an event", "Sponsorship and partnership"];

export function ContactForm() {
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
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
    setReady(true);
  };
  const check = (el: Field) => setErrors((was) => ({ ...was, [el.name]: el.validity.valid ? "" : messages[el.name] }));
  const aria = (name: string) => ({ id: name, name, required: true, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onBlur: (e: FocusEvent<Field>) => { if (e.target.value) check(e.target); },
    onChange: (e: ChangeEvent<Field>) => { if (errors[name]) check(e.target); } });
  const error = (name: string) => errors[name] && <p className="field__error" id={`${name}-error`}>{errors[name]}</p>;

  return (
    <form className="form" noValidate onSubmit={submit}>
      <div className="field"><label htmlFor="name">Name</label><input {...aria("name")} autoComplete="name" />{error("name")}</div>
      <div className="field"><label htmlFor="email">Email</label><input {...aria("email")} type="email" autoComplete="email" />{error("email")}</div>
      <div className="field">
        <label htmlFor="subject">Subject</label>
        <select id="subject" name="subject">{subjects.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <div className="field"><label htmlFor="message">Message</label><textarea {...aria("message")} rows={6} />{error("message")}</div>
      <button type="submit" className="btn btn--blue">Continue in email app</button>
      <p role="status">{ready && `Your message is ready to send in your email app. If the app did not open, write to ${site.email}.`}</p>
    </form>
  );
}
