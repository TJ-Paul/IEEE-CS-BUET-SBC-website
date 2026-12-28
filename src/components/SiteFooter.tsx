import Image from "next/image";
import Link from "next/link";
import { ContactLink } from "@/components/ContactLink";
import { asset } from "@/content/asset";
import { photoCredits } from "@/content/history";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <Image className="footer__seal" src={asset("/brand/buet-white.svg")} width={84} height={84} alt="BUET" unoptimized />
          <p className="footer__name">{site.name}</p>
          <address>{site.address.map((l) => <span key={l}>{l}</span>)}</address>
        </div>
        <nav aria-label="Footer"><ul>{site.nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></nav>
        <ul>
          <li><ContactLink to="email">{site.email}</ContactLink></li>
          <li><ContactLink to="facebook">Facebook</ContactLink></li>
        </ul>
      </div>
      <div className="wrap footer__legal">
        <ul>{site.ieeePolicies.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        <p>© Copyright {new Date().getFullYear()} IEEE – All rights reserved. A public charity, IEEE is the world’s largest technical professional organization dedicated to advancing technology for the benefit of humanity.</p>
        <p>Photographs from Wikimedia Commons: {photoCredits.map((c, i) => <span key={c.href}>{i > 0 && "; "}<a href={c.href}>{c.label}</a></span>)}.</p>
        <p>Draft for internal review.</p>
      </div>
    </footer>
  );
}
