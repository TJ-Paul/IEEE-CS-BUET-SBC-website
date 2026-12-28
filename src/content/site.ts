/** Chapter-wide facts. Edit here and every page updates. */
export const site = {
  name: "IEEE Computer Society BUET Student Branch Chapter",
  shortName: "IEEE CS BUET",
  description:
    "The student chapter of the IEEE Computer Society at Bangladesh University of Engineering and Technology (BUET), Dhaka.",
  email: "ieeecsbuetsbc@gmail.com",
  facebook: "https://www.facebook.com/ieeebuetcs/",
  address: ["Bangladesh University of Engineering and Technology", "Dhaka, Bangladesh"],
  nav: [
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/team", label: "Committee" },
    { href: "/membership", label: "Membership" },
    { href: "/contact", label: "Contact" },
  ],
  /** Official IEEE Master Brand, unmodified. Never recolour it or show it smaller than 100 x 33 px. */
  ieeeLogo: { src: "/brand/ieee-black.png", width: 287, height: 84 },
  /** Links IEEE asks its sites to carry at the top, in this order. */
  ieeeSites: [
    { href: "https://www.ieee.org/", label: "IEEE.org" },
    { href: "https://ieeexplore.ieee.org/", label: "IEEE Xplore" },
    { href: "https://standards.ieee.org/", label: "IEEE Standards" },
    { href: "https://spectrum.ieee.org/", label: "IEEE Spectrum" },
    { href: "https://www.computer.org/", label: "IEEE Computer Society" },
  ],
  /** Links IEEE asks its sites to carry in the footer. */
  ieeePolicies: [
    { href: "https://www.ieee.org/accessibility-statement.html", label: "Accessibility" },
    { href: "https://www.ieee.org/about/corporate/governance/p9-26.html", label: "Nondiscrimination Policy" },
    { href: "http://ieee-ethics-reporting.org/", label: "IEEE Ethics Reporting" },
    { href: "https://www.ieee.org/about/help/site-terms-conditions.html", label: "Terms & Disclosures" },
    { href: "https://www.ieee.org/security-privacy.html", label: "IEEE Privacy Policy" },
  ],
};

export const programmes = [
  { title: "Technical talks", text: "Researchers and engineers on their own work, from AI in healthcare to quantum computing and the cost of software failure." },
  { title: "Workshops", text: "Hands-on sessions in Django, Java, Pygame, deep learning, security and speech recognition for Bengali." },
  { title: "Competitions", text: "Our own DevSprint, GameJam and CTF, and contests co-hosted with BUET CSE Fest." },
  { title: "Professional development", text: "The CareerBytes series, and sessions with bKash, Robi, Optimizely and Hammershot Games." },
];

export type Award = { year: string; title: string; by: string };

/** Won by the chapter and its members. Source: the chapter's Facebook page. A year is when it was won, or when we posted it. */
export const chapterAwards: Award[] = [
  { year: "2025", title: "Honda Y-E-S Award", by: "Sakif Naieb Raiyan, one of four recipients from Bangladesh" },
  { year: "2025", title: "Richard E. Merwin Student Scholarship", by: "Riad Ahmed Anonto" },
  { year: "2023", title: "Richard E. Merwin Student Scholarship", by: "Asif Azad (autumn) and Rasman Mubtasim Swargo (spring)" },
  { year: "2023", title: "Upsilon Pi Epsilon Honor Society Award", by: "Tanjeem Azwad Zaman" },
  { year: "2022", title: "Best CS Student Branch Chapter", by: "The chapter, from the IEEE Computer Society Bangladesh Chapter" },
  { year: "2022", title: "Upsilon Pi Epsilon Honor Society Award", by: "Sheikh Azizul Hakim and Md. Shahrar Fatemi" },
  { year: "2021", title: "IEEEXtreme 15.0, first in Bangladesh and 20th worldwide", by: "BUETNARUTORUNNERS: Ahmed Mahir Sultan Rumi, Ahmed Hossain Shafi and Md. Hasanul Islam" },
  { year: "2021", title: "IEEEXtreme 15.0, second in Bangladesh and 71st worldwide", by: "StormBreaker: Mashroor Bhuiyan and Asif Azad" },
  { year: "2021", title: "International Blockchain Olympiad, silver", by: "Aniruddha Ganguly, Aftarul Islam Monmoy and Tasin Ishmam" },
  { year: "2021", title: "Upsilon Pi Epsilon Honor Society Award", by: "Tasin Ishmam" },
  { year: "2020", title: "Richard E. Merwin Student Scholarship", by: "Kazi Sajeed Mehrab" },
];

/** Partners and sponsors named on the chapter's Facebook page. */
export const partners = [
  { group: "Industry", names: "Robi Axiata, bKash, Hammershot Games, Marico Bangladesh, NetCom Learning, Microsoft, Sheba Platform, bongoDev, Optimizely, OpenRefactory, CodeCrafters International, Computer Mania BD, Airwrk, Era InfoTech and Banglalink AppLink" },
  { group: "At BUET", names: "Department of CSE, BUET ACM Chapter, Entrepreneurship Development Club, Cyber Security Club, BSADD, IEEE BUET Student Branch and BUET CSE Fest" },
  { group: "Elsewhere", names: "IEEE Computer Society Bangladesh Chapter, Bengali.AI, CUET Department of ETE and Outbox" },
];

/** Awards of the parent IEEE BUET Student Branch and its members. Source: eee.buet.ac.bd */
export const branchAwards: Award[] = [
  { year: "2019", title: "Best Student Branch Award", by: "IEEE Bangladesh Section" },
  { year: "2019", title: "Regional Exemplary Student Branch Award", by: "IEEE" },
  { year: "2018", title: "Darrel Chong Student Activity Award, Bronze", by: "IEEE, for a pre-university outreach programme" },
  { year: "2018", title: "Best Student Branch Award", by: "IEEE Bangladesh Section" },
  { year: "2008", title: "Vibrant Student Branch exhibition, winner", by: "IEEE Region 10 Student Congress, Chennai" },
  { year: "2006", title: "IEEE Enterprise Award", by: "For ICT services to rural communities" },
  { year: "2003", title: "International Future Energy Challenge Award", by: "For a low-cost three-phase motor drive" },
  { year: "2001", title: "Myron Zucker Student Design Contest, first place", by: "IEEE Industry Applications Society" },
];
