import Link from "next/link";
import { ContactLink } from "@/components/ContactLink";
import { PageHeader } from "@/components/PageHeader";
import { SendForm } from "@/components/SendForm";
import { site } from "@/content/site";
import { to, words } from "@/content/words";
import type { Lang } from "@/data/events";

export function Contact({ lang }: { lang: Lang }) {
  const t = words[lang];
  return (
    <>
      <PageHeader title={t.contact} photo={{ src: "/photos/events/how-to-research-paper/05.webp", alt: t.contactAlt }} actions={<><a className="btn btn--white" href={`mailto:${site.email}`}>{t.emailUs}</a><a className="btn btn--clear" href={site.facebook}>{t.findOnFacebook}</a></>}>{t.contactLead}</PageHeader>
      <section className="section">
        <div className="wrap split split--reverse">
          <div><h2>{t.sendMessage}</h2><SendForm kind="message" lang={lang} /></div>
          <dl className="facts">
            <div><dt>{t.facts.email}</dt><dd><ContactLink to="email">{site.email}</ContactLink></dd></div>
            <div><dt>{t.facts.facebook}</dt><dd><ContactLink to="facebook">{site.name}</ContactLink></dd></div>
            <div><dt>{t.facts.events}</dt><dd>{t.facts.place}</dd></div>
            <div><dt>{t.facts.address}</dt><dd>{t.address.join(", ")}</dd></div>
            <div><dt>{t.partners[0].group}</dt><dd><Link href={to(lang, "/partners")}>{t.forCompanies}</Link></dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
