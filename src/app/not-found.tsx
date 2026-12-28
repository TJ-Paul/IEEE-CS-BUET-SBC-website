import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">The address may be incorrect, or the page may have moved.</PageHeader>
      <section className="section"><div className="wrap"><Link className="btn btn--blue" href="/">Go to the home page</Link></div></section>
    </>
  );
}
