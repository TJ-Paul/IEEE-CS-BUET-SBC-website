import Image from "next/image";
import { asset } from "@/content/asset";
import type { Member } from "@/content/team";
import { cut, disc, ink, rect } from "./paper";

const looks = [
  { bg: ink.sky, back: ink.cyan, skin: ink.white, hair: ink.navy, top: ink.blue, hairKind: "short", glasses: true },
  { bg: ink.blue, back: ink.sky, skin: ink.peach, hair: ink.navy, top: ink.cyan, hairKind: "long", glasses: false },
  { bg: ink.white, back: ink.mist, skin: ink.peach, hair: ink.navy, top: ink.blue, hairKind: "quiff", glasses: false },
  { bg: ink.cyan, back: ink.blue, skin: ink.peach, hair: ink.white, top: ink.navy, hairKind: "scarf", glasses: false },
  { bg: ink.orange, back: ink.peach, skin: ink.white, hair: ink.blue, top: ink.navy, hairKind: "curly", glasses: true },
  { bg: ink.blue, back: ink.cyan, skin: ink.white, hair: ink.orange, top: ink.sky, hairKind: "bun", glasses: true },
] as const;

export type Hair = (typeof looks)[number]["hairKind"];
type Look = { skin: string; hair: string; top: string; glasses: boolean };

/** One cut-paper person, head and shoulders, in a 400 x 420 box. */
export function Figure({ look: l, hair: k, seed: s }: { look: Look; hair: Hair; seed: number }) {
  return (
    <>
      {k === "long" && <path d={cut([[118, 120], [160, 66], [238, 62], [286, 118], [300, 320], [106, 322]], s + 1, 6)} fill={l.hair} />}
      {k === "bun" && <path d={disc(206, 58, 40, 36, s + 1, 10)} fill={l.hair} />}
      {k === "curly" && <path d={disc(200, 148, 104, 98, s + 1, 11)} fill={l.hair} />}
      {k === "scarf" && <path d={cut([[112, 150], [142, 74], [204, 52], [264, 78], [290, 152], [312, 330], [90, 334]], s + 1, 6)} fill={l.hair} />}
      <path d={cut([[52, 420], [70, 318], [158, 276], [246, 276], [332, 318], [352, 420]], s + 2, 7)} fill={l.top} />
      {k !== "scarf" && <path d={cut([[172, 222], [232, 222], [240, 286], [204, 322], [164, 286]], s + 3, 4)} fill={l.skin} />}
      <path d={disc(202, 172, k === "scarf" ? 58 : 68, 84, s + 4, 12)} fill={l.skin} />
      {k === "scarf" && <path d={cut([[128, 262], [204, 244], [278, 262], [312, 336], [200, 372], [92, 338]], s + 5, 6)} fill={l.hair} />}
      {k === "short" && <path d={cut([[128, 168], [130, 100], [176, 70], [244, 74], [278, 112], [274, 168], [256, 128], [150, 124]], s + 5, 4)} fill={l.hair} />}
      {k === "quiff" && <path d={cut([[132, 160], [126, 92], [168, 48], [284, 58], [262, 100], [276, 156], [250, 122], [154, 124]], s + 5, 4)} fill={l.hair} />}
      {(k === "long" || k === "bun") && <path d={cut([[128, 176], [134, 104], [200, 72], [262, 100], [276, 172], [214, 114]], s + 5, 4)} fill={l.hair} />}
      {k === "curly" && <path d={disc(200, 104, 78, 40, s + 5, 9)} fill={l.hair} />}
      {l.glasses && (
        <g fill="none" stroke={ink.navy} strokeWidth="8">
          <path d={rect(146, 160, 46, 34, s + 6, 3)} />
          <path d={rect(212, 160, 46, 34, s + 7, 3)} />
          <path d="M192 174L212 173" />
        </g>
      )}
      <path d={cut([[150, 286], [204, 326], [180, 372]], s + 8, 3)} fill={k === "scarf" ? l.top : ink.white} opacity={k === "scarf" ? 0 : 1} />
      <path d={cut([[256, 286], [206, 326], [230, 372]], s + 9, 3)} fill={ink.white} opacity={k === "scarf" ? 0 : 1} />
    </>
  );
}

/** Stand-in portrait. Swaps itself for a real photo as soon as `member.photo` is set. */
export function Portrait({ member, index, sizes }: { member: Member; index: number; sizes: string }) {
  if (member.photo) {
    return <Image className="portrait" src={asset(member.photo)} alt={member.name.join(" ")} width={800} height={800} sizes={sizes} />;
  }
  // Each time round the list, hairstyles meet a different set of colours.
  const round = Math.floor(index / looks.length);
  const l = looks[(index + round * 2) % looks.length];
  const k = looks[index % looks.length].hairKind;
  const s = index * 11 + 3;
  const flip = round % 2 === 1;
  return (
    <svg className="portrait" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <rect width="400" height="400" fill={l.bg} />
      <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
        {index % 3 === 0 && <path d={disc(270, 150, 150, 150, s)} fill={l.back} />}
        {index % 3 === 1 && <path d={cut([[-20, 60], [420, -20], [420, 210], [-20, 300]], s, 8)} fill={l.back} />}
        {index % 3 === 2 && <path d={cut([[40, 420], [210, 20], [390, 420]], s, 8)} fill={l.back} />}
        <Figure look={l} hair={k} seed={s} />
      </g>
    </svg>
  );
}
