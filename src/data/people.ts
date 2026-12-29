/** Path to a portrait. One added in the demo dashboard is a data address already. */
export const portrait = (photo: string) => (photo.startsWith("data:") ? photo : `/team/${photo}.webp`);

export type Person = {
  id: string;
  name: string;
  team: string;
  role?: string;
  /** File name in public/team, without .webp */
  photo?: string;
  linkedin?: string;
  github?: string;
};
export type People = {
  term: string;
  /** In the order shown. Officers and groups are plain rows; committees put the team's name beside its people. */
  teams: { name: string; kind: "officers" | "committee" | "group" }[];
  people: Person[];
  pastLeaders: { term: string; chair: string; secretary: string; treasurer: string }[];
};

export type Voice = {
  id: string;
  name: string;
  /** Who they are, such as "Chairperson, 2026–27". */
  detail: string;
  text: string;
  textBn?: string;
  /** True for their own words, which are set as a quotation. Otherwise it is a short account of what they did. */
  quote?: boolean;
  /** File name in public/team, without .webp */
  photo?: string;
};
export type Chapter = {
  applications: { open: boolean; who: string; closes?: string; /** Shown open only to demonstrate the form. */ sample?: boolean };
  voices: Voice[];
};
