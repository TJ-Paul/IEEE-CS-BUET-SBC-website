import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { asset } from "@/content/asset";

type Photo = { src: string; alt: string; position?: string };
type Props = {
  title: string;
  photo?: Photo;
  /** The event whose card photograph grows into this one. */
  event?: string;
  /** Shown in place of a single photograph. */
  picture?: React.ReactNode;
  /** The page this one belongs to. */
  parent?: { href: string; label: string };
  /** One line of key facts under the title. */
  facts?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

/** The opening of every inner page: its photograph fades into the navy that carries the title. */
export function PageHeader({ title, photo, event, picture, parent, facts, actions, children }: Props) {
  const shot = (photo || picture) && (
    <div className="page-header__photo">
      {picture}
      {photo && <Image src={asset(photo.src)} alt={photo.alt} fill preload sizes="(max-width: 900px) 130vw, 66vw" style={{ objectPosition: photo.position }} />}
    </div>
  );
  return (
    <div className="page-header" data-photo={photo || picture ? "" : undefined}>
      {shot && event ? <ViewTransition name={`photo-${event}`} share="photo" default="none">{shot}</ViewTransition> : shot}
      <div className="page-header__text wrap">
        {parent && <p className="page-header__parent"><Link href={parent.href}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" /></svg>{parent.label}</Link></p>}
        <h1>{title}</h1>
        {facts && <p className="page-header__facts">{facts}</p>}
        <p className="lead">{children}</p>
        {actions && <div className="actions">{actions}</div>}
      </div>
    </div>
  );
}
