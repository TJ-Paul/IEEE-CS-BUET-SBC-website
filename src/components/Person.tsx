import Image from "next/image";
import { asset } from "@/content/asset";

/** "Md. Usha Khan" is at /public/team/md-usha-khan.webp */
const portrait = (name: string) => `/team/${name.toLowerCase().replace(/\./g, "").replace(/\s+/g, "-")}.webp`;

export function Person({ name, role }: { name: string; role?: string }) {
  return (
    <li className="person">
      <div className="person__photo"><Image src={asset(portrait(name))} alt="" width={480} height={600} sizes="(max-width: 700px) 50vw, 280px" /></div>
      <p className="person__name">{name}</p>
      {role && <p className="person__role">{role}</p>}
    </li>
  );
}
