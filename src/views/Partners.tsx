import Image from "next/image";
import Link from "next/link";
import { JumpNav } from "@/components/JumpNav";
import { PageHeader } from "@/components/PageHeader";
import { SendForm } from "@/components/SendForm";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";

const en = {
  title: "Work with us", lead: "Meet BUET students through a talk, a contest or a career session.", alt: "Speakers from a partner company with students at a chapter event",
  parts: ["Ways to take part", "Turnout", "Partners", "Write to us"], who: "Who comes", whoLead: "Turnout at recent events, as we reported it.", tell: "Tell us what you have in mind",
  formats: [
    { title: "A session on campus", text: "Speak about your work or careers and answer questions, as Robi and Hammershot Games did.", alt: "A Robi speaker with a full room of students", link: "See the Robi roadshow" },
    { title: "Sponsor a contest", text: "DevSprint 2024 was a contest between universities, with CodeCrafters International as title sponsor.", alt: "The winning team at GameJam 2023 with their cheque", link: "See DevSprint 2024" },
    { title: "Bring your own challenge", text: "We have helped take hackathons by Sheba Platform and NetCom Learning to BUET students.", alt: "The team behind DevSprint with a winner", link: "See the Solvio hackathon" },
  ],
  turnout: [
    ["More than 800", "visitors to our stall at the BUET Club Fair", "August 2026"],
    ["More than 270", "people at a seminar on AI in healthcare", "October 2026"],
    ["More than 170", "people at Robi’s data privacy roadshow", "September 2026"],
    ["68 teams", "in our game-making contest, GameJam", "January 2023"],
    ["About 6,100", "followers of our Facebook page", "December 2026"],
  ],
  facts: [["Helpful to know", "What you would like to do, when, and for how many people"], ["Where", "Usually the IAC Seminar Room in the ECE Building, or online"]],
};
const bn: typeof en = {
  title: "আমাদের সঙ্গে কাজ করুন", lead: "বক্তৃতা, প্রতিযোগিতা বা ক্যারিয়ার সেশনের মাধ্যমে বুয়েট শিক্ষার্থীদের সঙ্গে পরিচিত হোন।", alt: "চ্যাপ্টারের অনুষ্ঠানে শিক্ষার্থীদের সঙ্গে একটি সহযোগী প্রতিষ্ঠানের বক্তারা",
  parts: ["যেভাবে যুক্ত হবেন", "উপস্থিতি", "অংশীদার", "আমাদের লিখুন"], who: "কারা আসেন", whoLead: "সাম্প্রতিক অনুষ্ঠানে উপস্থিতি, আমাদের প্রকাশিত হিসাব অনুযায়ী।", tell: "আপনার ভাবনা জানান",
  formats: [
    { title: "ক্যাম্পাসে একটি সেশন", text: "নিজেদের কাজ বা ক্যারিয়ার নিয়ে কথা বলুন, প্রশ্নের উত্তর দিন, যেমন করেছে রবি ও হ্যামারশট গেমস।", alt: "পূর্ণ কক্ষে শিক্ষার্থীদের সামনে রবির একজন বক্তা", link: "রবির রোডশো দেখুন" },
    { title: "প্রতিযোগিতায় স্পনসর হোন", text: "DevSprint 2024 ছিল আন্তঃবিশ্ববিদ্যালয় প্রতিযোগিতা, টাইটেল স্পনসর কোডক্র্যাফটার্স ইন্টারন্যাশনাল।", alt: "GameJam 2023 এর বিজয়ী দল তাদের চেক হাতে", link: "DevSprint 2024 দেখুন" },
    { title: "নিজেদের চ্যালেঞ্জ আনুন", text: "সেবা প্ল্যাটফর্ম ও নেটকম লার্নিংয়ের হ্যাকাথন আমরা বুয়েট শিক্ষার্থীদের কাছে পৌঁছে দিয়েছি।", alt: "একজন বিজয়ীর সঙ্গে DevSprint এর আয়োজক দল", link: "Solvio হ্যাকাথন দেখুন" },
  ],
  turnout: [
    ["৮০০ জনের বেশি", "দর্শনার্থী বুয়েট ক্লাব ফেয়ারে আমাদের স্টলে", "আগস্ট ২০২৬"],
    ["২৭০ জনের বেশি", "চিকিৎসায় এআই নিয়ে সেমিনারে", "অক্টোবর ২০২৬"],
    ["১৭০ জনের বেশি", "রবির ডেটা প্রাইভেসি রোডশোতে", "সেপ্টেম্বর ২০২৬"],
    ["৬৮টি দল", "আমাদের গেম বানানোর প্রতিযোগিতা GameJam এ", "জানুয়ারি ২০২৩"],
    ["প্রায় ৬,১০০", "অনুসারী আমাদের ফেসবুক পাতায়", "ডিসেম্বর ২০২৬"],
  ],
  facts: [["যা জানালে সুবিধা হয়", "কী করতে চান, কবে, আর কতজনের জন্য"], ["কোথায়", "সাধারণত ইসিই ভবনের আইএসি সেমিনার রুমে, অথবা অনলাইনে"]],
};
const ids = ["ways", "reach", "partners", "talk"];
// The photograph and the event of each way to take part, in the same order
const shots = [["/photos/events/privacy-avengers-roadshow/02.webp", "privacy-avengers-roadshow"], ["/photos/events/gamejam-2023/03.webp", "devsprint-2024"], ["/photos/events/devsprint-2024/02.webp", "solvio-ai-hackathon-2025"]];

