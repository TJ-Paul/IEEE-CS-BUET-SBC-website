import type { Metadata } from "next";
import { words } from "@/content/words";
import { dhakaToday } from "@/data/events";
import { chapterInfo } from "@/data/store";
import { Membership } from "@/views/Membership";

export const metadata: Metadata = { title: words.bn.membership, description: words.bn.membershipDescription };
export default function Page() { return <Membership lang="bn" chapter={chapterInfo()} today={dhakaToday()} />; }
