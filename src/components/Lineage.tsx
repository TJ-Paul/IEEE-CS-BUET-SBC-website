import type { CSSProperties } from "react";

// Positions are percentages of the drawing. IEEE splits into the society and the section; both lines meet at the chapter.
const places = [
  { name: "IEEE", note: "Fosters technological innovation and excellence for the benefit of humanity", x: 0.5, y: 50, w: 15 },
  { name: "IEEE Computer Society", note: "Our field", x: 34, y: 16, w: 30 },
  { name: "IEEE Bangladesh Section", note: "Our country", x: 25, y: 84, w: 21 },
  { name: "IEEE BUET Student Branch", note: "Our parent branch, founded 19 November 1994", x: 48, y: 84, w: 21 },
  { name: "Our chapter", note: "Started 15 July 2019", x: 75, y: 50, w: 24, here: true },
];
const lanes = ["M.5 50H16L21 16H66L71 50H200", "M.5 50H16L21 84H66L71 50H200"];

/** Where the chapter belongs within IEEE, as a line that lights up from IEEE to BUET. */
export function Lineage() {
  const lines = lanes.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />);
  return (
    <div className="lineage">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines}</svg>
      <svg className="lineage__lit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines}</svg>
      <ol>
        {places.map((p, i) => (
          <li key={p.name} data-here={p.here} style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--w": `${p.w}%`, "--i": i } as CSSProperties}>
            <h3>{p.name}</h3><p>{p.note}</p>
            {p.here && <p>We usually meet in the IAC Seminar Room, on the ground floor of the ECE Building at BUET, Dhaka.</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
