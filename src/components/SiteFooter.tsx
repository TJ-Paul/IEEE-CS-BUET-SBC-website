import Image from "next/image";
import Link from "next/link";
import { ContactLink } from "@/components/ContactLink";
import { Updates } from "@/components/Updates";
import { asset } from "@/content/asset";
import { photoCredits } from "@/content/history";
import { site } from "@/content/site";
import { to, words } from "@/content/words";
import type { Lang } from "@/data/events";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = words[lang];
  return (
    <footer className="footer">
      <div className="wrap footer__updates">
        <div><h2>{t.updates.title}</h2><p>{t.updates.text}</p></div>
        <Updates lang={lang} place="footer" />
      </div>
      <div className="wrap footer__grid">
        <div>
          <Image className="footer__seal" src={asset("/brand/buet-white.svg")} width={84} height={84} alt="BUET" unoptimized />
          <p className="footer__name">{lang === "bn" ? `${t.society} ${t.branch}` : site.name}</p>
          <address>{t.address.map((l) => <span key={l}>{l}</span>)}</address>
        </div>
        <nav aria-label={lang === "bn" ? "নিচের মেনু" : "Footer"}><ul>{t.nav.map((n) => <li key={n.href}><Link href={to(lang, n.href)}>{n.label}</Link></li>)}</ul></nav>
        <ul>
          <li><ContactLink to="email">{site.email}</ContactLink></li>
          <li><ContactLink to="facebook">{t.facebook}</ContactLink></li>
          <li><Link href="/admin">{t.signIn}</Link></li>
        </ul>
      </div>
      <div className="wrap footer__legal" lang="en">
        <ul>{site.ieeePolicies.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        <p>© Copyright {new Date().getFullYear()} IEEE – All rights reserved. A public charity, IEEE is the world’s largest technical professional organization dedicated to advancing technology for the benefit of humanity.</p>
        <p>Photographs from Wikimedia Commons: {photoCredits.map((c, i) => <span key={c.href}>{i > 0 && "; "}<a href={c.href}>{c.label}</a></span>)}.</p>
        <p>Draft for internal review. Events and entries named “Sample” are made up for this demo.</p>
      </div>
    </footer>
  );
}
