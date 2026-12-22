import Link from "next/link";
import { Arrow } from "./Arrow";

const bands = [
  { id: "join", title: "Join us", line: "Open to every BUET student", tone: "blue" },
  { id: "speak", title: "Speak", line: "Give a talk or run a workshop", tone: "cyan" },
  { id: "sponsor", title: "Sponsor", line: "Back an event or a prize", tone: "orange" },
];

export function ContactBands() {
  return (
    <section className="bands" aria-label="Get involved">
      {bands.map((b) => (
        <Link key={b.id} href={`/contact#${b.id}`} className={`band tone-${b.tone}`}>
          <span className="display">{b.title}</span>
          <span className="band__line lead">{b.line}</span>
          <Arrow />
        </Link>
      ))}
    </section>
  );
}
