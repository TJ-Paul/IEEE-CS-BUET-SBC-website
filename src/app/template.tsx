"use client";

import { useEffect, useState } from "react";

let arrived = false;

/** Mounted again for each page, so moving between pages fades instead of cutting. The first page shows at once. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [moved] = useState(() => arrived);
  useEffect(() => { arrived = true; }, []);
  return <div data-moved={moved || undefined}>{children}</div>;
}
