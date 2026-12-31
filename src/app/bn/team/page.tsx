import type { Metadata } from "next";
import { words } from "@/content/words";
import { read } from "@/data/store";
import { Team } from "@/views/Team";

export const metadata: Metadata = { title: words.bn.nav[2].label };
export default function Page() { return <Team lang="bn" built={read("people")} />; }
