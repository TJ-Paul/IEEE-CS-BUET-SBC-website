import type { ReactNode } from "react";
import { site } from "@/content/site";

const icons = {
  linkedin: <path d="M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4M3 8.8h3V21H3zM9 8.8h2.9v1.7h.05c.4-.77 1.4-1.98 3.45-1.98 3.7 0 4.6 2.4 4.6 5.6V21h-3v-6.1c0-1.5-.03-3.3-2.05-3.3-2.05 0-2.95 1.5-2.95 3.2V21H9z" />,
  github: <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.300 4.700-4.600 5 .4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2" />,
  email: <path fillRule="evenodd" d="M2 4h20v16H2zM4 7.4V18h16V7.4l-8 5.9zM5 6l7 5.1L19 6z" />,
  facebook: <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />,
};

export const Icon = ({ of }: { of: keyof typeof icons }) => <svg viewBox="0 0 24 24" aria-hidden="true">{icons[of]}</svg>;

/** A link to the chapter's email or Facebook page, with its icon in front. */
export function ContactLink({ to, children }: { to: "email" | "facebook"; children: ReactNode }) {
  return (
    <a className="contact" href={to === "email" ? `mailto:${site.email}` : site.facebook}>
      <Icon of={to} />
      <span>{children}</span>
    </a>
  );
}
