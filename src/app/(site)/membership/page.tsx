import type { Metadata } from "next";
import { words } from "@/content/words";
import { dhakaToday } from "@/data/events";
import { chapterInfo } from "@/data/store";
import { Membership } from "@/views/Membership";

export const metadata: Metadata = { title: words.en.membership, description: words.en.membershipDescription };
export default function Page() { return <Membership lang="en" chapter={chapterInfo()} today={dhakaToday()} />; }
