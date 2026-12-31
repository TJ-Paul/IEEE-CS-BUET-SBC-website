"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ContactLink } from "@/components/ContactLink";
import { asset } from "@/content/asset";
import { photoCredits } from "@/content/history";
import { site } from "@/content/site";
import { to, words } from "@/content/words";
import type { Lang } from "@/data/events";

/** A slim strip: how to reach the chapter, and the lines IEEE asks for. Credits and notices unfold on request. */
export function SiteFooter({ lang, year }: { lang: Lang; year: number }) {
  const t = words[lang];
  const [open, setOpen] = useState(false);
  const foot = useRef<HTMLElement>(null);
  const toggle = () => {
    setOpen(!open);
    if (open) return;
    // The notices open below the edge of the screen, so the page moves down with them
    const until = performance.now() + 900, follow = () => {
      foot.current?.scrollIntoView({ block: "end", behavior: "instant" });
      if (performance.now() < until) requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  };
  return (
    <footer className="footer" ref={foot}>
      <div className="wrap footer__top">
        <p className="footer__name"><Image src={asset("/brand/buet-white.svg")} width={30} height={30} alt="BUET" unoptimized />{lang === "bn" ? `${t.society} ${t.branch}` : site.name}</p>
        <ul>
          <li><ContactLink to="email">{t.facts.email}</ContactLink></li>
          <li><ContactLink to="facebook">{t.facebook}</ContactLink></li>
          <li><Link href={to(lang, "/events#updates")}>{t.updates.short}</Link></li>
          <li><Link href="/admin">{t.dashboard}</Link></li>
        </ul>
      </div>
      <div className="wrap footer__legal" lang="en">
        <p>© Copyright {year} IEEE – All rights reserved.</p>
        <ul>{site.ieeePolicies.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        <button type="button" aria-expanded={open} aria-controls="notices" onClick={toggle}>Credits<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
      </div>
      <div className="fold" id="notices" data-open={open || undefined} inert={!open} lang="en"><div><div className="wrap footer__notices">
        <p>A public charity, IEEE is the world’s largest technical professional organization dedicated to advancing technology for the benefit of humanity.</p>
        <p>Photographs from Wikimedia Commons: {photoCredits.map((c, i) => <span key={c.href}>{i > 0 && "; "}<a href={c.href}>{c.label}</a></span>)}.</p>
        <p>Draft for internal review. Events and entries named “Sample” are made up for this demo.</p>
      </div></div></div>
    </footer>
  );
}
