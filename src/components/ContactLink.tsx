import type { ReactNode } from "react";
import { site } from "@/content/site";

const icons = {
  email: <path fillRule="evenodd" d="M2 4h20v16H2zM4 7.4V18h16V7.4l-8 5.9zM5 6l7 5.1L19 6z" />,
  facebook: <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />,
};

/** A link to the chapter's email or Facebook page, with its icon in front. */
export function ContactLink({ to, children }: { to: keyof typeof icons; children: ReactNode }) {
  return (
    <a className="contact" href={to === "email" ? `mailto:${site.email}` : site.facebook}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{icons[to]}</svg>
      <span>{children}</span>
    </a>
  );
}
