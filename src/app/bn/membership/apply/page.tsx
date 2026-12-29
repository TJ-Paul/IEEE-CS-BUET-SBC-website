import type { Metadata } from "next";
import { words } from "@/content/words";
import { dhakaToday } from "@/data/events";
import { chapterInfo } from "@/data/store";
import { Apply } from "@/views/Membership";

export const metadata: Metadata = { title: words.bn.apply, description: words.bn.applyDescription };
export default function Page() { return <Apply lang="bn" chapter={chapterInfo()} today={dhakaToday()} />; }
