import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Updates } from "@/components/Updates";
import { words } from "@/content/words";

const t = words.en.updates;
export const metadata: Metadata = { title: t.leaveTitle };

/** Where the link at the end of every news email leads. */
export default function Page() {
  return (
    <>
      <PageHeader title={t.leaveTitle}>{t.leaveLead}</PageHeader>
      <section className="section"><div className="wrap"><Updates place="leave" leaving /></div></section>
    </>
  );
}
