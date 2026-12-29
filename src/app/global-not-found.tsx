import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { words } from "@/content/words";
import { Shell } from "@/views/Shell";

export const metadata: Metadata = { title: "Page not found | IEEE CS BUET" };

export default function NotFound() {
  const { en, bn } = words;
  return (
    <Shell lang="en">
      <PageHeader title={en.notFound}>{en.notFoundText}</PageHeader>
      <section className="section"><div className="wrap actions"><Link className="btn btn--blue" href="/">{en.goHome}</Link><Link className="btn btn--line" href="/bn" lang="bn">{bn.goHome}</Link></div></section>
    </Shell>
  );
}
