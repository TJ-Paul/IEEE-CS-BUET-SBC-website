import type { Metadata } from "next";
import { words } from "@/content/words";
import { Contact } from "@/views/Contact";

export const metadata: Metadata = { title: words.bn.contact, description: words.bn.contactDescription };
export default function Page() { return <Contact lang="bn" />; }
