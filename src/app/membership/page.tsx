import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Onward } from "@/components/Onward";
import { PageHeader } from "@/components/PageHeader";
import { asset } from "@/content/asset";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Membership", description: "How BUET students join the chapter, and how to become a member of the IEEE Computer Society." };

const reasons = [
  { photo: "/photos/events/future-of-ai-in-healthcare/07.webp", alt: "A speaker and a host at the podium", title: "Learn from people in the field", text: "Recent speakers came from Cornell Tech, Carnegie Mellon, bKash, Robi and Optimizely." },
  { photo: "/photos/events/devsprint-2024/14.webp", alt: "Two participants with their laptop at DevSprint", title: "Run events of your own", text: "Members organise contests such as DevSprint and GameJam, and teach workshops to other students." },
  { photo: "/photos/award-handover.webp", alt: "The chapter receives its award certificate", title: "Be recognised", text: "Members have won the Richard E. Merwin Scholarship, the Upsilon Pi Epsilon award and the Honda Y-E-S Award." },
];

export default function Membership() {
  return (
    <>
      <PageHeader title="Membership" photo={{ src: "/photos/events/club-fair-2026/03.webp", alt: "Members talk to visitors at the chapter’s Club Fair stall", position: "50% 55%" }} actions={<><a className="btn btn--white" href="#how">See how to join</a><a className="btn btn--clear" href={site.facebook}>Follow on Facebook</a></>}>Learn beyond the syllabus, run events of your own and meet people who work in computing. We last recruited in August 2026.</PageHeader>
      <section className="section">
        <div className="wrap">
          <div className="section__head"><h2>Why join</h2></div>
          <ul className="scenes scenes--three">{reasons.map((r) => (
            <li key={r.title}>
              <div className="scenes__photo"><Image src={asset(r.photo)} alt={r.alt} width={1600} height={1200} sizes="(max-width: 600px) 40vw, (max-width: 900px) 100vw, 32vw" /></div>
              <h3>{r.title}</h3><p>{r.text}</p>
            </li>
          ))}</ul>
        </div>
      </section>
      <section className="section section--tint" id="how">
        <div className="wrap split">
          <div>
            <h2>How recruitment works</h2>
            <p className="lead">These were the steps in 2026, when places were open to BUET CSE ’23 to ’25. Follow <a href={site.facebook}>our Facebook page</a> for the next call.</p>
          </div>
          <ol className="steps">
            <li><h3>Register at our stall</h3><p>Find the chapter at the BUET Annual Club Fair and leave your details.</p></li>
            <li><h3>Fill in the form</h3><p>We email an application form to everyone who registers.</p></li>
            <li><h3>Come to an interview</h3><p>Shortlisted applicants meet the committee.</p></li>
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2>Joining the IEEE Computer Society</h2>
          <div className="prose">
            <p>Membership of IEEE and its Computer Society is separate from joining the chapter. You apply for it on the IEEE website, where current fees and benefits are listed.</p>
            <div className="actions"><a className="btn btn--blue" href="https://www.ieee.org/membership/join/">Go to IEEE membership</a><Link className="btn btn--line" href="/contact">Ask us a question</Link></div>
          </div>
        </div>
      </section>
      <Onward href="/events" title="See what we do" photo="/photos/events/gamejam-2023/03.webp" position="50% 40%">Every talk, workshop and contest since 2019, with photographs.</Onward>
    </>
  );
}
