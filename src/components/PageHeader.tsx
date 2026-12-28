import Image from "next/image";
import { asset } from "@/content/asset";

type Photo = { src: string; alt: string; position?: string };

/** Page title, with a campus photograph beside it where there is one. */
export function PageHeader({ title, photo, children }: { title: string; photo?: Photo; children: React.ReactNode }) {
  return (
    <div className="page-header" data-photo={photo ? "" : undefined}>
      <div className="page-header__text">
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
      {photo && (
        <div className="page-header__photo">
          <Image src={asset(photo.src)} alt={photo.alt} fill preload sizes="(max-width: 900px) 100vw, 55vw" style={{ objectPosition: photo.position }} />
        </div>
      )}
    </div>
  );
}
