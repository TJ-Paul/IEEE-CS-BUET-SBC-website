"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cut, disc, ink, rect } from "./paper";

/** One thing on the desk. It pops up on load and hops when you point at it. */
function Item({ n, children }: { n: number; children: ReactNode }) {
  return <g className="pop" style={{ "--n": n } as CSSProperties}><g>{children}</g></g>;
}

/** The home page picture: a cut-paper lab desk and a robot that watches the pointer. */
export function LabScene() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const look = (e: PointerEvent) => {
      svg.current?.querySelectorAll<SVGGElement>("[data-eye]").forEach((eye) => {
        const box = eye.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height / 2);
        const far = Math.hypot(dx, dy) || 1;
        const reach = Math.min(11, far / 12);
        eye.querySelector<SVGElement>("[data-pupil]")!.style.transform = `translate(${(dx / far) * reach}px, ${(dy / far) * reach}px)`;
      });
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, []);

  return (
    <div className="lab">
      <svg ref={svg} viewBox="0 0 1440 420" aria-hidden="true" focusable="false">
        <Item n={0}>
          <path d={rect(28, 340, 220, 48, 2, 4)} fill={ink.cyan} />
          <path d={rect(48, 300, 190, 42, 3, 4)} fill={ink.white} />
          <path d={rect(36, 262, 196, 40, 4, 4)} fill={ink.navy} />
          <path d={rect(58, 314, 60, 12, 5, 2)} fill={ink.blue} />
          <path d={rect(168, 274, 44, 14, 6, 2)} fill={ink.orange} />
          <path d={cut([[92, 262], [178, 262], [168, 242], [102, 242]], 7, 2)} fill={ink.white} />
          <path d={rect(126, 218, 18, 28, 8, 2)} fill={ink.orange} />
          <path d={cut([[92, 166], [178, 166], [168, 214], [135, 230], [102, 214]], 9, 3)} fill={ink.orange} />
          <path d="M94 178 74 180 78 202 104 208M176 178 196 180 192 202 166 208" fill="none" stroke={ink.orange} strokeWidth="9" />
        </Item>

        <Item n={1}>
          <path d={cut([[392, 330], [468, 330], [492, 390], [368, 390]], 2, 4)} fill={ink.sky} />
          <path d={rect(276, 166, 308, 184, 3, 6)} fill={ink.navy} />
          <path d={rect(292, 182, 276, 150, 4, 4)} fill={ink.white} />
          <path d={rect(312, 204, 84, 14, 5, 2)} fill={ink.orange} />
          <path d={rect(406, 204, 52, 14, 6, 2)} fill={ink.blue} />
          <path d={rect(336, 232, 120, 14, 7, 2)} fill={ink.navy} />
          <path d={rect(360, 260, 74, 14, 8, 2)} fill={ink.cyan} />
          <path d={rect(444, 260, 62, 14, 9, 2)} fill={ink.navy} />
          <path d={rect(336, 288, 58, 14, 10, 2)} fill={ink.blue} />
          <path d={rect(404, 286, 12, 20, 11, 1)} fill={ink.orange} />
        </Item>

        <Item n={2}>
          <path d="M660 290 652 268 668 250 660 230M694 290 686 268 702 250 694 230" fill="none" stroke={ink.sky} strokeWidth="8" strokeLinejoin="bevel" />
          <path d="M718 322 750 320 748 352 712 358" fill="none" stroke={ink.orange} strokeWidth="12" />
          <path d={cut([[628, 304], [726, 304], [714, 390], [642, 390]], 3, 3)} fill={ink.orange} />
        </Item>

        <Item n={3}>
          {[250, 282, 314, 346].map((y, i) => (
            <path key={y} d={rect(774, y, 188, 13, i + 3, 2)} fill={ink.sky} />
          ))}
          <path d={rect(796, 216, 144, 174, 4, 5)} fill={ink.navy} />
          <path d={rect(816, 238, 104, 104, 5, 4)} fill={ink.white} />
          <text x="868" y="318" textAnchor="middle" className="lab__chip">CS</text>
        </Item>

        <Item n={4}>
          <path d={cut([[1026, 320], [1006, 250], [1024, 180], [1046, 250]], 2, 3)} fill={ink.cyan} />
          <path d={cut([[1020, 322], [976, 290], [962, 232], [1012, 268]], 3, 3)} fill={ink.sky} />
          <path d={cut([[1030, 322], [1074, 290], [1086, 236], [1038, 268]], 4, 3)} fill={ink.sky} />
          <path d={cut([[978, 316], [1072, 316], [1056, 392], [994, 392]], 5, 3)} fill={ink.white} />
        </Item>

        <Item n={5}>
          <path d={cut([[1352, 330], [1386, 312], [1418, 186], [1388, 178]], 6, 3)} fill={ink.sky} />
          <path d={disc(1404, 168, 26, 28, 7, 9)} fill={ink.orange} />
          <path d={rect(1238, 34, 14, 46, 2, 2)} fill={ink.sky} />
          <path d={disc(1245, 26, 20, 20, 3, 10)} fill={ink.orange} />
          <path d={rect(1112, 128, 266, 56, 8, 4)} fill={ink.cyan} />
          <path d={rect(1130, 72, 230, 176, 4, 6)} fill={ink.white} />
          <path d={rect(1150, 104, 190, 84, 5, 4)} fill={ink.navy} />
          <path d={cut([[1206, 206], [1284, 206], [1268, 226], [1222, 226]], 6, 2)} fill={ink.orange} />
          {[1200, 1290].map((x, i) => (
            <g key={x} data-eye="">
              <path d={disc(x, 146, 30, 30, i + 4, 12)} fill={ink.white} />
              <g data-pupil="" className="lab__pupil"><path d={disc(x, 146, 15, 15, i + 7, 9)} fill={ink.blue} /></g>
            </g>
          ))}
          <path d={rect(1212, 244, 66, 30, 9, 3)} fill={ink.sky} />
          <path d={cut([[1126, 270], [1364, 270], [1382, 430], [1108, 430]], 10, 5)} fill={ink.cyan} />
          <path d={rect(1186, 298, 118, 66, 11, 4)} fill={ink.white} />
          <path d="M1200 332H1224L1236 312 1252 350 1264 332H1290" fill="none" stroke={ink.orange} strokeWidth="8" strokeLinejoin="bevel" />
        </Item>

        <path d={cut([[-20, 384], [480, 380], [960, 387], [1460, 381], [1460, 440], [-20, 440]], 12, 3)} fill={ink.navy} />
      </svg>
    </div>
  );
}
