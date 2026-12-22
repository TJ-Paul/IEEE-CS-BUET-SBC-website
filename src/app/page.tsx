import Link from "next/link";
import { ContactBands } from "@/components/ContactBands";
import { EventRow } from "@/components/EventRow";
import { HeroWeave } from "@/components/HeroWeave";
import { Portrait } from "@/components/Portrait";
import { events } from "@/content/events";
import { leaders } from "@/content/team";

export default function Home() {
  return (
    <>
      <section className="hero tone-blue">
        <h1 className="display display--xl">IEEE Computer Society BUET</h1>
        <p className="lead hero__line">The student chapter for people at BUET who like computers a little too much.</p>
        <HeroWeave />
      </section>

      <section className="statement tone-cyan">
        <p className="lead">We run talks, workshops and contests, so students can learn the parts of computing that do not fit in a timetable.</p>
        <Link className="btn btn--ink" href="/about">About the chapter</Link>
      </section>

      <section className="tone-sky section">
        <div className="section__head">
          <h2 className="display">What’s on</h2>
          <Link className="btn btn--ink" href="/events">See all events</Link>
        </div>
        <ul className="events">{events.slice(0, 3).map((e) => <EventRow key={e.slug} event={e} />)}</ul>
      </section>

      <section className="tone-navy section people">
        <div className="section__head">
          <h2 className="display">Run by students</h2>
          <Link className="btn btn--white" href="/team">Meet the team</Link>
        </div>
        <ul className="people__strip">
          {leaders.map((m, i) => (
            <li key={m.role}><div className="rough"><Portrait member={m} index={i} sizes="(max-width: 700px) 50vw, 17vw" /></div><p>{m.role}</p></li>
          ))}
        </ul>
      </section>

      <ContactBands />
    </>
  );
}
