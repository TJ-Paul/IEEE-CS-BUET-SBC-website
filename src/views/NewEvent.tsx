"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { site } from "@/content/site";
import { useEvent } from "@/data/demo";
import { EventView } from "./EventView";

/** Events added in the demo dashboard have no page of their own until the site is built again, so they all open here. */
export function NewEvent({ today }: { today: string }) {
  const slug = useSearchParams().get("event") ?? "", title = useEvent(slug)?.title;
  // The page's own title arrives a moment after it, so it is set again
  useEffect(() => {
    if (!title) return;
    const name = () => { document.title = `${title} | ${site.shortName}`; };
    name();
    const later = setTimeout(name, 600);
    return () => clearTimeout(later);
  }, [title]);
  return <EventView key={slug} slug={slug} today={today} />;
}
