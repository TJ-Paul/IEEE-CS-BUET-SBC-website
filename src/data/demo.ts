"use client";

import { useSyncExternalStore } from "react";
import samples from "../../content/demo.json";
import { type ChapterEvent, dhakaNow, isAhead, type Lang } from "./events";
import type { FormKind } from "./forms";
import type { Chapter, People } from "./people";

/**
 * A pretend database for the demo. It starts from content/demo.json and keeps every change in this browser only.
 * When the chapter has a server, the functions here are what it has to provide.
 */
export type Entry = {
  id: string; kind: FormKind; created: number; status: string; name: string; email: string; answers: Record<string, string>;
  /** For a registration. */
  event?: string;
  /** Written by the committee, about an applicant. */
  note?: string;
};
export type Subscriber = { email: string; created: number; lang: Lang };
export type Update = { id: string; created: number; subject: string; body: string; to: number };
export const statuses: Record<FormKind, string[]> = {
  message: ["new", "answered"],
  application: ["new", "shortlisted", "accepted", "not selected"],
  registration: ["registered", "attended", "cancelled"],
};

type Kept = {
  /** Only events that were changed. Null for a deleted one. */
  events?: Record<string, ChapterEvent | null>;
  people?: People;
  chapter?: Chapter;
  entries?: Entry[];
  subscribers?: Subscriber[];
  updates?: Update[];
};
const DATA = "ieee-cs-demo", DOOR = "ieee-cs-demo-signed-in";

let kept: Kept | undefined, door: boolean | undefined;
const watchers = new Set<() => void>();
const tell = () => watchers.forEach((w) => w());
const look = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const now = () => {
  if (!kept) { try { kept = JSON.parse(look(DATA) ?? "{}") as Kept; } catch { kept = {}; } }
  return kept;
};
function watch(w: () => void) {
  if (!watchers.size) addEventListener("storage", elsewhere);
  watchers.add(w);
  return () => { watchers.delete(w); if (!watchers.size) removeEventListener("storage", elsewhere); };
}
/** Another tab changed something. */
function elsewhere(e: StorageEvent) { if (e.key === DATA || e.key === DOOR || e.key === null) { kept = undefined; door = undefined; tell(); } }

export const FULL = "This browser has no room left for the demo. Delete some photographs you added, or start over.";
/** Returns what went wrong, if anything. */
function keep(change: Partial<Kept>): string | undefined {
  const next = { ...now(), ...change };
  try { localStorage.setItem(DATA, JSON.stringify(next)); }
  catch (e) { if ((e as DOMException).name === "QuotaExceededError") return FULL; /* Storage is blocked: it lasts until the page is closed */ }
  kept = next;
  tell();
}

/* What the demo starts with */
const began = Date.now(), ago = (hours: number) => began - hours * 36e5;
const first = {
  entries: samples.on ? samples.entries.map(({ ago: h, ...e }) => ({ ...e, created: ago(h) }) as unknown as Entry) : [],
  subscribers: samples.on ? samples.subscribers.map((s) => ({ email: s.email, lang: (s.lang ?? "en") as Lang, created: ago(s.ago) })) : [],
  updates: samples.on ? samples.updates.map(({ ago: h, ...u }) => ({ ...u, created: ago(h) })) : [],
};
const table = <K extends keyof typeof first>(name: K) => (now()[name] ?? first[name]) as (typeof first)[K];
const id = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/* Signing in. This only opens a demonstration: it protects nothing, and the password is shown on the page. */
export const demoLogin = samples.login;
export const demoOn = samples.on;
export function signIn(username: string, password: string) {
  if (username.trim().toLowerCase() !== demoLogin.username || password !== demoLogin.password) return false;
  try { localStorage.setItem(DOOR, "1"); } catch { /* Lasts until the page is closed */ }
  door = true;
  tell();
  return true;
}
export function signOut() { try { localStorage.removeItem(DOOR); } catch { /* Nothing was kept */ } door = false; tell(); }
/** Null until the page has started in the browser. */
export const useSignedIn = () => useSyncExternalStore<boolean | null>(watch, () => (door ??= look(DOOR) === "1"), () => null);

/** Puts back what the demo started with. */
export function startOver() { try { localStorage.removeItem(DATA); } catch { /* Nothing was kept */ } kept = {}; round += 1; tell(); }
let round = 0;
/** Counts how often the demo was started over, so that open forms can be filled afresh. */
export const useRound = () => useSyncExternalStore(watch, () => round, () => 0);

