import type { Metadata } from "next";
import { ContactBands } from "@/components/ContactBands";
import { Crowd } from "@/components/Crowd";
import { Poster } from "@/components/Poster";
import { branchAwards } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "What the IEEE Computer Society chapter at BUET does, and the student branch it belongs to." };

const work = [
  { title: "Talks", poster: "talk", text: "Researchers, engineers and alumni explain what they work on and take questions." },
  { title: "Workshops", poster: "workshop", text: "Small sessions where you build the thing yourself and leave with it running." },
  { title: "Contests", poster: "contest", text: "Programming contests and build weekends, for first-timers and regulars." },
] as const;

export default function About() {
  return (
    <>
      <section className="intro intro--about tone-blue">
        <h1 className="display display--xl">About us</h1>
        <div className="intro__pair">
          <p className="lead intro__lead">We are the IEEE Computer Society at BUET: a chapter run by students, for students.</p>
          <p className="intro__text">The IEEE Computer Society is the part of IEEE devoted to computing. Our chapter brings it to campus, with events you can walk into and people to learn alongside.</p>
        </div>
        <Crowd />
      </section>

      <section className="tone-sky section">
        <h2 className="display">What we do</h2>
        <ul className="work">
          {work.map((w) => (
            <li key={w.title}>
              <div className="rough"><Poster kind={w.poster} /></div>
              <h3 className="display display--m">{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="tone-cyan section branch">
        <div className="branch__intro">
          <h2 className="display">Our branch, since 1994</h2>
          <p className="lead">The chapter is part of IEEE BUET Student Branch, founded on 19 November 1994 as the first student branch in the IEEE Bangladesh Section.</p>
          <p>These awards were won by the student branch and its members.</p>
        </div>
        <ol className="awards">
          {branchAwards.map((a) => (
            <li key={a.year + a.title}>
              <span className="display display--m">{a.year}</span>
              <div><h3 className="display display--s">{a.title}</h3><p>{a.by}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <ContactBands />
    </>
  );
}
