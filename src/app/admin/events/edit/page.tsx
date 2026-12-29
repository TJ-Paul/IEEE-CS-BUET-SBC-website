import type { Metadata } from "next";
import { EditEvent } from "@/admin/Events";

export const metadata: Metadata = { title: "Event" };
export default function Page() { return <EditEvent />; }
