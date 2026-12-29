import type { CSSProperties } from "react";
import { words } from "@/content/words";
import type { Lang } from "@/data/events";

// Positions are percentages of the drawing. IEEE splits into the society and the section; both lines meet at the chapter.
const places = [
  { x: 0.5, y: 50, w: 15 },
  { x: 34, y: 16, w: 30 },
  { x: 25, y: 84, w: 21 },
  { x: 48, y: 84, w: 21 },
  { x: 75, y: 50, w: 24, here: true },
];
const lanes = ["M.5 50H16L21 16H66L71 50H200", "M.5 50H16L21 84H66L71 50H200"];

/** Where the chapter belongs within IEEE, as a line that lights up from IEEE to BUET. */
export function Lineage({ lang }: { lang: Lang }) {
  const t = words[lang];
  const lines = lanes.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />);
  return (
    <div className="lineage">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines}</svg>
      <svg className="lineage__lit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines}</svg>
      <ol>
        {places.map((p, i) => (
          <li key={i} data-here={p.here} style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--w": `${p.w}%`, "--i": i } as CSSProperties}>
            <h3>{t.lineage[i][0]}</h3><p>{t.lineage[i][1]}</p>
            {p.here && <p>{t.whereWeMeet}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
