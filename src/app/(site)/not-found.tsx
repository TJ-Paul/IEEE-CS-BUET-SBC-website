import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { words } from "@/content/words";

export default function NotFound() {
  const t = words.en;
  return (
    <>
      <PageHeader title={t.notFound}>{t.notFoundText}</PageHeader>
      <section className="section"><div className="wrap"><Link className="btn btn--blue" href="/">{t.goHome}</Link></div></section>
    </>
  );
}
