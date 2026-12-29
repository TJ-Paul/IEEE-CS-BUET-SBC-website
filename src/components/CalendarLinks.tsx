import { asset } from "@/content/asset";
import { calendarFile, type ChapterEvent, googleCalendar } from "@/data/events";

/** Google opens its own page; everything else (Apple, Outlook, phones) opens the file. */
export const CalendarLinks = ({ event }: { event: ChapterEvent }) => (
  <div className="calendar">
    <p>Add to your calendar</p>
    <a className="btn btn--line" href={googleCalendar(event)} target="_blank" rel="noreferrer">Google</a>
    {event.paged && !event.edited
      ? <a className="btn btn--line" href={asset(`/events/${event.slug}/event.ics`)}>Apple or Outlook</a>
      : <a className="btn btn--line" href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendarFile(event))}`} download={`${event.slug}.ics`}>Apple or Outlook</a>}
  </div>
);
