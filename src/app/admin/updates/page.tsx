import type { Metadata } from "next";
import { Mailing } from "@/admin/Mailing";

export const metadata: Metadata = { title: "Email updates" };
export default function Page() { return <Mailing />; }
