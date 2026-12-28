"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { history } from "@/content/history";

/** Timeline. On wide screens one large year stays in place and turns over as the entries pass. */
export function History() {
  const [now, setNow] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setNow([...list.current!.children].indexOf(e.target))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    [...list.current!.children].forEach((li) => seen.observe(li));
    return () => seen.disconnect();
  }, []);

  return (
    <section className="history">
      <div className="wrap history__grid">
        <div className="history__side">
          <h2>How computing came to BUET</h2>
          <div className="year" aria-hidden="true">
            {[...history[now].year].map((digit, i) => (
              <span key={i}><span style={{ "--d": digit } as CSSProperties}>{Array.from({ length: 10 }, (_, n) => <i key={n}>{n}</i>)}</span></span>
            ))}
          </div>
        </div>
        <ol ref={list}>
          {history.map((h, i) => (
            <li key={h.year} data-now={i === now || undefined}><h3>{h.year}</h3><p>{h.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
