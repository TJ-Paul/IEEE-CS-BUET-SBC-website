import type { PosterKind } from "@/content/events";
import { cut, disc, ink, rect } from "./paper";

/** Cut-paper event artwork. Purely decorative: the title always sits next to it as text. */
export function Poster({ kind }: { kind: PosterKind }) {
  return (
    <svg className="poster" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {art[kind]}
    </svg>
  );
}

const nodes: [number, number][] = [[120, 110], [120, 230], [120, 345], [300, 165], [300, 290], [480, 228]];
const links = [[0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]];

const art: Record<PosterKind, React.ReactNode> = {
  workshop: (
    <>
      <rect width="600" height="450" fill={ink.cyan} />
      <path d={rect(70, 60, 460, 330, 4, 9)} fill={ink.white} />
      <path d={rect(70, 60, 460, 52, 5, 6)} fill={ink.navy} />
      <path d={cut([[232, 160], [262, 184], [186, 250], [262, 316], [232, 342], [128, 250]], 6, 4)} fill={ink.blue} />
      <path d={cut([[368, 160], [338, 184], [414, 250], [338, 316], [368, 342], [472, 250]], 7, 4)} fill={ink.blue} />
      <path d={cut([[312, 146], [342, 152], [290, 356], [260, 350]], 8, 4)} fill={ink.orange} />
    </>
  ),
  contest: (
    <>
      <rect width="600" height="450" fill={ink.cyan} />
      <path d={disc(300, 170, 175, 175, 3, 18)} fill={ink.white} />
      <path d={rect(60, 290, 160, 190, 4, 7)} fill={ink.blue} />
      <path d={rect(220, 210, 160, 270, 5, 7)} fill={ink.navy} />
      <path d={rect(380, 330, 160, 150, 6, 7)} fill={ink.sky} />
      <path transform="translate(0 24)" d={cut([[300, 40], [322, 94], [380, 98], [336, 134], [350, 190], [300, 160], [250, 190], [264, 134], [220, 98], [278, 94]], 7, 3)} fill={ink.orange} />
    </>
  ),
  talk: (
    <>
      <rect width="600" height="450" fill={ink.blue} />
      <path d={disc(270, 190, 240, 240, 2, 18)} fill={ink.cyan} />
      <path d={disc(270, 190, 165, 165, 3, 16)} fill={ink.sky} />
      <path d={cut([[232, 250], [308, 250], [292, 470], [248, 470]], 4, 5)} fill={ink.navy} />
      <path d={rect(206, 226, 128, 40, 5, 4)} fill={ink.navy} />
      <path d={disc(270, 156, 76, 88, 6, 13)} fill={ink.white} />
      <path d={rect(196, 128, 148, 14, 7, 2)} fill={ink.orange} />
      <path d={rect(192, 166, 156, 14, 8, 2)} fill={ink.orange} />
    </>
  ),
  reading: (
    <>
      <rect width="600" height="450" fill={ink.navy} />
      <path d={cut([[120, 90], [420, 40], [480, 380], [180, 430]], 3, 7)} fill={ink.cyan} />
      <path d={cut([[150, 50], [440, 70], [420, 410], [130, 392]], 4, 7)} fill={ink.white} />
      <path d={rect(186, 100, 200, 34, 5, 4)} fill={ink.blue} />
      {[164, 196, 228].map((y, i) => <path key={y} d={rect(184, y, 212 - i * 26, 12, 6 + i, 2)} fill={ink.navy} />)}
      <path d={cut([[180, 370], [180, 268], [236, 312], [292, 262], [384, 340], [384, 376]], 9, 4)} fill={ink.orange} />
    </>
  ),
  hackathon: (
    <>
      <rect width="600" height="450" fill={ink.navy} />
      <path d={disc(440, 120, 78, 78, 2, 15)} fill={ink.orange} />
      <path d={disc(406, 104, 66, 66, 3, 14)} fill={ink.navy} />
      <path d={rect(130, 140, 320, 220, 4, 7)} fill={ink.cyan} />
      <path d={rect(152, 162, 276, 176, 5, 4)} fill={ink.white} />
      <path d={cut([[60, 360], [520, 360], [560, 412], [30, 412]], 6, 5)} fill={ink.blue} />
      <path d={rect(176, 190, 120, 20, 7, 3)} fill={ink.blue} />
      <path d={rect(206, 226, 160, 20, 8, 3)} fill={ink.navy} />
      <path d={rect(206, 262, 96, 20, 9, 3)} fill={ink.navy} />
      <path d={rect(176, 298, 60, 20, 10, 3)} fill={ink.blue} />
    </>
  ),
  graph: (
    <>
      <rect width="600" height="450" fill={ink.white} />
      <path d={cut([[0, 0], [210, 0], [170, 460], [0, 460]], 2, 6)} fill={ink.sky} />
      {links.map(([a, b]) => <path key={`${a}${b}`} d={`M${nodes[a]}L${nodes[b]}`} stroke={ink.navy} strokeWidth="9" />)}
      {nodes.map(([x, y], i) => <path key={i} d={disc(x, y, i === 5 ? 64 : 42, undefined, i + 3, 12)} fill={i === 5 ? ink.orange : i > 2 ? ink.cyan : ink.blue} />)}
    </>
  ),
};
