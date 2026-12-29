import type { Metadata } from "next";
import { words } from "@/content/words";
import { dhakaToday } from "@/data/events";
import { publicEvents } from "@/data/store";
import { Events } from "@/views/Events";

export const metadata: Metadata = { title: words.en.events, description: words.en.eventsDescription };
export default function Page() { return <Events lang="en" built={publicEvents()} today={dhakaToday()} />; }
