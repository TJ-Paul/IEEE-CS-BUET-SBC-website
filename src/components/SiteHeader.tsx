"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Arrow } from "./Arrow";
import { Weave } from "./Weave";

function Mark() {
  return <span className="mark"><span>IEEE CS</span><span>BUET</span></span>;
}

export function SiteHeader() {
  const path = usePathname();
  const fill = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `translateX(${(p - 1) * 100}%)`;
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", queue, { passive: true });
    const size = new ResizeObserver(queue);
    size.observe(document.body);
    return () => { removeEventListener("scroll", queue); size.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => { menu.current?.close(); }, [path]);

  const close = () => menu.current?.close();
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <>
      <header className="bar">
        <span className="bar__fill" ref={fill} />
        <Link href="/" className="bar__home" aria-label="IEEE CS BUET, home"><Mark /></Link>
        <Link href="/contact#join" className="bar__join">Join the chapter</Link>
        <a href="https://www.ieee.org/" className="bar__ieee"><Image {...site.ieeeLogo} src={asset(site.ieeeLogo.src)} alt="IEEE" unoptimized loading="eager" /></a>
        <button type="button" className="bar__toggle" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <svg viewBox="0 0 40 26" aria-hidden="true"><path fill="currentColor" d="M0 1 39 0 40 9 1 10ZM1 17 40 16 39 25 0 26Z" /></svg>
        </button>
      </header>
      <dialog className="menu" ref={menu} aria-label="Menu">
        <div className="menu__lines"><Weave lines={34} seed={3} width={1200} height={900} vertical thin="#6dcff6" /></div>
        <div className="bar bar--menu">
          <Link href="/" className="bar__home" aria-label="IEEE CS BUET, home" onClick={close}><Mark /></Link>
          <button type="button" className="bar__toggle" aria-label="Close menu" onClick={close}>
            <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M6 0 16 10 27 1 32 7 22 17 31 27 25 32 15 22 5 31 0 25 10 15 1 6Z" /></svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul className="menu__links">
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={close} aria-current={current(n.href) ? "page" : undefined}><Arrow />{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="menu__social">
          <li><Link href="/contact#join" onClick={close}>Join the chapter</Link></li>
          {site.social.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
          <li><a href={`mailto:${site.email}`}>Email</a></li>
        </ul>
      </dialog>
    </>
  );
}
