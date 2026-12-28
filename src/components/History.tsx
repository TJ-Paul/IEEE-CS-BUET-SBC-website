"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "@/content/asset";
import { history } from "@/content/history";

/** The entry being read sits this far down the window. */
const READING_LINE = 0.585;

/** Timeline. The photograph and year stay in place and change as the entries pass, and one line fills from year to year. */
export function History() {
  const [now, setNow] = useState(0);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = text.current!, years = [...box.querySelectorAll("h3")];
    let frame = 0;
    const follow = () => {
      frame = 0;
      const mark = innerHeight * READING_LINE, { top, height } = box.getBoundingClientRect();
      box.style.setProperty("--read", `${Math.min(1, Math.max(0, (mark - top) / height))}`);
      setNow(Math.max(0, years.filter((y) => y.getBoundingClientRect().top <= mark).length - 1));
    };
    const later = () => { frame ||= requestAnimationFrame(follow); };
    follow();
    addEventListener("scroll", later, { passive: true });
    addEventListener("resize", later);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", later); removeEventListener("resize", later); };
  }, []);

  return (
    <section className="history">
      <div className="history__stage">
        {history.map((h, i) => (
          <figure key={h.year} data-shown={i <= now || undefined} aria-hidden={i !== now}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(h.photo.src)} alt={h.photo.alt} loading="lazy" decoding="async" style={{ objectPosition: h.photo.position }} />
            <figcaption>{h.photo.caption}</figcaption>
          </figure>
        ))}
        <div className="year" aria-hidden="true">
          {[...history[now].year].map((digit, i) => (
            <span key={i}><span style={{ "--d": digit } as CSSProperties}>{Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}</span></span>
          ))}
        </div>
      </div>
      <div className="history__text" ref={text}>
        <span className="history__line" aria-hidden="true" />
        <h2>How computing came to BUET</h2>
        <ol>
          {history.map((h, i) => (
            <li key={h.year} data-past={i <= now || undefined} data-now={i === now || undefined}><h3>{h.year}</h3><p>{h.text}</p><p className="history__note">{h.note}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
