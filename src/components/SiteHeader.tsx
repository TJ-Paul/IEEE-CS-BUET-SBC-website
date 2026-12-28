"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <nav className="meta" aria-label="IEEE sites">
        <ul className="wrap">
          {site.ieeeSites.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
        </ul>
      </nav>
      <div className="wrap masthead">
        <Link href="/" className="identity" aria-label={`${site.name}, home`}>
          <span>IEEE Computer Society</span>
          <span>BUET Student Branch Chapter</span>
        </Link>
        <button ref={toggle} type="button" className="masthead__toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d={open ? "M4 4 16 16M16 4 4 16" : "M2 5H18M2 10H18M2 15H18"} stroke="currentColor" strokeWidth="2" /></svg>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className="nav" data-open={open || undefined} aria-label="Main">
          <ul>
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <a href="https://www.ieee.org/" className="masthead__ieee">
          <Image {...site.ieeeLogo} src={asset(site.ieeeLogo.src)} alt="IEEE" unoptimized loading="eager" />
        </a>
      </div>
    </header>
  );
}