export function Partners({ lang }: { lang: Lang }) {
  const t = words[lang], own = { en, bn }[lang];
  return (
    <>
      <PageHeader title={own.title} photo={{ src: "/photos/events/gamefront-2026/01.webp", alt: own.alt }}
        actions={<><a className="btn btn--white" href="#talk">{own.parts[3]}</a><a className="btn btn--clear" href={`mailto:${site.email}?subject=Sponsorship%20and%20partnership`}>{t.emailUs}</a></>}>
        {own.lead}
      </PageHeader>
      <JumpNav phoneOnly label={t.parts} items={ids.map((id, i) => ({ id, label: own.parts[i] }))} />
      <section className="section" id="ways">
        <div className="wrap">
          <div className="section__head"><h2>{own.parts[0]}</h2></div>
          <ul className="scenes scenes--three">{own.formats.map((f, i) => (
            <li key={f.title}>
              <div className="scenes__photo"><Image src={asset(shots[i][0])} alt={f.alt} width={1600} height={1200} sizes="(max-width: 600px) 40vw, (max-width: 900px) 100vw, 32vw" /></div>
              <h3>{f.title}</h3><p>{f.text} <Link href={`/events/${shots[i][1]}`}>{f.link}</Link></p>
            </li>
          ))}</ul>
        </div>
      </section>
      <section className="section section--tint" id="reach">
        <div className="wrap split">
          <div><h2>{own.who}</h2><p className="lead">{own.whoLead}</p></div>
          <dl className="turnout">{own.turnout.map(([n, what, when]) => <div key={what}><dt>{n}</dt><dd>{what}<span>{when}</span></dd></div>)}</dl>
        </div>
      </section>
      <section className="section" id="partners">
        <div className="wrap split">
          <h2>{t.workedWith}</h2>
          <ul className="plain">{t.partners.map((p) => <li key={p.group}><h3>{p.group}</h3><p>{p.names}</p></li>)}</ul>
        </div>
      </section>
      <section className="section section--tint" id="talk">
        <div className="wrap split split--reverse">
          <div><h2>{own.tell}</h2><SendForm kind="message" subject={3} lang={lang} /></div>
          <dl className="facts">
            {own.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            <div><dt>{t.facts.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
