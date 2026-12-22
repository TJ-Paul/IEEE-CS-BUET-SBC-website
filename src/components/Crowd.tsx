import type { CSSProperties } from "react";
import { cut, disc, ink, rect } from "./paper";
import { Figure, type Hair } from "./Portrait";

type Person = { x: number; y: number; size: number; skin: string; hair: string; top: string; kind: Hair; glasses?: boolean; holds?: "code" | "star" };

// Back row first, so the front row overlaps it.
const people: Person[] = [
  { x: -40, y: 118, size: 0.86, skin: ink.peach, hair: ink.navy, top: ink.sky, kind: "quiff" },
  { x: 165, y: 96, size: 0.86, skin: ink.white, hair: ink.navy, top: ink.cyan, kind: "bun", glasses: true, holds: "code" },
  { x: 395, y: 122, size: 0.86, skin: ink.peach, hair: ink.white, top: ink.sky, kind: "scarf" },
  { x: 605, y: 88, size: 0.86, skin: ink.white, hair: ink.navy, top: ink.cyan, kind: "short" },
  { x: 815, y: 116, size: 0.86, skin: ink.peach, hair: ink.navy, top: ink.sky, kind: "curly", glasses: true },
  { x: 1020, y: 92, size: 0.86, skin: ink.white, hair: ink.navy, top: ink.cyan, kind: "long", holds: "star" },
  { x: 1215, y: 120, size: 0.86, skin: ink.peach, hair: ink.navy, top: ink.sky, kind: "short", glasses: true },
  { x: 40, y: 268, size: 1, skin: ink.peach, hair: ink.orange, top: ink.navy, kind: "long" },
  { x: 285, y: 282, size: 1, skin: ink.white, hair: ink.navy, top: ink.orange, kind: "short", glasses: true },
  { x: 535, y: 264, size: 1, skin: ink.peach, hair: ink.navy, top: ink.white, kind: "curly" },
  { x: 775, y: 280, size: 1, skin: ink.white, hair: ink.cyan, top: ink.navy, kind: "scarf" },
  { x: 1010, y: 266, size: 1, skin: ink.peach, hair: ink.navy, top: ink.orange, kind: "quiff", glasses: true },
];

/** The students of "run by students". Decorative: the sentence above says the same thing. */
export function Crowd() {
  return (
    <svg className="crowd" viewBox="0 12 1440 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path d={disc(720, 420, 410, 370, 5, 26)} fill={ink.orange} />
      <path d={cut([[-30, 330], [330, 270], [720, 330], [1130, 262], [1480, 330], [1480, 560], [-30, 560]], 8, 9)} fill={ink.navy} />
      {people.map((p, i) => (
        <g key={i} className="pop" style={{ "--n": i } as CSSProperties}>
          <g>
            <g transform={`translate(${p.x} ${p.y}) scale(${p.size})`}>
              {p.holds && (
                <>
                  <path d={cut([[318, 372], [352, 380], [372, 70], [340, 66]], i, 4)} fill={p.top} />
                  <path d={disc(357, 66, 24, 26, i, 9)} fill={p.skin} />
                  <path d={rect(276, -76, 164, 126, i + 3, 6)} fill={ink.white} />
                  {p.holds === "code" ? (
                    <>
                      <path d={cut([[328, -52], [340, -40], [314, -12], [340, 14], [328, 26], [290, -12]], 2, 2)} fill={ink.blue} />
                      <path d={cut([[388, -52], [376, -40], [402, -12], [376, 14], [388, 26], [426, -12]], 3, 2)} fill={ink.blue} />
                    </>
                  ) : (
                    <path d={cut([[358, -64], [371, -30], [408, -28], [380, -5], [390, 32], [358, 11], [326, 32], [336, -5], [308, -28], [345, -30]], 4, 1.5)} fill={ink.orange} />
                  )}
                </>
              )}
              <Figure look={{ ...p, glasses: !!p.glasses }} hair={p.kind} seed={i * 13 + 5} />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
