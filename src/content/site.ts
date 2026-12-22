/** Chapter-wide facts. Edit here and every page updates. */
export const site = {
  name: "IEEE Computer Society BUET Student Branch Chapter",
  shortName: "IEEE CS BUET",
  description:
    "The IEEE Computer Society student chapter at Bangladesh University of Engineering and Technology. Talks, workshops and contests for students who like computing.",
  email: "ieeecsbuetsbc@gmail.com",
  address: ["Bangladesh University of Engineering", "and Technology (BUET)", "Dhaka, Bangladesh"],
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/team", label: "Team" },
    { href: "/contact", label: "Contact" },
  ],
  social: [
    { href: "https://www.facebook.com/ieeebuetcs/", label: "Facebook" },
    // PLACEHOLDER: add LinkedIn, Instagram and YouTube when the links are ready.
  ],
  /**
   * Official IEEE Master Brand, black version, unmodified. Use is covered by IEEE's toolkit agreement:
   * https://brand-experience.ieee.org/guidelines/master-brand-and-logos/
   * Never recolour, redraw or show it smaller than 100 x 33 px.
   */
  ieeeLogo: { src: "/brand/ieee-black.png", width: 287, height: 84 },
  /** Links and wording that IEEE asks its sites to carry in the footer. */
  ieeeSites: [
    { href: "https://www.ieee.org/", label: "IEEE.org" },
    { href: "https://www.computer.org/", label: "Computer Society" },
    { href: "https://ieeexplore.ieee.org/", label: "IEEE Xplore" },
    { href: "https://spectrum.ieee.org/", label: "IEEE Spectrum" },
  ],
  ieeePolicies: [
    { href: "https://www.ieee.org/accessibility-statement.html", label: "Accessibility" },
    { href: "https://www.ieee.org/about/corporate/governance/p9-26.html", label: "Nondiscrimination Policy" },
    { href: "http://ieee-ethics-reporting.org/", label: "IEEE Ethics Reporting" },
    { href: "https://www.ieee.org/about/help/site-terms-conditions.html", label: "Terms & Disclosures" },
    { href: "https://www.ieee.org/security-privacy.html", label: "IEEE Privacy Policy" },
  ],
};

/** Awards of the parent IEEE BUET Student Branch. Source: eee.buet.ac.bd */
export const branchAwards = [
  { year: "2019", title: "Best Student Branch", by: "IEEE Bangladesh Section" },
  { year: "2019", title: "Regional Exemplary Student Branch", by: "IEEE" },
  { year: "2018", title: "Darrel Chong Student Activity Award, Bronze", by: "IEEE, for pre-university outreach" },
  { year: "2018", title: "Best Student Branch", by: "IEEE Bangladesh Section" },
  { year: "2008", title: "Vibrant Student Branch exhibition, winner", by: "Region 10 Student Congress, Chennai" },
  { year: "2006", title: "IEEE Enterprise Award", by: "ICT services for rural communities" },
  { year: "2003", title: "International Future Energy Challenge Award", by: "Low-cost three-phase motor drive" },
  { year: "2001", title: "Myron Zucker Student Design Contest, first place", by: "IEEE Industry Applications Society" },
];
