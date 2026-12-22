export type PosterKind = "talk" | "workshop" | "contest" | "graph" | "hackathon" | "reading";

export type ChapterEvent = {
  slug: string;
  title: string;
  type: "Talk" | "Workshop" | "Contest" | "Community";
  poster: PosterKind;
  /** ISO date such as "2027-02-14", or null while undecided. */
  date: string | null;
  venue: string | null;
  summary: string;
  details: string[];
  /** Registration link, once open. */
  registerUrl?: string;
};

// PLACEHOLDER: these are example events, not announcements. Replace all of them.
export const events: ChapterEvent[] = [
  {
    slug: "git-from-zero",
    title: "Git from zero",
    type: "Workshop",
    poster: "workshop",
    date: null,
    venue: null,
    summary: "Commit, branch, break something, then get it back. Bring a laptop.",
    details: [
      "A hands-on session for first and second year students. You will set up Git, make a repository, work on a branch with a partner and fix a merge conflict on purpose.",
      "No experience needed. You need a laptop and a GitHub account.",
    ],
  },
  {
    slug: "contest-night",
    title: "Contest night",
    type: "Contest",
    poster: "contest",
    date: null,
    venue: null,
    summary: "Three hours, a stack of problems, and pizza for whoever is still standing.",
    details: [
      "Teams of three solve algorithm problems against the clock. The set runs from warm-up to very hard, so new teams will have something to solve.",
      "Problem setters walk through the solutions afterwards.",
    ],
  },
  {
    slug: "engineers-after-buet",
    title: "Engineers after BUET",
    type: "Talk",
    poster: "talk",
    date: null,
    venue: null,
    summary: "Alumni on what the first job was really like. Questions welcome.",
    details: [
      "A panel of graduates working in software, research and hardware talk about how they chose, what surprised them and what they would study again.",
      "Half of the time is kept for questions from the floor.",
    ],
  },
  {
    slug: "paper-club",
    title: "Paper club",
    type: "Community",
    poster: "reading",
    date: null,
    venue: null,
    summary: "One computing paper, read together, slowly enough to follow.",
    details: [
      "Pick up the paper a week before. One person leads, everyone brings a question, and we work through the parts that did not make sense.",
    ],
  },
  {
    slug: "build-weekend",
    title: "Build weekend",
    type: "Contest",
    poster: "hackathon",
    date: null,
    venue: null,
    summary: "Go from idea to working demo in two days with a team you may have just met.",
    details: [
      "Come with a team or find one on the first morning. Mentors are around all weekend, and every team shows a working demo at the end.",
    ],
  },
  {
    slug: "networks-by-hand",
    title: "Networks by hand",
    type: "Workshop",
    poster: "graph",
    date: null,
    venue: null,
    summary: "Build a small neural network on paper first, then in Python.",
    details: [
      "We work out one training step by hand so the maths is not a mystery, then write the same thing in Python and check that the numbers agree.",
    ],
  },
];

export function formatDate(date: string | null) {
  if (!date) return "Date to be announced";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
}