/* Reading. Until the page has started, everything is as it was when the site was built. */
const nothing: Kept = {};
const useKept = () => useSyncExternalStore(watch, now, () => nothing);
/** The date and time in Dhaka, or the date the site was built until the page has started. */
export const useToday = (built: string) => useSyncExternalStore(() => () => {}, dhakaNow, () => built);

const newestFirst = (a: ChapterEvent, b: ChapterEvent) => b.date.localeCompare(a.date);
/** Every event with this browser's changes, newest first, drafts included. */
export function useAllEvents(built: ChapterEvent[]) {
  const { events: changed } = useKept();
  if (!changed) return built;
  const known = new Set(built.map((e) => e.slug));
  return [...built.map((e) => (e.slug in changed ? changed[e.slug] : e)), ...Object.values(changed).filter((e) => e && !known.has(e.slug))].filter((e) => e !== null).sort(newestFirst);
}
/** What visitors see: past events newest first, upcoming ones soonest first. */
export function useEvents(built: ChapterEvent[], builtOn: string) {
  const today = useToday(builtOn), events = useAllEvents(built).filter((e) => !e.draft);
  return { events, today, past: events.filter((e) => !isAhead(e, today)), upcoming: events.filter((e) => isAhead(e, today)).reverse() };
}
/** One event, or undefined if it is not on the site. */
export function useEvent(slug: string, built?: ChapterEvent) {
  const { events } = useKept(), e = events && slug in events ? events[slug] : built;
  return e && !e.draft ? e : undefined;
}
export const usePeople = (built: People) => useKept().people ?? built;
/** `openNow` is false once the closing date has passed. */
export function useChapter(built: Chapter, builtOn: string) {
  const today = useToday(builtOn), chapter = useKept().chapter ?? built, { open, closes } = chapter.applications;
  return { ...chapter, openNow: open && (!closes || closes >= today.slice(0, 10)) };
}
const newest = <T extends { created: number }>(list: T[]) => [...list].sort((a, b) => b.created - a.created);
export const useEntries = (kind: FormKind) => { useKept(); return newest(table("entries").filter((e) => e.kind === kind)); };
export const useSubscribers = () => { useKept(); return newest(table("subscribers")); };
export const useUpdates = () => { useKept(); return newest(table("updates")); };
/** Places taken, by event. */
export function useTaken() {
  const taken: Record<string, number> = {};
  for (const e of useKept().entries ?? first.entries) if (e.kind === "registration" && e.event && e.status !== "cancelled") taken[e.event] = (taken[e.event] ?? 0) + 1;
  return taken;
}

/* Changing */
export const saveEvent = (e: ChapterEvent) => keep({ events: { ...now().events, [e.slug]: { ...e, edited: true } } });
export const deleteEvent = (slug: string) => keep({ events: { ...now().events, [slug]: null } });
export const savePeople = (people: People) => keep({ people });
export const saveChapter = (chapter: Chapter) => keep({ chapter });

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
export const registered = (event: string, email: string) => table("entries").some((e) => e.event === event && e.status !== "cancelled" && same(e.email, email));
export function addEntry(kind: FormKind, { name, email, ...answers }: Record<string, string>, event?: string) {
  return keep({ entries: [...table("entries"), { id: id(), kind, created: Date.now(), status: statuses[kind][0], name: name.trim(), email: email.trim(), answers, event }] });
}
export const changeEntry = (which: string, change: Partial<Entry>) => keep({ entries: table("entries").map((e) => (e.id === which ? { ...e, ...change } : e)) });
export const deleteEntry = (which: string) => keep({ entries: table("entries").filter((e) => e.id !== which) });

/** False if the address is already on the list. */
export function subscribe(email: string, lang: Lang) {
  if (table("subscribers").some((s) => same(s.email, email))) return false;
  keep({ subscribers: [...table("subscribers"), { email: email.trim(), created: Date.now(), lang }] });
  return true;
}
/** False if the address was not on the list. */
export function unsubscribe(email: string) {
  const list = table("subscribers"), left = list.filter((s) => !same(s.email, email));
  if (left.length === list.length) return false;
  keep({ subscribers: left });
  return true;
}
export const sendUpdate = (subject: string, body: string) => keep({ updates: [...table("updates"), { id: id(), created: Date.now(), subject, body, to: table("subscribers").length }] });
