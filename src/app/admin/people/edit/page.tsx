import type { Metadata } from "next";
import { EditPerson } from "@/admin/People";

export const metadata: Metadata = { title: "Person" };
export default function Page() { return <EditPerson />; }
