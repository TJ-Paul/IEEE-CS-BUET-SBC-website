import type { Metadata } from "next";
import { words } from "@/content/words";
import { dhakaToday } from "@/data/events";
import { publicEvents } from "@/data/store";
import { Events } from "@/views/Events";

export const metadata: Metadata = { title: words.bn.events, description: words.bn.eventsDescription };
export default function Page() { return <Events lang="bn" built={publicEvents()} today={dhakaToday()} />; }
