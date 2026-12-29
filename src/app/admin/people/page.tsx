import type { Metadata } from "next";
import { PeopleList } from "@/admin/People";

export const metadata: Metadata = { title: "People" };
export default function Page() { return <PeopleList />; }
