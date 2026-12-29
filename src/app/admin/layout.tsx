import type { Metadata } from "next";
import { Frame } from "@/admin/Frame";
import { dhakaToday } from "@/data/events";
import { allEvents, chapterInfo, read } from "@/data/store";
import { fonts } from "@/views/Shell";
import "@/admin/admin.css";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s | Dashboard" }, robots: { index: false, follow: false } };
export { viewport } from "@/views/Shell";

/** The committee's dashboard. In the demo it runs entirely in the visitor's browser. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`admin ${fonts}`}>
      <body><a className="skip" href="#main">Skip to content</a><Frame built={{ events: allEvents(), people: read("people"), chapter: chapterInfo(), today: dhakaToday() }}>{children}</Frame></body>
    </html>
  );
}
