import { ink, rng } from "./paper";

/**
 * The chapter's signature pattern. It is a real algorithm: `lines` values start
 * shuffled on the left, and each column is one pass of an odd-even sort.
 */
function sortPasses(lines: number, seed: number) {
  const r = rng(seed);
  const row = Array.from({ length: lines }, (_, i) => i);
  for (let i = lines - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [row[i], row[j]] = [row[j], row[i]];
  }
  const passes = [[...row]];
  for (let p = 0; p < lines && row.some((v, i) => v !== i); p++) {
    for (let i = p % 2; i + 1 < lines; i += 2) if (row[i] > row[i + 1]) [row[i], row[i + 1]] = [row[i + 1], row[i]];
    passes.push([...row]);
  }
  return passes;
}

export function Weave({ lines, seed, width, height, vertical = false, thin }: {
  lines: number; seed: number; width: number; height: number; vertical?: boolean; thin?: string;
}) {
  const passes = sortPasses(lines, seed);
  const long = vertical ? height : width;
  const short = vertical ? width : height;
  const gap = short / lines;
  const lead = long * 0.05;
  const step = (long * (thin ? 0.95 : 0.78)) / Math.max(1, passes.length - 1);
  const pt = (a: number, b: number) => (vertical ? `${b.toFixed(1)} ${a.toFixed(1)}` : `${a.toFixed(1)} ${b.toFixed(1)}`);

  const paths = Array.from({ length: lines }, (_, value) => {
    const pos = passes.map((p) => (p.indexOf(value) + 0.5) * gap);
    const d = [pt(-20, pos[0])];
    pos.forEach((y, i) => {
      const a = lead + i * step;
      if (i > 0 && y !== pos[i - 1]) d.push(pt(a - step * 0.85, pos[i - 1]), pt(a - step * 0.1, y));
    });
    d.push(pt(long + 20, pos[pos.length - 1]));
    return `M${d.join("L")}`;
  });

  const bands = [ink.white, ink.sky, ink.mist, ink.cyan, ink.orange];
  return (
    <svg className="weave" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio={thin ? "xMidYMid slice" : "none"} aria-hidden="true" focusable="false">
      {paths.map((d, i) =>
        thin ? (
          <path key={i} d={d} fill="none" stroke={thin} strokeWidth="1.5" />
        ) : (
          <g key={i} fill="none" strokeLinejoin="bevel">
            <path d={d} stroke={ink.blue} strokeWidth={gap * 0.98} />
            <path d={d} stroke={bands[Math.floor((i / lines) * bands.length)]} strokeWidth={gap * 0.74} />
          </g>
        ),
      )}
    </svg>
  );
}
