import type { Metadata } from "next";
import { Suspense } from "react";
import { dhakaToday } from "@/data/events";
import { NewEvent } from "@/views/NewEvent";

export const metadata: Metadata = { title: "Event" };
export default function Page() { return <Suspense><NewEvent today={dhakaToday()} /></Suspense>; }
