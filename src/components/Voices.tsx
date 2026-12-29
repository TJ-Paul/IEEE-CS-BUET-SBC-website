import Image from "next/image";
import { asset } from "@/content/asset";
import type { Lang } from "@/data/events";
import { portrait, type Voice } from "@/data/people";

/** Members in their own words, or a few lines on what they went on to do. */
export function Voices({ voices, lang }: { voices: Voice[]; lang: Lang }) {
  // Portraits only when everyone has one, so the row stays even
  const pictured = voices.every((v) => v.photo);
  return (
    <ul className="voices">
      {voices.map((v) => {
        const text = (lang === "bn" && v.textBn) || v.text;
        const own = lang === "bn" && !v.textBn ? "en" : undefined;
        return (
          <li key={v.id}>
            {pictured && <Image src={asset(portrait(v.photo!))} alt="" width={480} height={600} sizes="160px" />}
            <div>
              {v.quote ? <blockquote lang={own}><p>{text}</p></blockquote> : <p className="voices__text" lang={own}>{text}</p>}
              <p className="voices__name" lang="en">{v.name}</p>
              <p lang="en">{v.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
