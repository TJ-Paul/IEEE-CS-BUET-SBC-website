import type { Metadata } from "next";
import { Inbox } from "@/admin/Inbox";

export const metadata: Metadata = { title: "Registrations" };
export default function Page() { return <Inbox kind="registration" />; }
