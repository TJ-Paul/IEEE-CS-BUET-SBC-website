"use client";

import { useState } from "react";
import { Weave } from "./Weave";

export function HeroWeave() {
  const [seed, setSeed] = useState(7);
  return (
    <div className="hero-weave">
      <div className="hero-weave__art" key={seed}>
        <Weave lines={20} seed={seed} width={1440} height={400} />
      </div>
      <button type="button" className="btn btn--white" onClick={() => setSeed((s) => s + 1)}>Shuffle and sort again</button>
    </div>
  );
}
