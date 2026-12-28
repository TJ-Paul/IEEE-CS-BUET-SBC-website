import Image from "next/image";
import Link from "next/link";
import { asset } from "@/content/asset";

type Props = { href: string; title: string; photo: string; position?: string; children: React.ReactNode };

/** The way on at the end of a page: one large link over a photograph that fades into the footer. */
export function Onward({ href, title, photo, position, children }: Props) {
  return (
    <section className="onward">
      <div className="onward__photo"><Image src={asset(photo)} alt="" fill sizes="(max-width: 900px) 130vw, 66vw" style={{ objectPosition: position }} /></div>
      <div className="wrap">
        <h2><Link href={href}>{title}<svg viewBox="0 0 44 24" aria-hidden="true"><path d="M1 12h40M31 2l10 10-10 10" /></svg></Link></h2>
        <p>{children}</p>
      </div>
    </section>
  );
}
