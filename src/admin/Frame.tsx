"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, type ReactNode, Suspense, useContext, useEffect, useRef, useState } from "react";
import { demoLogin, signIn, signOut, startOver, useEntries, useRound, useSignedIn } from "@/data/demo";
import type { ChapterEvent } from "@/data/events";
import type { Chapter, People } from "@/data/people";
import { Ask } from "./kit";

/** What the site was built with. The demo's own changes are laid over it. */
type Built = { events: ChapterEvent[]; people: People; chapter: Chapter; today: string };
const Site = createContext<Built>(null!);
export const useBuilt = () => useContext(Site);

const places = [["", "Overview"], ["/messages", "Messages"], ["/applications", "Applications"], ["/registrations", "Registrations"], ["/events", "Events"], ["/people", "People"], ["/membership", "Membership"], ["/updates", "Email updates"]] as const;

function Door() {
  const [name, setName] = useState(""), [password, setPassword] = useState(""), [wrong, setWrong] = useState(false);
  return (
    <main id="main" className="admin-door" tabIndex={-1}>
      <h1>Committee sign-in</h1>
      <p>For the officers who look after the website. Visitors do not need an account.</p>
      <form className="form" onSubmit={(e) => { e.preventDefault(); setWrong(!signIn(name, password)); }}>
        <div className="field"><label htmlFor="username">Username</label><input id="username" name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} required value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={wrong} aria-describedby={wrong ? "wrong" : undefined} />
          <div role="alert">{wrong && <p className="field__error" id="wrong">The username or password is not right.</p>}</div></div>
        <button type="submit" className="btn btn--blue">Sign in</button>
      </form>
      <div className="admin-door__demo">
        <h2>Demo sign-in</h2>
        <dl><div><dt>Username</dt><dd>{demoLogin.username}</dd></div><div><dt>Password</dt><dd>{demoLogin.password}</dd></div></dl>
        <button type="button" className="btn btn--line" onClick={() => { setName(demoLogin.username); setPassword(demoLogin.password); setWrong(false); }}>Fill these in</button>
      </div>
      <p><Link href="/">Back to the site</Link></p>
    </main>
  );
}

function Top() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const fresh = { "/messages": useEntries("message").filter((e) => e.status === "new").length, "/applications": useEntries("application").filter((e) => e.status === "new").length } as Record<string, number>;
  const row = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = row.current!, on = list.querySelector("[aria-current]")?.getBoundingClientRect(), box = list.getBoundingClientRect();
    if (on) list.scrollBy({ left: on.left + on.width / 2 - (box.left + box.width / 2), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [path]);
  return (
    <header className="admin-top">
      <div className="admin-wrap">
        <Link href="/admin" className="admin-top__name">IEEE CS BUET <span>Dashboard</span></Link>
        <Link href="/">View the site</Link>
        <button type="button" className="text-button" onClick={signOut}>Sign out</button>
      </div>
      <nav className="admin-wrap" aria-label="Dashboard"><ul ref={row}>{places.map(([href, label]) => (
        <li key={href}><Link href={`/admin${href}`} aria-current={(href ? path.startsWith(`/admin${href}`) : path === "/admin") ? "page" : undefined}>{label}{fresh[href] > 0 && <span className="admin-count">{fresh[href]}<span className="unseen"> new</span></span>}</Link></li>
      ))}</ul></nav>
    </header>
  );
}

export function Frame({ built, children }: { built: Built; children: ReactNode }) {
  const signedIn = useSignedIn(), round = useRound();
  if (signedIn === null) return <noscript>The dashboard needs JavaScript.</noscript>;
  if (!signedIn) return <Door />;
  return (
    <Site value={built}>
      <Top />
      <div className="admin-demo"><div className="admin-wrap"><p>Demo: every change stays in this browser. Look at the site to see it there.</p><Ask label="Start over" question="Undo every change?" yes="Undo all" no="Keep them" run={startOver} /></div></div>
      <Suspense key={round}>{children}</Suspense>
    </Site>
  );
}

/** One screen of the dashboard. */
export const Desk = ({ title, back, side, children }: { title: string; back?: { href: string; label: string }; side?: ReactNode; children: ReactNode }) => (
  <main id="main" className="admin-wrap admin-main" tabIndex={-1}>
    {back && <Link className="admin-back" href={back.href}>{back.label}</Link>}
    <div className="admin-head"><h1>{title}</h1>{side}</div>
    {children}
  </main>
);
