import type { Metadata } from "next";
import { words } from "@/content/words";
import { Contact } from "@/views/Contact";

export const metadata: Metadata = { title: words.en.contact, description: words.en.contactDescription };
export default function Page() { return <Contact lang="en" />; }
