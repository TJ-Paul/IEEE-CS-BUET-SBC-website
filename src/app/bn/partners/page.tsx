import type { Metadata } from "next";
import { words } from "@/content/words";
import { Partners } from "@/views/Partners";

export const metadata: Metadata = { title: words.bn.forCompanies };
export default function Page() { return <Partners lang="bn" />; }
