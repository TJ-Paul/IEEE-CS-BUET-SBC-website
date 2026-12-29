import { readFileSync } from "node:fs";
import { join } from "node:path";
import demo from "../../content/demo.json";
import { type ChapterEvent, dhakaToday, hasPage } from "./events";
import type { Chapter, People } from "./people";

/** Events, people and membership live in /content as plain files, which can be edited on GitHub. Pages read them when the site is built. */
type Files = { events: ChapterEvent[]; people: People; chapter: Chapter };
const path = (name: string) => join(/* turbopackIgnore: true */ process.cwd(), "content", `${name}.json`);

export const read = <K extends keyof Files>(name: K): Files[K] => JSON.parse(readFileSync(path(name), "utf8"));

const inDays = (n: number) => new Date(Date.parse(dhakaToday()) + n * 864e5).toISOString().slice(0, 10);

/** Everything, drafts included, newest first. While the demo is on, its made-up events are always a few weeks ahead. */
export function allEvents(): ChapterEvent[] {
  const samples = demo.on ? demo.events.map(({ inDays: n, ...e }) => ({ ...e, date: inDays(n) }) as ChapterEvent) : [];
  return [...read("events"), ...samples].map(({ vtools: _, ...e }: ChapterEvent) => ({ ...e, paged: (!e.draft && hasPage(e)) || undefined })).sort((a, b) => b.date.localeCompare(a.date));
}
export const publicEvents = () => allEvents().filter((e) => !e.draft);

/** What the home page needs: those ahead, the latest, and any its picture row may show, without their long texts. */
export const homeEvents = () => publicEvents().map(({ details: _, results: __, speakers: ___, links: ____, ...e }) => e).filter((e, i) => i < 14 || e.photos);

/** While the demo is on, applications are shown open so the form can be tried. */
export function chapterInfo(): Chapter {
  const c = read("chapter"), a = demo.applications;
  return demo.on && a.open && !c.applications.open ? { ...c, applications: { ...c.applications, open: true, closes: inDays(a.closesIn), sample: true } } : c;
}
