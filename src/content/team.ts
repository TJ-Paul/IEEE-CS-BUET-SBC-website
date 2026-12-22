export type Member = {
  name: [first: string, last: string];
  role: string;
  /** Put a photo in /public/team and set e.g. "/team/chair.jpg". Without one, a paper portrait is drawn. */
  photo?: string;
};

// PLACEHOLDER: every name below. Roles are typical for a chapter; adjust to yours.
export const leaders: Member[] = [
  { name: ["Advisor", "Name"], role: "Faculty advisor" },
  { name: ["Chair", "Name"], role: "Chair" },
  { name: ["Vice Chair", "Name"], role: "Vice chair" },
  { name: ["Secretary", "Name"], role: "Secretary" },
  { name: ["Treasurer", "Name"], role: "Treasurer" },
  { name: ["Webmaster", "Name"], role: "Webmaster" },
];

export type Group = { group: string; members: Member[] };

export const groups: Group[] = [
  {
    group: "Technical",
    members: [
      { name: ["Member", "One"], role: "Technical coordinator" },
      { name: ["Member", "Two"], role: "Workshop lead" },
      { name: ["Member", "Three"], role: "Contest lead" },
    ],
  },
  {
    group: "Events",
    members: [
      { name: ["Member", "Four"], role: "Event coordinator" },
      { name: ["Member", "Five"], role: "Logistics" },
    ],
  },
  {
    group: "Publicity",
    members: [
      { name: ["Member", "Six"], role: "Publicity coordinator" },
      { name: ["Member", "Seven"], role: "Graphic designer" },
      { name: ["Member", "Eight"], role: "Photographer" },
    ],
  },
  {
    group: "Membership",
    members: [
      { name: ["Member", "Nine"], role: "Membership coordinator" },
      { name: ["Member", "Ten"], role: "Outreach" },
    ],
  },
];
