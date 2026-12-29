import type { Metadata } from "next";
import { Inbox } from "@/admin/Inbox";

export const metadata: Metadata = { title: "Applications" };
export default function Page() { return <Inbox kind="application" />; }
