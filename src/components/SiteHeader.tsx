"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContactLink } from "@/components/ContactLink";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { inBangla, to, words } from "@/content/words";
import { useSignedIn } from "@/data/demo";
import type { Lang } from "@/data/events";

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = words[lang];
  const path = usePathname().replace(/(.)\/$/, "$1");
  // The same page in the other language, or that language's home page
  const plain = lang === "bn" ? path.slice(3) || "/" : path;
  const other = lang === "bn" ? plain : to("bn", inBangla(plain) ? plain : plain.startsWith("/events") ? "/events" : "/");
  const swap = (className: string) => <Link className={className} href={other} hrefLang={lang === "bn" ? "en" : "bn"} lang={lang === "bn" ? "en" : "bn"} onClick={() => setOpen(false)}>{lang === "bn" ? "English" : "বাংলা"}</Link>;
  const signedIn = useSignedIn();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [path]);
  // A new page starts with the bar in place, so it does not drop in late
  useLayoutEffect(() => {
    const el = bar.current!;
    el.style.transition = "none";
    el.removeAttribute("data-away");
    el.getBoundingClientRect();
    el.style.transition = "";
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus({ preventScroll: true });
    };
    // The open menu fills the screen below the bar, so the page behind it is held still and out of reach
    const el = bar.current!, wide = matchMedia("(min-width: 77.51em)"), close = () => setOpen(false);
    const behind = document.querySelectorAll<HTMLElement>("#main, .footer");
    el.removeAttribute("data-away");
    el.style.setProperty("--menu-top", `${Math.max(el.offsetHeight - scrollY, el.querySelector<HTMLElement>(".masthead")!.offsetHeight)}px`);
    behind.forEach((b) => { b.inert = true; });
    document.documentElement.dataset.held = "";
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      behind.forEach((b) => { b.inert = false; });
      delete document.documentElement.dataset.held;
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  // The menu leaves while reading down and comes back on the way up
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, el = bar.current!;
      if (Math.abs(y - last) < 6) return;
      const away = y > last && y > 300 && !open && !el.contains(document.activeElement);
      el.toggleAttribute("data-away", away);
      // Other bars that stay at the top sit under this one while it shows
      document.documentElement.style.setProperty("--bar", away ? "0px" : `${el.querySelector<HTMLElement>(".masthead")!.offsetHeight}px`);
      el.toggleAttribute("data-over", y > 60);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header ref={bar} className="header" onFocus={() => bar.current!.removeAttribute("data-away")}>
      <nav className="meta" aria-label={t.ieeeSites}>
        <a href="https://www.ieee.org/" className="meta__logo"><Image {...site.ieeeLogo} src={asset(site.ieeeLogo.src)} alt="IEEE" unoptimized loading="eager" /></a>
        <ul className="wrap">
          {site.ieeeSites.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
          {signedIn && <li className="meta__desk"><Link href="/admin">{t.dashboard}</Link></li>}
          <li className="meta__language">{swap("")}</li>
        </ul>
      </nav>
      <div className="wrap masthead">
        <Link href={to(lang, "/")} className="identity" aria-label={`${t.society} ${t.branch}, ${t.home}`}>
          <span>{t.society}</span>
          <span>{t.branch}</span>
        </Link>
        <button ref={toggle} type="button" className="masthead__toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5H18" /><path d="M2 10H18" /><path d="M2 15H18" /></svg>
          <span key={String(open)} className="fresh">{open ? t.close : t.menu}</span>
        </button>
        <nav id="site-nav" className="nav" data-open={open || undefined} aria-label={t.mainNav} data-lenis-prevent={open || undefined}>
          <ul>
            {t.nav.map((n) => (
              <li key={n.href}>
                <Link href={to(lang, n.href)} onClick={() => setOpen(false)} aria-current={plain.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="nav__more">
            <Link className="btn btn--blue" href={to(lang, "/membership")} onClick={() => setOpen(false)}>{t.becomeMember}</Link>
            <ContactLink to="email">{t.emailUs}</ContactLink>
            <ContactLink to="facebook">{t.facebook}</ContactLink>
            {signedIn && <Link className="nav__language" href="/admin">{t.dashboard}</Link>}
            {swap("nav__language")}
          </div>
        </nav>
        <div className="masthead__marks">
          <a href="https://www.buet.ac.bd/"><Image src={asset("/brand/buet.svg")} width={52} height={52} alt="BUET" unoptimized loading="eager" /></a>
          <a href="https://www.ieee.org/"><Image {...site.ieeeLogo} src={asset(site.ieeeLogo.src)} alt="IEEE" unoptimized loading="eager" /></a>
        </div>
      </div>
    </header>
  );
}
