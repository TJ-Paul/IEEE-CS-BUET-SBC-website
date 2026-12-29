import type { Metadata } from "next";
import { EventList } from "@/admin/Events";

export const metadata: Metadata = { title: "Events" };
export default function Page() { return <EventList />; }
