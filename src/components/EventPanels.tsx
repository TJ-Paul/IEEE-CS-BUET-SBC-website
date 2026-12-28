"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

export type Panel = { slug: string; title: string; when: string; summary: string; src: string; alt: string; focus: number };

/** Photographs side by side. The one pointed at or focused opens; on small screens they become a row to swipe. */
export function EventPanels({ panels }: { panels: Panel[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="panels" style={{ "--n": panels.length } as CSSProperties}>
      {panels.map((p, i) => (
        <li key={p.slug} data-open={i === open || undefined}>
          <Link
            href={`/events/${p.slug}`}
            style={{ "--x": `${-p.focus}%` } as CSSProperties}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(i); }}
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOpen(i); }}
            onClick={(e) => {
              // On a large touch screen the first tap opens the panel and the second follows the link
              const closed = i !== open && e.currentTarget.querySelector<HTMLElement>(".panels__side")!.offsetWidth > 0;
              if (closed) { e.preventDefault(); setOpen(i); }
            }}
          >
            <Image src={p.src} alt={p.alt} width={1600} height={1200} sizes="(max-width: 900px) 110vw, 60vw" />
            <span className="panels__side" aria-hidden="true">{p.title}</span>
            <span className="panels__text">
              <strong>{p.title}</strong>
              <span>{p.summary}</span>
              <span>{p.when}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
