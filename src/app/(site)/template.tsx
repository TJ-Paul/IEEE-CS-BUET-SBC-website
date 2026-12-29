"use client";

import { useEffect, useState, ViewTransition } from "react";

let arrived = false;

/**
 * Mounted again for each page. The old page fades out while the new one fades in, and an event's photograph
 * grows from its card into the page. Going back only fades in, because browsers leave that to the page itself.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [moved] = useState(() => arrived);
  useEffect(() => { arrived = true; }, []);
  return <ViewTransition enter="page" exit="page" default="none"><div data-moved={moved || undefined}>{children}</div></ViewTransition>;
}
