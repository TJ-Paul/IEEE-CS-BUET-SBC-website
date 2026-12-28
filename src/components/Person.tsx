import Image from "next/image";
import { asset } from "@/content/asset";
import type { Member } from "@/content/team";

/** Shows a portrait once there is one; until then the entry stands as text. */
export function Person({ member }: { member: Member }) {
  return (
    <li className="person">
      {member.photo && <Image src={asset(member.photo)} alt="" width={480} height={600} sizes="(max-width: 700px) 50vw, 300px" />}
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </li>
  );
}
