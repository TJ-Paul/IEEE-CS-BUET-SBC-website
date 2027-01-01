import type { Kind, Lang } from "@/data/events";
import type { FormKind } from "@/data/forms";

/** Pages that also exist in Bangla. Links on Bangla pages to any other page lead to the English one. */
const BANGLA = ["/", "/about", "/events", "/team", "/membership", "/membership/apply", "/partners", "/contact"];
export const inBangla = (path: string) => BANGLA.includes(path);
/** Where a link on a page in this language should lead. */
export function to(lang: Lang, address: string) {
  const [path, hash] = address.split("#");
  return lang === "bn" && inBangla(path) ? `/bn${path === "/" ? "" : path}${hash ? `#${hash}` : ""}` : address;
}

const en = {
  skip: "Skip to content", menu: "Menu", close: "Close", home: "home", mainNav: "Main", ieeeSites: "IEEE sites",
  nav: [
    { href: "/about", label: "About" }, { href: "/events", label: "Events" }, { href: "/team", label: "Committee" },
    { href: "/membership", label: "Membership" }, { href: "/partners", label: "Partners" }, { href: "/contact", label: "Contact" },
  ],
  emailUs: "Email us", facebook: "Facebook", findOnFacebook: "Find us on Facebook", follow: "Follow on Facebook", becomeMember: "Become a member",
  society: "IEEE Computer Society", branch: "BUET Student Branch Chapter",
  address: ["Bangladesh University of Engineering and Technology", "Dhaka, Bangladesh"],
  parts: "Parts of this page",
  kinds: { Talk: "Talks", Workshop: "Workshops", Competition: "Competitions", Careers: "Careers", Community: "Community" } as Record<Kind, string>,
  kind: { Talk: "Talk", Workshop: "Workshop", Competition: "Competition", Careers: "Careers", Community: "Community" } as Record<Kind, string>,

  hero: "IEEE Computer Society at BUET",
  heroLead: "The student chapter for computing at Bangladesh University of Engineering and Technology.",
  aboutChapter: "About the chapter",
  buildingAlt: "The ECE Building at BUET at dusk, its windows lighting up to spell IEEE, CS and BUET",
  playLights: "Play lights", pauseLights: "Pause lights", playNews: "Play the news line", pauseNews: "Pause the news line", playPhotos: "Play the photographs", pausePhotos: "Pause the photographs",
  comingUp: "Coming up", latestEvents: "Latest events",
  purpose: "Learn computing beyond the syllabus, meet the people who practise it, and lead work of your own.",
  held: "Events we have held", together: "Life in the chapter", viewAllEvents: "View all events",
  bestTitle: "Best CS Student Branch Chapter, 2022",
  bestText: "Awarded by the IEEE Computer Society Bangladesh Chapter.",
  certificateAlt: "Certificate of achievement: Best CS Student Branch Chapter, 2022",
  viewAllAwards: "View all awards", showAllAwards: (n: string) => `Show all ${n} awards`,
  join: "Join the chapter",
  joinText: ["We last recruited in August 2026. Follow ", "our Facebook page", " for the next call."],
  joinOpen: "Applications for the committee are open now.", applyNow: "Apply now",
  seeHow: "See how to join", contactUs: "Contact us",
  campusAlt: "Dhaka from the air, with the BUET campus in the foreground",

  about: "About", aboutDescription: "The IEEE Computer Society chapter at BUET, its activities and its parent student branch.",
  aboutLead: "We represent the IEEE Computer Society at BUET.",
  aboutAlt: "Faculty members and the chapter team at the chapter’s Club Fair stall, August 2026",
  aboutParts: ["Purpose", "Activities", "History", "Awards", "Partners"],
  ourPurpose: "Our purpose",
  purposeText: "We help students learn beyond the curriculum, meet engineers and researchers, and gain experience in leading.",
  whatWeOrganise: "What we organise",
  programmes: [
    { title: "Technical talks", text: "Researchers and engineers on their own work, from AI in healthcare to quantum computing." },
    { title: "Workshops", text: "Hands-on sessions in Django, Java, deep learning, security and more." },
    { title: "Competitions", text: "DevSprint, GameJam and CTF, and contests with BUET CSE Fest." },
    { title: "Professional development", text: "CareerBytes, and sessions with bKash, Robi and Optimizely." },
  ],
  sceneAlts: ["A speaker addresses a full seminar room", "Students write code at a workshop", "The winning team at GameJam 2023 with their cheque", "A company speaker with a full room of students"],
  lineage: [
    ["IEEE", "Advancing technology for humanity"], ["IEEE Computer Society", "Our field"], ["IEEE Bangladesh Section", "Our country"],
    ["IEEE BUET Student Branch", "Our parent branch, founded 19 November 1994"], ["Our chapter", "Started 15 July 2019"],
  ],
  whereWeMeet: "We usually meet in the IAC Seminar Room, on the ground floor of the ECE Building at BUET, Dhaka.",
  historyTitle: "How computing came to BUET", goToYear: "Go to a year",
  awards: "Awards", awardsLead: "Won by the chapter and its members.",
  parentBranch: "Our parent branch", parentLead: "Awards of the IEEE BUET Student Branch.",
  workedWith: "Who we have worked with", forCompanies: "For companies and sponsors",
  partners: [
    { group: "Industry", few: "Robi Axiata, bKash, Microsoft, Marico Bangladesh, Optimizely, Hammershot Games and others.", names: "Robi Axiata, bKash, Hammershot Games, Marico Bangladesh, NetCom Learning, Microsoft, Sheba Platform, bongoDev, Optimizely, OpenRefactory, CodeCrafters International, Computer Mania BD, Airwrk, Era InfoTech and Banglalink AppLink." },
    { group: "At BUET", few: "Department of CSE, BUET ACM Chapter, Cyber Security Club and others.", names: "Department of CSE, BUET ACM Chapter, Entrepreneurship Development Club, Cyber Security Club, BSADD, IEEE BUET Student Branch and BUET CSE Fest." },
    { group: "Elsewhere", few: "IEEE Computer Society Bangladesh Chapter and Bengali.AI.", names: "IEEE Computer Society Bangladesh Chapter, Bengali.AI, CUET Department of ETE and Outbox." },
  ],
  sources: "Sources", meetCommittee: "Meet the committee", meetText: "The students who run the chapter.",
  team: {
    title: (term: string) => `Committee ${term}`, parts: ["Officers", "Committees", "Members", "Past leaders"], alt: "Members and guests after the seminar in October 2026",
    term: "Term", chair: "Chairperson", secretary: "General Secretary", treasurer: "Treasurer", advisor: "Advisor, 2019–20 to 2024: Dr. M. Sohel Rahman, Professor of CSE at BUET.",
  },

  events: "Events", eventsDescription: "Every talk, workshop and competition of the IEEE Computer Society chapter at BUET since 2019.",
  eventsLead: (n: string) => `${n} talks, workshops, contests and career sessions since 2019.`, newDates: " New dates come on our Facebook page.",
  seeNext: "See what is next", upcoming: "Upcoming", viewUpcoming: "All upcoming events", registerOpen: "Registration is open", sample: " This is a sample for the demo.", sampleApply: "Open only so you can try the form. The chapter is not recruiting now.", signIn: "Committee sign-in", dashboard: "Dashboard",
  glance: { title: "Every year at a glance", visit: "See the event", one: "1 event", many: (n: string) => `${n} events` },
  pastEvents: "Past events", all: "All", show: "Show", search: "Search events", searchHint: "Title, speaker, company or year", clear: "Clear search", withMedia: "Slides or video",
  byYear: "Past events by year", moreOf: (n: string, year: string) => `Show ${n} more from ${year}`, found: (n: string) => `${n} events shown`, foundOne: "1 event shown", none: (q: string) => `No event matches “${q}”.`, noneKind: "No events here yet.",
  joinEvents: "Members plan and run these events.",

  membership: "Membership", membershipDescription: "How BUET students join the chapter, and how to become a member of the IEEE Computer Society.",
  membershipLead: "Learn beyond the syllabus, run your own events and meet people in computing.",
  membershipAlt: "Members talk to visitors at the chapter’s Club Fair stall",
  whyJoin: "Why join",
  reasons: [
    { title: "Learn from people in the field", text: "Recent speakers came from Cornell Tech, Carnegie Mellon, bKash and Robi.", alt: "A speaker and a host at the podium" },
    { title: "Run events of your own", text: "Organise contests such as DevSprint and GameJam, or teach a workshop.", alt: "Two participants with their laptop at DevSprint" },
    { title: "Be recognised", text: "Members have won the Richard E. Merwin Scholarship and the Upsilon Pi Epsilon Award.", alt: "The chapter receives its award certificate" },
  ],
  voices: "Where it has taken members",
  howRecruitment: "How recruitment works",
  howClosed: ["The steps in 2026, when places were open to ", ". Follow ", "our Facebook page", " for the next call."],
  howOpen: (who: string) => `Applications are open to ${who}.`, closes: (d: string) => ` They close on ${d}.`,
  steps: [
    { title: "Register at our stall", text: "Find us at the BUET Annual Club Fair." },
    { title: "Fill in the form", text: "We email it to everyone who registers." },
    { title: "Come to an interview", text: "Shortlisted applicants meet the committee." },
  ],
  openSteps: [
    { title: "Fill in the form", text: "Choose the committees you like." },
    { title: "Hear from us by email", text: "The committee reads every application." },
    { title: "Come to an interview", text: "Shortlisted applicants meet the committee." },
  ],
  joinSociety: "Joining the IEEE Computer Society",
  joinSocietyText: "This is separate from joining the chapter. Apply on the IEEE website, which lists current fees and benefits.",
  goToIeee: "Go to IEEE membership", askUs: "Ask us a question", seeWhatWeDo: "See what we do", seeWhatText: "Every talk, workshop and contest since 2019.",
  apply: "Apply to join", applyLead: "Work with one of the chapter’s seven committees.", applyDescription: "Apply to join the committee of the IEEE Computer Society chapter at BUET.",
  applyClosed: "Applications are closed", applyClosedText: ["The next call will be on ", "our Facebook page", " and on this page."],
  whoCanApply: "Who can apply", closesLabel: "Closes", whatNext: "What happens next", whatNextText: "Shortlisted applicants are invited to an interview by email.",
  privacy: "Your details", privacyText: "In this demo your answers stay in your browser.",

  contact: "Contact", contactDescription: "Contact the IEEE Computer Society chapter at BUET.", contactLead: "Ask about membership, offer a talk or sponsor an event.",
  contactAlt: "A seminar hall in the ECE Building during an event, seen from the back row",
  sendMessage: "Send a message",
  facts: { email: "Email", facebook: "Facebook", events: "Events", place: "Usually in the IAC Seminar Room, ground floor, ECE Building", address: "Address" },

  form: {
    send: { message: "Send message", application: "Send application", registration: "Register" } as Record<FormKind, string>,
    done: { message: "Message received", application: "Application received", registration: "You are registered" } as Record<FormKind, string>,
    demo: "Demo: what you type stays in this browser.",
    doneText: "In this demo it stays in your browser. See it arrive in the dashboard, or send it to the chapter by email.",
    dashboard: "See it in the dashboard", byMail: "Send by email", another: "Fill in another", already: "This address is already registered for the event.",
  },
  updates: {
    title: "Get event news by email", text: "One email for each new event.", button: "Get news by email", short: "Event news",
    label: "Your email address", join: "Sign up", wrong: "Enter an email address in the form name@example.com.",
    joined: "You are on the list", known: "You are already on the list", joinedText: (a: string) => `News will go to ${a}.`,
    demo: "Demo: your address stays in this browser.", leave: "Take me off the list", left: "You are off the list", leftText: "You will get no more news from us.", undo: "Put me back",
    leaveTitle: "Leave the mailing list", leaveLead: "Enter your address to stop event news.", notThere: "This address is not on the list.",
  },
  notFound: "Page not found", notFoundText: "The address may be incorrect, or the page may have moved.", goHome: "Go to the home page",
};

