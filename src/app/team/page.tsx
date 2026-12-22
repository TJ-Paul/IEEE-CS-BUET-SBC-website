import type { Metadata } from "next";
import { ContactBands } from "@/components/ContactBands";
import { LeaderReel } from "@/components/LeaderReel";
import { Portrait } from "@/components/Portrait";
import { groups, leaders } from "@/content/team";

export const metadata: Metadata = { title: "Team", description: "The students who run the IEEE Computer Society chapter at BUET." };

export default function Team() {
  let index = leaders.length - 1;
  return (
    <>
      <section className="intro intro--team tone-navy">
        <h1 className="display display--xl">Meet the team</h1>
        <p className="lead intro__lead">The people who book the rooms, set the problems and answer your messages.</p>
      </section>
      <section className="tone-navy" aria-label="Executive committee"><LeaderReel leaders={leaders} /></section>

      <section className="tone-cyan section roster">
        <h2 className="display">Meet the rest of the team members</h2>
        {groups.map((g) => (
          <div className="roster__group" key={g.group}>
            <h3 className="display display--m">{g.group}</h3>
            <ul>
              {g.members.map((m) => {
                index += 1;
                return (
                  <li key={m.name.join(" ")}>
                    <div><p className="display display--m">{m.name.join(" ")}</p><p>{m.role}</p></div>
                    <div className="rough"><Portrait member={m} index={index} sizes="180px" /></div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>
      <ContactBands />
    </>
  );
}
