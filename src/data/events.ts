/** The shape of an event, and helpers that are safe to use in the browser. Reading the files is in store.ts. */
export type Lang = "en" | "bn";
export type EventPhoto = { id: string; w: number; h: number; alt: string };
export const kinds = ["Talk", "Workshop", "Competition", "Careers", "Community"] as const;
export type Kind = (typeof kinds)[number];

export type ChapterEvent = {
  slug: string;
  title: string;
  type: Kind;
  /** ISO date of the event, or of its last day. */
  date: string;
  /** Shown instead of the date, for ranges and approximate dates. */
  when?: string;
  /** Dhaka time, 24 hours: "14:30". */
  start?: string;
  end?: string;
  venue?: string;
  partners?: string;
  speakers?: string[];
  summary: string;
  /** Shown on the Bangla pages. */
  summaryBn?: string;
  details?: string[];
  results?: { heading: string; rows: [string, string][] }[];
  links?: { label: string; href: string }[];
  slides?: string;
  recording?: string;
  /** With a link, people register there. Without one, they use the form on the page. */
  registration?: { open: boolean; link?: string; seats?: number };
  /** Hidden from the site until it is ready. */
  draft?: boolean;
  /** Numbers of the reports on events.vtools.ieee.org this entry comes from. Kept in the file only, not sent to the pages. */
  vtools?: number[];
  /** The first is the cover. Files: public/photos/events/<slug>/<id>.webp, with a small copy ending in -s. */
  photos?: EventPhoto[];
  poster?: EventPhoto;
  /** Set when the site is built: the event has a page of its own. Others open in /events/preview. */
  paged?: boolean;
  /** Changed in the dashboard of this browser since the site was built. */
  edited?: boolean;
};

/** Photographs added in the demo dashboard are kept whole in their id, as a data address. */
export const photoSrc = (slug: string, id: string, small = false) => id.startsWith("data:") ? id : `/photos/events/${slug}/${id}${small ? "-s" : ""}.webp`;

export const dhakaToday = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
/** "2026-12-31T14:30", the time in Dhaka. */
export const dhakaNow = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Dhaka", dateStyle: "short", timeStyle: "short" }).format(new Date()).replace(" ", "T");
/** Until it ends, or for the whole of its day when no ending time is known. `now` is a date, with or without a time. */
export const isAhead = (e: ChapterEvent, now = dhakaNow()) => {
  const day = now.slice(0, 10);
  // One that ends after midnight lasts the whole day
  if (e.date !== day || !e.end || e.end <= (e.start ?? "")) return e.date >= day;
  return now.slice(11) < e.end;
};

/** Events with more to show than their line in the list get a page of their own. */
export const hasPage = (e: ChapterEvent) => Boolean(e.paged || e.details || e.speakers || e.results || e.links || e.slides || e.recording || e.photos || e.poster || e.registration) || isAhead(e);

export const eventHref = (e: Pick<ChapterEvent, "slug" | "paged">) => (e.paged ? `/events/${e.slug}` : `/events/preview?event=${e.slug}`);

const BN: Record<string, string> = {
  January: "জানুয়ারি", February: "ফেব্রুয়ারি", March: "মার্চ", April: "এপ্রিল", May: "মে", June: "জুন", July: "জুলাই", August: "আগস্ট",
  September: "সেপ্টেম্বর", October: "অক্টোবর", November: "নভেম্বর", December: "ডিসেম্বর", to: "থেকে", and: "ও",
};
export const digits = (s: string | number, lang: Lang) => (lang === "bn" ? String(s).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]) : String(s));
const toBangla = (s: string) => digits(s.replace(/[A-Za-z]+/g, (w) => BN[w] ?? w), "bn");

export function formatDate(e: Pick<ChapterEvent, "date" | "when">, lang: Lang = "en") {
  const text = e.when ?? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(e.date));
  return lang === "bn" ? toBangla(text) : text;
}

const clock = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return { text: `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""}`, half: h < 12 ? "AM" : "PM" };
};
/** "2:30 PM", "1 to 2:30 PM", "10:30 AM to 12:30 PM" */
export function formatTime({ start, end }: Pick<ChapterEvent, "start" | "end">) {
  if (!start) return undefined;
  const a = clock(start), b = end ? clock(end) : undefined;
  if (!b) return `${a.text} ${a.half}`;
  return a.half === b.half ? `${a.text} to ${b.text} ${b.half}` : `${a.text} ${a.half} to ${b.text} ${b.half}`;
}

/** Dhaka is six hours ahead of UTC all year. Events with no end time are given two hours. */
export function calendarTimes(e: ChapterEvent) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, "");
  if (!e.start) {
    const day = new Date(`${e.date}T00:00:00Z`);
    return { allDay: true, from: stamp(day).slice(0, 8), to: stamp(new Date(+day + 864e5)).slice(0, 8) };
  }
  const from = new Date(`${e.date}T${e.start}:00+06:00`);
  let to = e.end ? new Date(`${e.date}T${e.end}:00+06:00`) : new Date(+from + 2 * 36e5);
  if (to <= from) to = new Date(+to + 864e5);
  return { allDay: false, from: stamp(from), to: stamp(to) };
}
export function googleCalendar(e: ChapterEvent) {
  const { from, to } = calendarTimes(e);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: e.title, dates: `${from}/${to}`, details: e.summary, location: e.venue ?? "" })}`;
}

const safe = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
/** Lines in a calendar file may be 75 bytes long; the rest continues on the next one. */
const fold = (line: string) => {
  const parts = [""];
  let size = 0;
  for (const c of line) {
    const n = new TextEncoder().encode(c).length;
    if (size + n > 73) { parts.push(""); size = 0; }
    parts[parts.length - 1] += c;
    size += n;
  }
  return parts.join("\r\n ");
};

/** The calendar file of an event, with a reminder an hour before. */
export function calendarFile(event: ChapterEvent) {
  const { allDay, from, to } = calendarTimes(event), kind = allDay ? ";VALUE=DATE" : "";
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//IEEE CS BUET//Events//EN", "BEGIN:VEVENT",
    `UID:${event.slug}@ieee-cs-buet`, `DTSTAMP:${from.length > 8 ? from : `${from}T000000Z`}`, `DTSTART${kind}:${from}`, `DTEND${kind}:${to}`,
    `SUMMARY:${safe(event.title)}`, `DESCRIPTION:${safe(event.summary)}`, ...(event.venue ? [`LOCATION:${safe(event.venue)}`] : []),
    "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT1H", `DESCRIPTION:${safe(event.title)}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
}