const bn: typeof en = {
  skip: "মূল অংশে যান", menu: "মেনু", close: "বন্ধ করুন", home: "প্রথম পাতা", mainNav: "প্রধান মেনু", ieeeSites: "IEEE এর ওয়েবসাইট",
  nav: [
    { href: "/about", label: "পরিচিতি" }, { href: "/events", label: "অনুষ্ঠান" }, { href: "/team", label: "কমিটি" },
    { href: "/membership", label: "সদস্যপদ" }, { href: "/partners", label: "অংশীদার" }, { href: "/contact", label: "যোগাযোগ" },
  ],
  emailUs: "ইমেইল করুন", facebook: "ফেসবুক", findOnFacebook: "ফেসবুকে আমাদের পাতা", follow: "ফেসবুকে অনুসরণ করুন", becomeMember: "সদস্য হোন",
  society: "IEEE কম্পিউটার সোসাইটি", branch: "বুয়েট স্টুডেন্ট ব্রাঞ্চ চ্যাপ্টার",
  address: ["বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়", "ঢাকা, বাংলাদেশ"],
  parts: "এই পাতার অংশগুলো",
  kinds: { Talk: "বক্তৃতা", Workshop: "কর্মশালা", Competition: "প্রতিযোগিতা", Careers: "ক্যারিয়ার", Community: "সামাজিক" },
  kind: { Talk: "বক্তৃতা", Workshop: "কর্মশালা", Competition: "প্রতিযোগিতা", Careers: "ক্যারিয়ার", Community: "সামাজিক" },

  hero: "বুয়েটে IEEE কম্পিউটার সোসাইটি",
  heroLead: "বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয়ে কম্পিউটিং নিয়ে শিক্ষার্থীদের সংগঠন।",
  aboutChapter: "চ্যাপ্টার সম্পর্কে",
  buildingAlt: "সন্ধ্যায় বুয়েটের ইসিই ভবন, জানালার আলোয় ফুটে উঠছে IEEE, CS ও BUET",
  playLights: "আলো চালু করুন", pauseLights: "আলো থামান", playNews: "খবর চালু করুন", pauseNews: "খবর থামান", playPhotos: "ছবি চালু করুন", pausePhotos: "ছবি থামান",
  comingUp: "সামনে আসছে", latestEvents: "সাম্প্রতিক অনুষ্ঠান",
  purpose: "সিলেবাসের বাইরে কম্পিউটিং শিখুন, এই পেশার মানুষদের সঙ্গে পরিচিত হোন, আর নিজের কাজের নেতৃত্ব দিন।",
  held: "আমাদের আয়োজিত অনুষ্ঠান", together: "চ্যাপ্টারের দিনগুলো", viewAllEvents: "সব অনুষ্ঠান দেখুন",
  bestTitle: "সেরা CS স্টুডেন্ট ব্রাঞ্চ চ্যাপ্টার, ২০২২",
  bestText: "এই পুরস্কার দিয়েছে IEEE কম্পিউটার সোসাইটি বাংলাদেশ চ্যাপ্টার।",
  certificateAlt: "সনদপত্র: সেরা CS স্টুডেন্ট ব্রাঞ্চ চ্যাপ্টার, ২০২২",
  viewAllAwards: "সব পুরস্কার দেখুন", showAllAwards: (n) => `সব ${n}টি পুরস্কার দেখুন`,
  join: "চ্যাপ্টারে যোগ দিন",
  joinText: ["সর্বশেষ ২০২৬ সালের আগস্টে আমরা সদস্য নিয়েছি। পরের আহ্বান জানতে ", "আমাদের ফেসবুক পাতা", " অনুসরণ করুন।"],
  joinOpen: "কমিটিতে যোগ দেওয়ার আবেদন এখন চলছে।", applyNow: "আবেদন করুন",
  seeHow: "যোগ দেওয়ার নিয়ম দেখুন", contactUs: "যোগাযোগ করুন",
  campusAlt: "আকাশ থেকে ঢাকা, সামনে বুয়েট ক্যাম্পাস",

  about: "পরিচিতি", aboutDescription: "বুয়েটে IEEE কম্পিউটার সোসাইটির চ্যাপ্টার, এর কাজ ও মূল স্টুডেন্ট ব্রাঞ্চ।",
  aboutLead: "আমরা বুয়েটে IEEE কম্পিউটার সোসাইটির প্রতিনিধিত্ব করি।",
  aboutAlt: "ক্লাব ফেয়ারে চ্যাপ্টারের স্টলে শিক্ষক ও চ্যাপ্টারের সদস্যরা, আগস্ট ২০২৬",
  aboutParts: ["উদ্দেশ্য", "কার্যক্রম", "ইতিহাস", "পুরস্কার", "অংশীদার"],
  ourPurpose: "আমাদের উদ্দেশ্য",
  purposeText: "আমরা শিক্ষার্থীদের পাঠ্যক্রমের বাইরে শিখতে, প্রকৌশলী ও গবেষকদের সঙ্গে পরিচিত হতে এবং নেতৃত্বের অভিজ্ঞতা পেতে সাহায্য করি।",
  whatWeOrganise: "আমরা যা আয়োজন করি",
  programmes: [
    { title: "কারিগরি বক্তৃতা", text: "গবেষক ও প্রকৌশলীরা নিজেদের কাজ নিয়ে কথা বলেন: চিকিৎসায় এআই থেকে কোয়ান্টাম কম্পিউটিং পর্যন্ত।" },
    { title: "কর্মশালা", text: "জ্যাঙ্গো, জাভা, ডিপ লার্নিং, সিকিউরিটিসহ আরও অনেক কিছু হাতে-কলমে শেখা।" },
    { title: "প্রতিযোগিতা", text: "DevSprint, GameJam ও CTF, আর বুয়েট সিএসই ফেস্টের সঙ্গে যৌথ আয়োজন।" },
    { title: "পেশাগত উন্নয়ন", text: "CareerBytes, আর বিকাশ, রবি ও অপটিমাইজলির সঙ্গে আয়োজন।" },
  ],
  sceneAlts: ["পূর্ণ সেমিনার কক্ষে একজন বক্তা কথা বলছেন", "কর্মশালায় শিক্ষার্থীরা কোড লিখছেন", "GameJam 2023 এর বিজয়ী দল তাদের চেক হাতে", "পূর্ণ কক্ষে শিক্ষার্থীদের সামনে একটি প্রতিষ্ঠানের বক্তা"],
  lineage: [
    ["IEEE", "মানবকল্যাণে প্রযুক্তির অগ্রগতি"], ["IEEE কম্পিউটার সোসাইটি", "আমাদের ক্ষেত্র"], ["IEEE বাংলাদেশ সেকশন", "আমাদের দেশ"],
    ["IEEE বুয়েট স্টুডেন্ট ব্রাঞ্চ", "আমাদের মূল ব্রাঞ্চ, প্রতিষ্ঠা ১৯ নভেম্বর ১৯৯৪"], ["আমাদের চ্যাপ্টার", "যাত্রা শুরু ১৫ জুলাই ২০১৯"],
  ],
  whereWeMeet: "আমরা সাধারণত ঢাকায় বুয়েটের ইসিই ভবনের নিচতলায় আইএসি সেমিনার রুমে মিলিত হই।",
  historyTitle: "বুয়েটে কম্পিউটিং যেভাবে এলো", goToYear: "একটি বছরে যান",
  awards: "পুরস্কার", awardsLead: "চ্যাপ্টার ও এর সদস্যদের অর্জন।",
  parentBranch: "আমাদের মূল ব্রাঞ্চ", parentLead: "IEEE বুয়েট স্টুডেন্ট ব্রাঞ্চের পুরস্কার।",
  workedWith: "যাদের সঙ্গে কাজ করেছি", forCompanies: "প্রতিষ্ঠান ও স্পনসরদের জন্য",
  partners: [
    { group: "শিল্পপ্রতিষ্ঠান", few: "রবি আজিয়াটা, বিকাশ, মাইক্রোসফট, ম্যারিকো বাংলাদেশ, অপটিমাইজলি, হ্যামারশট গেমস ও আরও অনেকে।", names: "রবি আজিয়াটা, বিকাশ, হ্যামারশট গেমস, ম্যারিকো বাংলাদেশ, নেটকম লার্নিং, মাইক্রোসফট, সেবা প্ল্যাটফর্ম, bongoDev, অপটিমাইজলি, ওপেনরিফ্যাক্টরি, কোডক্র্যাফটার্স ইন্টারন্যাশনাল, কম্পিউটার ম্যানিয়া বিডি, এয়ারওয়ার্ক, এরা ইনফোটেক ও বাংলালিংক অ্যাপলিংক।" },
    { group: "বুয়েটে", few: "সিএসই বিভাগ, বুয়েট এসিএম চ্যাপ্টার, সাইবার সিকিউরিটি ক্লাব ও আরও অনেকে।", names: "সিএসই বিভাগ, বুয়েট এসিএম চ্যাপ্টার, এন্টারপ্রেনারশিপ ডেভেলপমেন্ট ক্লাব, সাইবার সিকিউরিটি ক্লাব, BSADD, IEEE বুয়েট স্টুডেন্ট ব্রাঞ্চ ও বুয়েট সিএসই ফেস্ট।" },
    { group: "অন্যত্র", few: "IEEE কম্পিউটার সোসাইটি বাংলাদেশ চ্যাপ্টার ও Bengali.AI।", names: "IEEE কম্পিউটার সোসাইটি বাংলাদেশ চ্যাপ্টার, Bengali.AI, চুয়েটের ইটিই বিভাগ ও Outbox।" },
  ],
  sources: "তথ্যসূত্র", meetCommittee: "কমিটির সঙ্গে পরিচিত হোন", meetText: "যে শিক্ষার্থীরা চ্যাপ্টার চালাচ্ছেন।",
  team: {
    title: (term) => `কমিটি ${term}`, parts: ["কর্মকর্তা", "কমিটি", "সদস্য", "সাবেক নেতৃত্ব"], alt: "অক্টোবর ২০২৬ এর সেমিনারের পর সদস্য ও অতিথিরা",
    term: "মেয়াদ", chair: "চেয়ারপারসন", secretary: "সাধারণ সম্পাদক", treasurer: "কোষাধ্যক্ষ", advisor: "উপদেষ্টা, ২০১৯–২০ থেকে ২০২৪: ড. এম. সোহেল রহমান, অধ্যাপক, সিএসই বিভাগ, বুয়েট।",
  },

  events: "অনুষ্ঠান", eventsDescription: "২০১৯ সাল থেকে বুয়েটে IEEE কম্পিউটার সোসাইটি চ্যাপ্টারের সব বক্তৃতা, কর্মশালা ও প্রতিযোগিতা।",
  eventsLead: (n) => `২০১৯ সাল থেকে ${n}টি বক্তৃতা, কর্মশালা, প্রতিযোগিতা ও ক্যারিয়ার সেশন।`, newDates: " নতুন তারিখ জানানো হয় আমাদের ফেসবুক পাতায়।",
  seeNext: "সামনে কী আছে দেখুন", upcoming: "আসন্ন", viewUpcoming: "সব আসন্ন অনুষ্ঠান", registerOpen: "নিবন্ধন চলছে", sample: " এটি ডেমোর একটি নমুনা।", sampleApply: "শুধু ফর্মটি দেখানোর জন্য খোলা। চ্যাপ্টার এখন সদস্য নিচ্ছে না।", signIn: "কমিটির সাইন-ইন", dashboard: "ড্যাশবোর্ড",
  glance: { title: "এক নজরে প্রতিটি বছর", visit: "অনুষ্ঠানটি দেখুন", one: "১টি অনুষ্ঠান", many: (n) => `${n}টি অনুষ্ঠান` },
  pastEvents: "আগের অনুষ্ঠান", all: "সব", show: "দেখান", search: "অনুষ্ঠান খুঁজুন", searchHint: "নাম, বক্তা, প্রতিষ্ঠান বা বছর", clear: "খোঁজা মুছুন", withMedia: "স্লাইড বা ভিডিও",
  byYear: "বছর অনুযায়ী আগের অনুষ্ঠান", moreOf: (n, year) => `${year} সালের আরও ${n}টি দেখুন`, found: (n) => `${n}টি অনুষ্ঠান`, foundOne: "১টি অনুষ্ঠান", none: (q) => `“${q}” দিয়ে কোনো অনুষ্ঠান পাওয়া যায়নি।`, noneKind: "এখানে এখনো কোনো অনুষ্ঠান নেই।",
  joinEvents: "এসব অনুষ্ঠান আয়োজন করেন সদস্যরাই।",

  membership: "সদস্যপদ", membershipDescription: "বুয়েটের শিক্ষার্থীরা কীভাবে চ্যাপ্টারে যোগ দেন এবং IEEE কম্পিউটার সোসাইটির সদস্য হওয়ার উপায়।",
  membershipLead: "সিলেবাসের বাইরে শিখুন, নিজের অনুষ্ঠান আয়োজন করুন, কম্পিউটিং পেশার মানুষদের সঙ্গে পরিচিত হোন।",
  membershipAlt: "ক্লাব ফেয়ারে চ্যাপ্টারের স্টলে দর্শনার্থীদের সঙ্গে কথা বলছেন সদস্যরা",
  whyJoin: "কেন যোগ দেবেন",
  reasons: [
    { title: "পেশার মানুষদের কাছে শিখুন", text: "সাম্প্রতিক বক্তারা এসেছেন কর্নেল টেক, কার্নেগি মেলন, বিকাশ ও রবি থেকে।", alt: "পোডিয়ামে একজন বক্তা ও উপস্থাপক" },
    { title: "নিজের অনুষ্ঠান আয়োজন করুন", text: "DevSprint ও GameJam এর মতো প্রতিযোগিতা আয়োজন করুন, কর্মশালা নিন।", alt: "DevSprint এ ল্যাপটপ নিয়ে দুজন প্রতিযোগী" },
    { title: "স্বীকৃতি পান", text: "সদস্যরা পেয়েছেন রিচার্ড ই. মারউইন স্কলারশিপ ও আপসাইলন পাই এপসিলন পুরস্কার।", alt: "চ্যাপ্টার পুরস্কারের সনদ গ্রহণ করছে" },
  ],
  voices: "সদস্যরা যেখানে পৌঁছেছেন",
  howRecruitment: "যেভাবে সদস্য নেওয়া হয়",
  howClosed: ["২০২৬ সালের ধাপ। তখন আবেদন করতে পেরেছেন ", "। পরের আহ্বান জানতে ", "আমাদের ফেসবুক পাতা", " অনুসরণ করুন।"],
  howOpen: (who) => `আবেদন চলছে। আবেদন করতে পারবেন ${who}।`, closes: (d) => ` শেষ তারিখ ${d}।`,
  steps: [
    { title: "আমাদের স্টলে নাম লেখান", text: "বুয়েটের বার্ষিক ক্লাব ফেয়ারে আমাদের স্টলে আসুন।" },
    { title: "ফর্ম পূরণ করুন", text: "যাঁরা নাম লেখান, সবাইকে ইমেইলে পাঠানো হয়।" },
    { title: "সাক্ষাৎকারে আসুন", text: "বাছাই করা আবেদনকারীরা কমিটির সঙ্গে দেখা করেন।" },
  ],
  openSteps: [
    { title: "ফর্ম পূরণ করুন", text: "পছন্দের কমিটি বেছে নিন।" },
    { title: "ইমেইলে উত্তর পান", text: "কমিটি প্রতিটি আবেদন পড়ে।" },
    { title: "সাক্ষাৎকারে আসুন", text: "বাছাই করা আবেদনকারীরা কমিটির সঙ্গে দেখা করেন।" },
  ],
  joinSociety: "IEEE কম্পিউটার সোসাইটির সদস্য হওয়া",
  joinSocietyText: "এটি চ্যাপ্টারে যোগ দেওয়া থেকে আলাদা। আবেদন করতে হয় IEEE এর ওয়েবসাইটে, সেখানেই ফি ও সুবিধা লেখা আছে।",
  goToIeee: "IEEE সদস্যপদের পাতায় যান", askUs: "আমাদের প্রশ্ন করুন", seeWhatWeDo: "আমাদের কাজ দেখুন", seeWhatText: "২০১৯ সাল থেকে সব বক্তৃতা, কর্মশালা ও প্রতিযোগিতা।",
  apply: "যোগ দেওয়ার আবেদন", applyLead: "চ্যাপ্টারের সাতটি কমিটির একটিতে কাজ করুন।", applyDescription: "বুয়েটে IEEE কম্পিউটার সোসাইটি চ্যাপ্টারের কমিটিতে যোগ দেওয়ার আবেদন।",
  applyClosed: "এখন আবেদন বন্ধ", applyClosedText: ["পরের আহ্বান জানানো হবে ", "আমাদের ফেসবুক পাতায়", " এবং এই পাতায়।"],
  whoCanApply: "কারা আবেদন করতে পারবেন", closesLabel: "শেষ তারিখ", whatNext: "এরপর যা হবে", whatNextText: "বাছাই করা আবেদনকারীরা ইমেইলে সাক্ষাৎকারের আমন্ত্রণ পান।",
  privacy: "আপনার তথ্য", privacyText: "এই ডেমোতে আপনার উত্তর শুধু আপনার ব্রাউজারেই থাকে।",

  contact: "যোগাযোগ", contactDescription: "বুয়েটে IEEE কম্পিউটার সোসাইটি চ্যাপ্টারের সঙ্গে যোগাযোগ।", contactLead: "সদস্যপদ, বক্তব্য বা স্পনসর নিয়ে আমাদের লিখুন।",
  contactAlt: "একটি অনুষ্ঠানের সময় ইসিই ভবনের সেমিনার হল, পেছনের সারি থেকে",
  sendMessage: "বার্তা পাঠান",
  facts: { email: "ইমেইল", facebook: "ফেসবুক", events: "অনুষ্ঠান", place: "সাধারণত আইএসি সেমিনার রুমে, নিচতলা, ইসিই ভবন", address: "ঠিকানা" },

  form: {
    send: { message: "বার্তা পাঠান", application: "আবেদন পাঠান", registration: "নিবন্ধন করুন" },
    done: { message: "বার্তা পাওয়া গেছে", application: "আবেদন পাওয়া গেছে", registration: "আপনার নিবন্ধন হয়েছে" },
    demo: "ডেমো: আপনার লেখা শুধু এই ব্রাউজারে থাকে।",
    doneText: "এই ডেমোতে লেখাটি শুধু আপনার ব্রাউজারে আছে। ড্যাশবোর্ডে দেখুন, অথবা ইমেইলে চ্যাপ্টারকে পাঠান।",
    dashboard: "ড্যাশবোর্ডে দেখুন", byMail: "ইমেইলে পাঠান", another: "আরেকটি পূরণ করুন", already: "এই ঠিকানা দিয়ে আগেই নিবন্ধন করা হয়েছে।",
  },
  updates: {
    title: "ইমেইলে অনুষ্ঠানের খবর পান", text: "প্রতিটি নতুন অনুষ্ঠানের জন্য একটি ইমেইল।", button: "ইমেইলে খবর পান", short: "অনুষ্ঠানের খবর",
    label: "আপনার ইমেইল ঠিকানা", join: "যুক্ত হোন", wrong: "name@example.com এর মতো একটি ইমেইল ঠিকানা লিখুন।",
    joined: "আপনি তালিকায় যুক্ত হয়েছেন", known: "আপনি আগে থেকেই তালিকায় আছেন", joinedText: (a) => `খবর যাবে ${a} ঠিকানায়।`,
    demo: "ডেমো: আপনার ঠিকানা শুধু এই ব্রাউজারে থাকে।", leave: "তালিকা থেকে বাদ দিন", left: "আপনি তালিকায় নেই", leftText: "আমাদের কাছ থেকে আর কোনো খবর পাবেন না।", undo: "আবার যুক্ত করুন",
    leaveTitle: "ইমেইল তালিকা ছাড়ুন", leaveLead: "অনুষ্ঠানের খবর বন্ধ করতে আপনার ঠিকানা লিখুন।", notThere: "এই ঠিকানা তালিকায় নেই।",
  },
  notFound: "পাতাটি পাওয়া যায়নি", notFoundText: "ঠিকানাটি ভুল হতে পারে, অথবা পাতাটি সরানো হয়েছে।", goHome: "প্রথম পাতায় যান",
};

