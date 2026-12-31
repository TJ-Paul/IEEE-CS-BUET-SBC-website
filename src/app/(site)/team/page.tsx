import type { Metadata } from "next";
import { read } from "@/data/store";
import { Team } from "@/views/Team";

export const generateMetadata = (): Metadata => ({ title: "Committee", description: `The ${read("people").term} executive committee of the IEEE Computer Society chapter at BUET, and its past leaders.` });

export default function Page() { return <Team lang="en" built={read("people")} />; }
