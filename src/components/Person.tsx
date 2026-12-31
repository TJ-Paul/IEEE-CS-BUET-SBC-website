import Image from "next/image";
import { Icon } from "@/components/ContactLink";
import { asset } from "@/content/asset";
import { post } from "@/content/words";
import type { Lang } from "@/data/events";
import { type Person as Someone, portrait } from "@/data/people";

const initials = (name: string) => name.split(/\s+/).filter((w) => !/^(md|mohammad|kazi|sheikh)\.?$/i.test(w)).slice(0, 2).map((w) => w[0]).join("");

export function Person({ person: { name, role, photo, linkedin, github }, lang }: { person: Someone; lang: Lang }) {
  const links = [{ of: "linkedin" as const, label: "LinkedIn", href: linkedin }, { of: "github" as const, label: "GitHub", href: github }].filter((l) => l.href);
  return (
    <li className="person">
      <div className="person__photo">{photo
        ? <Image src={asset(portrait(photo))} alt="" width={480} height={600} sizes="(max-width: 700px) 50vw, 280px" />
        : <span aria-hidden="true">{initials(name)}</span>}</div>
      <p className="person__name" lang="en">{name}</p>
      {role && <p className="person__role">{post(role, lang)}</p>}
      {links.length > 0 && <p className="person__links">{links.map((l) => <a key={l.of} href={l.href} aria-label={`${name} on ${l.label}`}><Icon of={l.of} /></a>)}</p>}
    </li>
  );
}
