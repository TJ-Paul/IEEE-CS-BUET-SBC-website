import Link from "next/link";

export default function NotFound() {
  return (
    <section className="intro intro--full tone-blue">
      <h1 className="display display--xl">Page not found</h1>
      <p className="lead intro__lead">The link may be old, or the address may have a typo.</p>
      <Link className="btn btn--white" href="/">Go to the home page</Link>
    </section>
  );
}