export const words = { en, bn };

/** Names of teams and positions, which are kept in English with the people. */
const TEAMS: Record<string, string> = {
  Officers: "কর্মকর্তা", Technical: "টেকনিক্যাল", Program: "প্রোগ্রাম", Organizing: "আয়োজন", "Outreach & Networking": "যোগাযোগ ও নেটওয়ার্কিং", Publication: "প্রকাশনা",
  "Graphics & Design": "গ্রাফিকস ও ডিজাইন", "Photography & Videography": "ফটোগ্রাফি ও ভিডিওগ্রাফি", "Executive members": "নির্বাহী সদস্য", "Associate executive members": "সহযোগী নির্বাহী সদস্য", "Affiliate members": "অ্যাফিলিয়েট সদস্য",
  Chairperson: "চেয়ারপারসন", "Vice-Chairperson": "ভাইস চেয়ারপারসন", "General Secretary": "সাধারণ সম্পাদক", "Assistant General Secretary": "সহকারী সাধারণ সম্পাদক", Treasurer: "কোষাধ্যক্ষ", "Assistant Treasurer": "সহকারী কোষাধ্যক্ষ",
  Chair: "চেয়ার", Coordinator: "সমন্বয়ক", Executive: "নির্বাহী", Activity: "কার্যক্রম", Strategy: "কৌশল",
};
export const post = (text: string, lang: Lang) => (lang === "bn" ? text.split(", ").map((p) => TEAMS[p] ?? p).join(", ") : text);
