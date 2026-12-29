import type { Metadata } from "next";
import { Membership } from "@/admin/Membership";

export const metadata: Metadata = { title: "Membership" };
export default function Page() { return <Membership />; }
