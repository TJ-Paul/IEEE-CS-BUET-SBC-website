import type { Metadata } from "next";
import { words } from "@/content/words";
import { About } from "@/views/About";

export const metadata: Metadata = { title: words.en.about, description: words.en.aboutDescription };
export default function Page() { return <About lang="en" />; }
