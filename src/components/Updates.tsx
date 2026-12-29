"use client";

import { useEffect, useRef, useState } from "react";
import { words } from "@/content/words";
import { subscribe, unsubscribe } from "@/data/demo";
import type { Lang } from "@/data/events";

const isEmail = (v: string) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(v);
type Stage = "ask" | "joined" | "known" | "left";

/** Joining the mailing list, or with `leaving`, getting off it. No account is needed. */
export function Updates({ lang = "en", place, leaving }: { lang?: Lang; /** Tells the forms on one page apart. */ place: string; leaving?: boolean }) {
  const t = words[lang].updates;
  const [stage, setStage] = useState<Stage>("ask"), [email, setEmail] = useState(""), [error, setError] = useState("");
  const said = useRef<HTMLParagraphElement>(null), input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (stage !== "ask") said.current?.focus({ preventScroll: true }); }, [stage]);
  const id = `updates-${place}`;

  const submit = () => {
    const wrong = !isEmail(email.trim()) ? t.wrong : leaving && !unsubscribe(email) ? t.notThere : "";
    setError(wrong);
    if (wrong) return input.current!.focus();
    setStage(leaving ? "left" : subscribe(email, lang) ? "joined" : "known");
  };
  if (stage !== "ask") return (
    <div className="updates updates--done" key={stage}>
      <p className="updates__said" ref={said} tabIndex={-1}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10.500 4 4 8-9" pathLength="1" /></svg>{t[stage]}</p>
      <p>{stage === "left" ? t.leftText : t.joinedText(email.trim())}</p>
      {stage === "left"
        ? <button type="button" className="text-button" onClick={() => { subscribe(email, lang); setStage("joined"); }}>{t.undo}</button>
        : <button type="button" className="text-button" onClick={() => { unsubscribe(email); setStage("left"); }}>{t.leave}</button>}
    </div>
  );
  return (
    <form className="updates" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <label htmlFor={id}>{t.label}</label>
      <div className="updates__row">
        <input ref={input} id={id} type="email" inputMode="email" autoComplete="email" enterKeyHint="send" value={email} onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }} aria-invalid={Boolean(error)} aria-describedby={`${error ? `${id}-error ` : ""}${id}-demo`} />
        <button type="submit" className={`btn ${place === "footer" ? "btn--white" : "btn--blue"}`}>{leaving ? t.leave : t.join}</button>
      </div>
      {error && <p className="field__error" id={`${id}-error`}>{error}</p>}
      <p className="updates__demo" id={`${id}-demo`}>{t.demo}</p>
    </form>
  );
}

