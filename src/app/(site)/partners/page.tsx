import type { Metadata } from "next";
import { Partners } from "@/views/Partners";

export const metadata: Metadata = { title: "For companies and sponsors", description: "Meet BUET students through talks, contests and career sessions with the IEEE Computer Society chapter at BUET." };
export default function Page() { return <Partners lang="en" />; }
