import Link from "next/link";
import { site } from "@/content/site";
import { Weave } from "./Weave";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__lines"><Weave lines={44} seed={12} width={1440} height={1300} vertical thin="#6dcff6" /></div>
      <svg className="footer__word" viewBox="0 0 1400 400" role="img" aria-label="CS BUET">
        <text x="0" y="392" textLength="1400" lengthAdjust="spacingAndGlyphs">CS BUET</text>
      </svg>
      <div className="footer__grid">
        <div>
          <h2>Where we are</h2>
          <address>{site.address.map((l) => <span key={l}>{l}</span>)}</address>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>{site.nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Follow us</h2>
          <ul>{site.social.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        </div>
        <div>
          <h2>Around IEEE</h2>
          <ul>{site.ieeeSites.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        </div>
        <div className="footer__mail">
          <h2>Say hello</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <div className="footer__end">
        <ul>{site.ieeePolicies.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}</ul>
        <p>© Copyright {new Date().getFullYear()} IEEE – All rights reserved. A public charity, IEEE is the world’s largest technical professional organization dedicated to advancing technology for the benefit of humanity.</p>
        <p>Draft site: names and events are samples.</p>
      </div>
    </footer>
  );
}
