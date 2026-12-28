import { eventPhotos } from "./photos";

/** Taken from the chapter's Facebook page. Newest first. */
export type ChapterEvent = {
  slug: string;
  title: string;
  type: "Talk" | "Workshop" | "Competition" | "Careers" | "Community";
  /** ISO date of the event, or of its last day. Events dated today or later show as upcoming. */
  date: string;
  /** Shown instead of the date, for ranges and approximate dates. */
  when?: string;
  time?: string;
  venue?: string;
  partners?: string;
  speakers?: string[];
  summary: string;
  /** Events with details, speakers or results get a page of their own. */
  details?: string[];
  results?: { heading: string; rows: [string, string][] }[];
  links?: { label: string; href: string }[];
  registerUrl?: string;
};

const IAC = "IAC Seminar Room, ECE Building, BUET";

export const events: ChapterEvent[] = [
  // 2026
  {
    slug: "future-of-ai-in-healthcare", title: "The Future of AI in Healthcare", type: "Talk", date: "2026-10-10", time: "2:30 PM",
    partners: "BUET ACM Chapter and the Department of CSE, BUET", speakers: ["Prof. Tanzeem Choudhury, Cornell Tech"],
    summary: "A seminar by Prof. Tanzeem Choudhury of Cornell Tech.",
    details: ["More than 270 students, faculty members, professionals and other guests took part."],
    links: [{ label: "See the photo album", href: "https://photos.google.com/share/AF1QipOAwcPyaY1CED8BRBGHOFkqzUhc6HH80TFzOc9f7Y4i747A89sSrZyb7_6VenrvSQ?key=UEJXREVaYzFhdElFOXJJVVR2QmxPZ2pyZlY0bTVR" }],
  },
  {
    slug: "gamefront-2026", title: "GameFront 2026", type: "Careers", date: "2026-09-28", time: "4:30 PM", venue: "BUET Auditorium", partners: "Hammershot Games",
    summary: "The people behind Hammershot Games on game vision, art, sound, technology and careers.",
    details: ["The programme covered how a game takes shape, from vision and art to sound and technology, with a question and answer session.", "Hammershot Games collected CVs from BUET students for internships."],
  },
  { slug: "marico-over-the-wall-5", title: "Marico Over The Wall Season 5 Roadshow", type: "Careers", date: "2026-09-15", time: "5 PM", venue: "BUET Seminar Room", partners: "BUET Entrepreneurship Development Club", summary: "The campus roadshow for Marico Bangladesh’s competition." },
  {
    slug: "privacy-avengers-roadshow", title: "Privacy Avengers Campus Connect Roadshow", type: "Careers", date: "2026-09-07", time: "1:00 to 2:30 PM", venue: IAC, partners: "Robi Axiata and BUET Entrepreneurship Development Club",
    speakers: ["Nowsheen Tabassum, Robi", "Iftikhar Imrul Khan, Robi", "Muhammad Mohsiul Haque, Robi", "Md. Raihan Maruf, Robi", "Hasib Mustabsir, RedDot Digital", "Dr. Tahsina Farah Sanam, BUET", "Sukarna Barua, BUET"],
    summary: "Robi Axiata’s data privacy roadshow, with more than 170 participants.",
    details: ["This was the first event held under the 2026–27 committee. More than 170 people took part."],
    links: [{ label: "See the photo album", href: "https://photos.google.com/share/AF1QipPHoMXyYZXejMmIT_DPx0-hi1C1aLO4o2iM1WGJYgkc-82qdFCWMv7mlsjHTmQNaA?key=X1RoNkU5U0ZWQmZ4N3U5VUdRUnp2NGpDVkxpejJB" }],
  },
  { slug: "club-fair-2026", title: "BUET Annual Club Fair", type: "Community", date: "2026-08-04", when: "3–4 August 2026", summary: "More than 800 visitors came to the chapter’s stall for games, prizes and recruitment." },
  { slug: "engineering-intelligence-at-scale", title: "bKash bTechWhiz: Engineering Intelligence at Scale", type: "Careers", date: "2026-03-31", time: "1 PM", venue: IAC, partners: "bKash", speakers: ["Md. Mozammel Haque, bKash", "Shuvro Sarker, bKash"], summary: "Two bKash speakers on engineering intelligence at scale." },
  {
    slug: "cse-fest-2026", title: "BUET CSE Fest 2026", type: "Competition", date: "2026-03-06", when: "January to March 2026", partners: "BUET CSE Fest",
    summary: "The chapter co-hosted the Hackathon and the GameJam at the department’s festival.",
    details: ["The festival also held an inter-university programming contest, a Capture the Flag contest and DL Sprint 4.0, whose final took place on 6 March."],
    results: [
      { heading: "GameJam", rows: [["Champion", "Dead Poets Society"], ["First runner-up", "Oran Berry"], ["Second runner-up", "SURGE"], ["BUET Rising Team", "Black Hat Crow"]] },
      { heading: "Hackathon", rows: [["Microservice and DevOps", "IUT_SondhaMaloti, Arekta_Team, Logarithm"], ["AI and API", "ZenBit, Praxis Journal, CUET_N317"], ["Best UI/UX", "DU_Pomfret"], ["BUET Rising Team", "Overclocked_Minds, Team Playtesters"]] },
    ],
  },
  // 2025
  { slug: "careerbytes-3", title: "CareerBytes, Chapter 3", type: "Careers", date: "2025-12-12", time: "9 PM", venue: "Online", speakers: ["Mostofa Rafid Uddin, PhD student, Carnegie Mellon University"], summary: "Careers after a PhD or a master’s degree." },
  { slug: "solvio-ai-hackathon-2025", title: "SOLVIO AI Hackathon 2025", type: "Competition", date: "2025-10-28", when: "October 2025", partners: "Sheba Platform", summary: "An AI hackathon by Sheba Platform, held in collaboration with the chapter." },
  { slug: "careerbytes-2", title: "CareerBytes, Chapter 2: Masterclass on Open Source", type: "Careers", date: "2025-09-12", time: "9 PM", venue: "Online", speakers: ["Md Tamimul Ehsan"], summary: "From a first pull request to Google Summer of Code." },
  { slug: "engineering-the-future", title: "Engineering the Future: Thriving in an AI-Dominated World", type: "Careers", date: "2025-07-08", time: "2:30 to 4:30 PM", venue: IAC, partners: "Optimizely and bongoDev", speakers: ["Kamrul Hasan", "Nure Siddiq"], summary: "Kamrul Hasan and Nure Siddiq on building an engineering career alongside AI." },
  { slug: "agent-x", title: "Agent X: The AI Challenge", type: "Competition", date: "2025-07-17", when: "April to July 2025", partners: "NetCom Learning, powered by Microsoft", summary: "An online AI challenge that closed with a live class on 17 July." },
  { slug: "careerbytes-1", title: "CareerBytes, Chapter 1: Deep Dive into C", type: "Careers", date: "2025-07-03", time: "8 to 10 PM", venue: "Online", speakers: ["Irtiaz Kabir"], summary: "The first session of the CareerBytes series." },
  { slug: "bkash-head-office", title: "Visit to the bKash head office", type: "Community", date: "2025-05-07", when: "May 2025", partners: "bKash", summary: "A chapter visit to the bKash head office." },
  { slug: "research-reflections", title: "Research Reflections", type: "Talk", date: "2025-03-29", when: "28–29 March 2025", time: "10:30 PM", venue: "Online", summary: "Two evenings of thesis guidance from CSE ’19 seniors." },
  { slug: "empowering-engineering-futures", title: "Empowering Engineering Futures", type: "Careers", date: "2025-01-06", time: "3 PM", venue: IAC, speakers: ["Jahin Habib, Virginia Tech alumna and IEEE leader"], summary: "A session with Jahin Habib, Virginia Tech alumna and IEEE leader." },
  // 2024
  { slug: "cse-fest-2024", title: "BUET CSE Fest 2024", type: "Competition", date: "2024-10-19", when: "October 2024", partners: "BUET CSE Fest", summary: "The chapter co-hosted DL Sprint 3.0, the Hackathon, the CTF, the GameJam and the Poster Presentation.", details: ["DL Sprint 3.0 was held with the Bengali AI Math Olympiad.", "The GameJam theme was “Heroes Never Die”. Eighteen teams took part in the Poster Presentation on 19 October."] },
  {
    slug: "devsprint-2024", title: "DevSprint 2024", type: "Competition", date: "2024-03-01", when: "10 February to 1 March 2024", partners: "CodeCrafters International (title sponsor) and Computer Mania BD (gold sponsor)",
    summary: "The chapter’s own inter-university software development contest.",
    details: ["Teams built software online for a week, and the finalists met on campus for the last round. The prize pool was BDT 66,000."],
    results: [{ heading: "Winners", rows: [["BUET_Genesis", "BUET: Nazmus Sakib, Saad Md Rafid Pial"], ["NaN", "IUT: A Z Hasnain Kabir, Mirza Mohammad Azwad, Nafisa Maliyat"], ["Minus One", "CUET and Varendra University: Minaruzzaman Shovon, Daniel Rozario"], ["BUET Rising Team", "Overclocked: Tamzeed Mahfuz, Mehemud Azad, Nafis Nahian"]] }],
  },
  // 2023
  { slug: "risks-of-software-failure", title: "Protecting From the Catastrophic Risks of Software Failure", type: "Talk", date: "2023-12-17", time: "7 PM", venue: "Online", speakers: ["Dr. Munawar Hafiz, founder and CEO, OpenRefactory"], summary: "A talk by Dr. Munawar Hafiz, founder and CEO of OpenRefactory." },
  { slug: "quantum-computing", title: "Quantum Computing & Information", type: "Talk", date: "2023-12-09", time: "2:30 PM", venue: IAC, speakers: ["Dr. Mahdy Rahman Chowdhury, North South University"], summary: "A talk by Dr. Mahdy Rahman Chowdhury, winner of the ICO Galileo Galilei Award." },
  { slug: "bug-fixing-at-scale", title: "Bug Fixing at Scale", type: "Talk", date: "2023-08-19", time: "3:30 PM", venue: IAC, speakers: ["Ataf Fazledin Ahamed, OpenRefactory"], summary: "A former committee member returned to talk about his work at OpenRefactory." },
  { slug: "cse-fest-2023", title: "BUET CSE Fest 2023", type: "Competition", date: "2023-07-01", when: "June to July 2023", partners: "BUET Cyber Security Club, for the CTF", summary: "The chapter co-hosted the GameJam and the Capture the Flag contest." },
  { slug: "btechwhiz-2023", title: "bKash bTechWhiz", type: "Careers", date: "2023-02-15", time: "2:30 PM", venue: IAC, partners: "bKash", summary: "A session with bKash, followed by a written test." },
  { slug: "computational-geometry", title: "Research Talk on Computational Geometry", type: "Talk", date: "2023-01-10", time: "3 PM", venue: IAC, speakers: ["M. Tanvir Kaykobad, Carleton University"], summary: "A research talk by M. Tanvir Kaykobad of Carleton University." },
  {
    slug: "gamejam-2023", title: "GameJam 2023", type: "Competition", date: "2023-01-07", when: "January 2023", partners: "Airwrk and Era InfoTech (sponsors)",
    summary: "The chapter’s own game-making contest, with 68 teams.",
    details: ["Sixty-eight teams entered the online round from 3 to 7 January. Fifteen went on to the onsite final, and seven received awards."],
    results: [{ heading: "Awards", rows: [["Champion", "Triple Trouble, for Moonfire"], ["First runner-up", "BdeshiMatter, for Everything Does That!"], ["Second runner-up", "Ekta_Team, for Genos the rebellious bot"], ["Chutki Pulkay", "Jadur Sopno"], ["Checkpoint", "Asteroids"], ["Best BUET Junior", "The Empty Set, for Infinitely Warped"], ["Best Theme", "GameJam-Jackpots, for Glitch"]] }],
  },
  // 2022
  { slug: "pygame-workshop", title: "Basic Game Development with Pygame", type: "Workshop", date: "2022-12-28", time: "7:30 PM", venue: "Online", summary: "A first game in Python, ahead of GameJam 2023." },
  { slug: "software-engineering-interview", title: "13 Ways to Fail in a Software Engineering Interview", type: "Careers", date: "2022-12-20", time: "2:30 PM", venue: IAC, speakers: ["Md Imran Hasan Hira, Booking.com", "Md. Enzam Hossain, Databricks"], summary: "Engineers from Booking.com and Databricks on what goes wrong in interviews." },
  { slug: "electro-photonic-accelerators", title: "Electro-Photonic Accelerators for Autonomous Systems", type: "Talk", date: "2022-11-26", time: "5:30 PM", venue: "Online", speakers: ["Farbin Fayza, Boston University"], summary: "A research talk by Farbin Fayza of Boston University." },
  { slug: "applink-workshop", title: "AppLink Design Thinking & Innovation Workshop", type: "Workshop", date: "2022-11-23", when: "November 2022", partners: "Banglalink and the IEEE Computer Society Bangladesh Chapter", summary: "A workshop with an idea contest.", results: [{ heading: "Idea contest", rows: [["Winners", "Tawkir Aziz Rahman and Awesh Islam, CSE ’20"]] }] },
  { slug: "automated-code-analysis", title: "Automated Code Analysis: An Effective Way of Debugging", type: "Talk", date: "2022-08-20", time: "3 PM", venue: IAC, speakers: ["Imtiaz Rahman, Samsung R&D Institute Bangladesh"], summary: "A talk by Imtiaz Rahman of Samsung R&D Institute Bangladesh." },
  { slug: "event-extraction", title: "Deep Learning Methods for Event Extraction", type: "Talk", date: "2022-08-10", partners: "BUET ACM Chapter", speakers: ["Prof. Latifur Khan, University of Texas at Dallas"], summary: "A Khan-Bose series lecture by Prof. Latifur Khan.", links: [{ label: "Watch the recording", href: "https://youtu.be/qKb4E42FFoo" }] },
  { slug: "job-seminar-2022", title: "Job Seminar, BUET CSE Fest 2022", type: "Careers", date: "2022-08-05", time: "10:30 AM to 12:30 PM", partners: "FiftyTwo Digital, InterCloud and Optimizely", summary: "Three companies on working in software." },
  { slug: "dl-sprint-2022", title: "DL Sprint, BUET CSE Fest 2022", type: "Competition", date: "2022-07-31", when: "July 2022", summary: "A deep learning contest that won Kaggle’s Community Competition Creator Prize for July." },
  { slug: "hackathon-workshops-2022", title: "Hackathon workshops: Web3, API and DevOps", type: "Workshop", date: "2022-07-19", when: "17–19 July 2022", partners: "BSADD", speakers: ["A.K.M Ashrafuzzaman", "Tahlil", "Rana Khandkar"], summary: "Three sessions to prepare teams for the CSE Fest hackathon." },
  { slug: "bengali-asr", title: "Intro to Bengali ASR Modeling", type: "Workshop", date: "2022-07-08", venue: "Online", partners: "Bengali.AI", speakers: ["Nazmuddoha Ansary", "Tahsin Reasat", "Asif Shahriyar Sushmit"], summary: "Speech recognition for Bengali, ahead of DL Sprint." },
  { slug: "kaggle-and-deep-learning", title: "Introduction to Kaggle and Deep Learning", type: "Workshop", date: "2022-06-28", time: "3 PM", venue: "ECE Building, BUET", speakers: ["Zaber Ibn Abdul Hakim", "Najibul Haque Sarker", "Ramisa Alam"], summary: "A first workshop in deep learning." },
  { slug: "how-to-research-paper", title: "How To ____ a Research Paper?", type: "Talk", date: "2022-06-01", time: "4 PM", venue: IAC, speakers: ["Dr. M. Sohel Rahman, Professor, CSE, BUET"], summary: "The chapter’s first event in person after the pandemic." },
  { slug: "icebreaking-cse-20", title: "Icebreaking Session for CSE ’20", type: "Community", date: "2022-03-04", time: "6:30 to 9:30 PM", venue: "Online", summary: "An evening to welcome the new batch." },
  // 2021
  { slug: "ctf-2021", title: "CTF 2021", type: "Competition", date: "2021-08-21", when: "20–21 August 2021", summary: "A beginners’ Capture the Flag contest with 34 teams.", results: [{ heading: "Results", rows: [["First", "IUT_HugsForBugs"], ["Second", "TeamGhydra"], ["Third", "Federal Bonk Investigations"], ["Fourth", "PSTU_BinSec"], ["Fifth, tied", "IUT_Poltergeists and Qub3icles"]] }] },
  { slug: "ctf-workshops-2021", title: "CTF security workshops", type: "Workshop", date: "2021-07-09", when: "July 2021", speakers: ["Tanzir ul Islam", "Mohammad Kawser Habib"], summary: "Two sessions on security for first-time CTF players." },
  { slug: "higher-studies", title: "Applying for Higher Studies: Undergrad and Beyond", type: "Careers", date: "2021-04-15", time: "3 PM", venue: "Online", speakers: ["Syeda Nahida Akter Tisha, Carnegie Mellon University", "Sazan Mahbub, University of Maryland"], summary: "Advice on applying to universities abroad." },
  { slug: "java-workshop", title: "Workshop on Java", type: "Workshop", date: "2021-03-25", when: "18 and 25 March 2021", time: "3 to 6 PM", venue: "Online", speakers: ["Sheikh Azizul Hakim Fahim", "Kh. Ashiqur Rahman"], summary: "Two afternoons of Java." },
  // 2020
  { slug: "roadway-to-ieeextreme-14", title: "Roadway to IEEEXtreme 14.0", type: "Competition", date: "2020-10-17", partners: "IEEE BUET Student Branch", summary: "A practice contest ahead of IEEEXtreme, with problems by Ashiqul Islam.", results: [{ heading: "Winners", rows: [["Mazharul Islam", ""], ["A.S.M. Wasim", "Leading University"], ["Romana Nourin", "Islamic University"]] }] },
  { slug: "towards-ieeextreme", title: "Towards IEEEXtreme: Hear from the Experts", type: "Talk", date: "2020-09-27", time: "6:45 PM", venue: "Online", summary: "A webinar on preparing for IEEEXtreme." },
  { slug: "covid-19-idea-contest", title: "Covid-19 Idea Contest", type: "Competition", date: "2020-06-28", when: "June 2020", summary: "Student ideas for managing the pandemic and protecting health.", results: [{ heading: "Winners", rows: [["Management", "শহরবন্দী, Team Anomaly, Patronus"], ["Health", "Team_Bash"]] }] },
  { slug: "covid-19-machine-learning", title: "Fight Against Covid-19 Using Machine Learning", type: "Talk", date: "2020-06-14", when: "17 May to 14 June 2020", partners: "IEEE Computer Society Bangladesh Chapter", summary: "A national lecture series that the chapter supported." },
  { slug: "ctf-workshop-2020", title: "Intra-BUET Capture The Flag workshop", type: "Workshop", date: "2020-03-14", time: "3 PM", venue: IAC, partners: "BUET CSE Fest 2020", speakers: ["Ajoy Das", "Md. Kawser Habib"], summary: "An introduction to Capture the Flag contests." },
  // 2019
  { slug: "youth-meeting", title: "Youth Meeting: Diversity and Tolerance of Our Society", type: "Community", date: "2019-09-17", partners: "Sobai Vinno Eksathe Ononno and Outbox, funded by USAID", speakers: ["Prof. Md. Mostofa Akbar, chief guest", "Sheikh Ishtiaque of Shironamhin, special guest"], summary: "A discussion covered by NTV, Ekattor TV and the Daily Ittefaq." },
  { slug: "django-workshop", title: "Introduction to Web Development Using Django", type: "Workshop", date: "2019-08-31", time: "2:30 to 6:30 PM", venue: IAC, speakers: ["Ajoy Das, CSE ’14"], summary: "The chapter’s first workshop." },
].sort((a, b) => b.date.localeCompare(a.date)) as ChapterEvent[];

/** Worked out when the site is built, so publish again after an event to move it to the past. */
const today = new Date().toISOString().slice(0, 10);
export const upcoming = events.filter((e) => e.date >= today).reverse();
export const past = events.filter((e) => e.date < today);

export const hasPage = (e: ChapterEvent) => Boolean(e.details || e.speakers || e.results || e.links || e.registerUrl || eventPhotos[e.slug]) || e.date >= today;

export const formatDate = (e: ChapterEvent) =>
  e.when ?? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(e.date));
