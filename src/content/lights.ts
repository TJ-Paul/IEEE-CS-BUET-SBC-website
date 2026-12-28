/** Window positions on public/photos/ece-dusk.webp (2880 x 1000), measured from the photograph. */
export const PHOTO = { w: 2880, h: 1000 };
/** The part of the photograph the curved glass front occupies. */
export const FRONT = { x: 1060, y: 170, w: 740, h: 600 };

// Pane edges along the second floor from the top, and the sill of every floor at its left, centre and right
const panes = [203, 261, 325, 387, 455, 523, 590, 655, 725, 790, 855, 925, 995, 1063, 1130, 1195, 1258, 1322, 1380];
const sills = [[366, 336, 370], [428, 392, 435], [522, 492, 523], [627, 600, 632], [735, 710, 739], [848, 825, 853], [962, 942, 972], [1083, 1068, 1094], [1202, 1195, 1217], [1296, 1290, 1304]];
export const COLS = 36, ROWS = 9;

const edge = (c: number, r: number) => {
  const x = c % 2 ? (panes[(c - 1) / 2] + panes[(c + 1) / 2]) / 2 : panes[c / 2];
  return x - 13 * (r / ROWS);
};
const sill = (i: number, x: number) => {
  const t = (x - 790) / 590, [l, m, r] = sills[i];
  return m + ((t < 0 ? l : r) - m) * t * t;
};

/** Four corners of every half pane, in photograph pixels relative to FRONT. */
export const windows = Array.from({ length: ROWS * COLS }, (_, i) => {
  const r = Math.floor(i / COLS), c = i % COLS;
  const a = edge(c, r) + 2, b = edge(c + 1, r) - 2, top = r ? 11 : 7, foot = r ? 15 : 10;
  return [[a, sill(r, a) + top], [b, sill(r, b) + top], [b, sill(r + 1, b) - foot], [a, sill(r + 1, a) - foot]]
    .map(([x, y]) => [960 + x * 0.6 - FRONT.x, y * 0.6 - 20 - FRONT.y]);
});

// Letters are seven half panes wide and five floors tall
const letters: Record<string, string[]> = {
  I: ["#######", "..###..", "..###..", "..###..", "#######"],
  E: ["#######", "##.....", "#####..", "##.....", "#######"],
  C: [".######", "##.....", "##.....", "##.....", ".######"],
  S: [".######", "##.....", ".#####.", ".....##", "######."],
  B: ["######.", "##...##", "######.", "##...##", "######."],
  U: ["##...##", "##...##", "##...##", "##...##", ".#####."],
  T: ["#######", "..###..", "..###..", "..###..", "..###.."],
};

/** Which half panes to light for a word of up to four letters. */
export function lit(word: string): boolean[] {
  const on = Array<boolean>(ROWS * COLS).fill(false);
  const start = Math.floor((COLS - (word.length * 9 - 2)) / 2);
  [...word].forEach((ch, n) => letters[ch].forEach((row, y) => [...row].forEach((p, x) => {
    if (p === "#") on[(y + 2) * COLS + start + n * 9 + x] = true;
  })));
  return on;
}

/** Stairwell windows in the two towers, as SVG points. */
const flights = [[147, 172], [175, 200], [203, 229], [234, 262], [266, 293], [298, 327], [333, 363], [370, 402], [407, 440], [446, 481], [488, 522], [530, 560]];
export const stairs = flights.flatMap(([a, b], i) => {
  const s = i * 0.45, y = (v: number) => v * 2 - 200 + 5;
  return [[372 - s, 415 - s], [1021 - s * 0.4, 1066 - s * 0.4]].map(([l, r]) => `${l * 2 + 4},${y(a)} ${r * 2 - 4},${y(a)} ${r * 2 - 4},${y(b) - 10} ${l * 2 + 4},${y(b) - 10}`);
});
