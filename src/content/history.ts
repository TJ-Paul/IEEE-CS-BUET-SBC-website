import type { Lang } from "@/data/events";

/** Dates checked against the sources below. */
const english = [
  { year: "1946", text: "Engineers in the United States form the committee that grows into the IEEE Computer Society.",
    note: "It takes the name Computer Society in 1971.",
    photo: { src: "/photos/history/1946.webp", alt: "A soldier sets switches on the ENIAC, a computer that fills the room", caption: "ENIAC, one of the first electronic computers, Philadelphia, 1946", position: "38% 50%" } },
  { year: "1964", text: "The country’s first computer, an IBM 1620, is installed at the Atomic Energy Centre in Dhaka.",
    note: "It now belongs to the National Museum of Science and Technology in Dhaka.",
    photo: { src: "/photos/history/1964.webp", alt: "Two men work at the console of an IBM 1620", caption: "The same model of computer, an IBM 1620, at the US Naval Academy, 1963", position: "48% 50%" } },
  { year: "1979", text: "BUET installs IBM 370 and IBM 4331 mainframes and opens its Computer Centre.",
    note: "A mainframe is one large computer that many people share.",
    photo: { src: "/photos/history/1979.webp", alt: "An operator sits at the console of an IBM 370 in a machine room", caption: "An IBM 370 at Université Laval, Canada, 1972", position: "30% 50%" } },
  { year: "1984", text: "BUET founds the first computer science and engineering department in Bangladesh.",
    note: "The undergraduate programme opens in 1986 with 30 students. Now 180 join each year.",
    photo: { src: "/photos/history/1984.webp", alt: "A gate of BUET with trees and a campus building behind it", caption: "A gate of the BUET campus, 2006", position: "62% 50%" } },
  { year: "1994", text: "The IEEE BUET Student Branch is established, the first in the IEEE Bangladesh Section.",
    note: "Our chapter is later formed within it.",
    photo: { src: "/photos/history/1994.webp", alt: "Trees, a lawn and a red building on the BUET campus, with Dhaka behind", caption: "The BUET campus from the ECE Building, 2025", position: "55% 50%" } },
  { year: "2019", text: "Our chapter starts work on 15 July. Its first workshop, on Django, follows in August.",
    note: "Dr. M. Sohel Rahman is advisor to the founding committee.",
    photo: { src: "/photos/events/django-workshop/02.webp", alt: "Participants write code on laptops during the Django workshop", caption: "Our first workshop, on Django, 31 August 2019", position: "72% 50%" } },
  { year: "2022", text: "The IEEE Computer Society Bangladesh Chapter names us the Best CS Student Branch Chapter.",
    note: "We run or help run 13 events that year.",
    photo: { src: "/photos/award-handover.webp", alt: "Four people on stage with the award certificate, also shown on the screen behind them", caption: "The award certificate is handed over, January 2023", position: "50% 62%" } },
];
/** The same entries in Bangla, in the same order. */
const bangla: { year: string; text: string; note: string; alt: string; caption: string }[] = [
  { year: "১৯৪৬", text: "যুক্তরাষ্ট্রের প্রকৌশলীরা একটি কমিটি গড়েন, যা পরে হয় IEEE কম্পিউটার সোসাইটি।",
    note: "কম্পিউটার সোসাইটি নামটি আসে ১৯৭১ সালে।",
    alt: "একজন সৈনিক ঘরজোড়া কম্পিউটার ENIAC এর সুইচ ঠিক করছেন", caption: "প্রথম দিকের ইলেকট্রনিক কম্পিউটার ENIAC, ফিলাডেলফিয়া, ১৯৪৬" },
  { year: "১৯৬৪", text: "দেশের প্রথম কম্পিউটার IBM 1620 বসানো হয় ঢাকার পরমাণু শক্তি কেন্দ্রে।",
    note: "যন্ত্রটি এখন ঢাকার জাতীয় বিজ্ঞান ও প্রযুক্তি জাদুঘরে আছে।",
    alt: "IBM 1620 এর কনসোলে কাজ করছেন দুজন", caption: "একই মডেলের কম্পিউটার IBM 1620, ইউএস নেভাল একাডেমি, ১৯৬৩" },
  { year: "১৯৭৯", text: "বুয়েটে IBM 370 ও IBM 4331 মেইনফ্রেম বসে, চালু হয় কম্পিউটার সেন্টার।",
    note: "মেইনফ্রেম হলো বড় একটি কম্পিউটার, যা অনেকে একসঙ্গে ব্যবহার করেন।",
    alt: "মেশিন রুমে IBM 370 এর কনসোলে একজন অপারেটর", caption: "IBM 370, ইউনিভার্সিতে লাভাল, কানাডা, ১৯৭২" },
  { year: "১৯৮৪", text: "বুয়েটে প্রতিষ্ঠিত হয় বাংলাদেশের প্রথম কম্পিউটার বিজ্ঞান ও প্রকৌশল বিভাগ।",
    note: "১৯৮৬ সালে ৩০ জন শিক্ষার্থী নিয়ে স্নাতক কার্যক্রম শুরু হয়। এখন বছরে ভর্তি হন ১৮০ জন।",
    alt: "বুয়েটের একটি ফটক, পেছনে গাছ ও ক্যাম্পাসের ভবন", caption: "বুয়েট ক্যাম্পাসের একটি ফটক, ২০০৬" },
  { year: "১৯৯৪", text: "প্রতিষ্ঠিত হয় IEEE বুয়েট স্টুডেন্ট ব্রাঞ্চ, IEEE বাংলাদেশ সেকশনের প্রথম স্টুডেন্ট ব্রাঞ্চ।",
    note: "পরে এর ভেতরেই গড়ে ওঠে আমাদের চ্যাপ্টার।",
    alt: "বুয়েট ক্যাম্পাসের গাছপালা, মাঠ ও লাল ভবন, পেছনে ঢাকা", caption: "ইসিই ভবন থেকে বুয়েট ক্যাম্পাস, ২০২৫" },
  { year: "২০১৯", text: "১৫ জুলাই যাত্রা শুরু করে আমাদের চ্যাপ্টার। আগস্টে হয় প্রথম কর্মশালা, জ্যাঙ্গো নিয়ে।",
    note: "প্রতিষ্ঠাকালীন কমিটির উপদেষ্টা ছিলেন ড. এম. সোহেল রহমান।",
    alt: "জ্যাঙ্গো কর্মশালায় ল্যাপটপে কোড লিখছেন অংশগ্রহণকারীরা", caption: "আমাদের প্রথম কর্মশালা, জ্যাঙ্গো, ৩১ আগস্ট ২০১৯" },
  { year: "২০২২", text: "IEEE কম্পিউটার সোসাইটি বাংলাদেশ চ্যাপ্টার আমাদের সেরা CS স্টুডেন্ট ব্রাঞ্চ চ্যাপ্টার ঘোষণা করে।",
    note: "সে বছর আমরা ১৩টি অনুষ্ঠান আয়োজন বা সহ-আয়োজন করি।",
    alt: "মঞ্চে পুরস্কারের সনদ হাতে চারজন, পেছনের পর্দায়ও সনদটি", caption: "পুরস্কারের সনদ হস্তান্তর, জানুয়ারি ২০২৩" },
];
export const history: Record<Lang, typeof english> = {
  en: english,
  bn: english.map((h, i) => ({ year: bangla[i].year, text: bangla[i].text, note: bangla[i].note, photo: { ...h.photo, alt: bangla[i].alt, caption: bangla[i].caption } })),
};
export const sources = [
  { label: "IEEE Computer Society history", href: "https://www.computer.org/about/cs-history" },
  { label: "Banglapedia, “Computer”", href: "https://en.banglapedia.org/index.php/Computer" },
  { label: "National Museum of Science and Technology", href: "https://nmst.portal.gov.bd/site/page/f8f67893-19ae-4e93-a30d-ce4ae72205de" },
  { label: "BUET CSE history", href: "https://cse.buet.ac.bd/home/history" },
  { label: "IEEE BUET Student Branch", href: "https://eee.buet.ac.bd/about/studentactivities/ieee-buet-sb" },
  { label: "The chapter’s Facebook page", href: "https://www.facebook.com/ieeebuetcs/" },
];
/** Photographs from Wikimedia Commons. The licences require this credit. */
export const photoCredits = [
  { label: "ECE Building by Shadman Samee, CC BY-SA 2.0, cropped, relit as evening", href: "https://commons.wikimedia.org/wiki/File:BUET_ECE._(30961370031).jpg" },
  { label: "Aerial views by Wasiul Bahar, CC BY-SA 4.0, cropped and toned", href: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_BUET_59.jpg" },
  { label: "IBM 370 by Yves Tessier, CC BY-SA 4.0, toned", href: "https://commons.wikimedia.org/wiki/File:Ordinateurs_centraux_348-1-004.jpg" },
  { label: "BUET gate by Ragib Hasan, CC BY-SA 2.0", href: "https://commons.wikimedia.org/wiki/File:Bangladesh_University_of_Engineering_and_Technology.jpg" },
  { label: "BUET campus by Yahya, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:BUET_Campus_01.jpg" },
  { label: "ENIAC, US Army, public domain", href: "https://commons.wikimedia.org/wiki/File:Classic_shot_of_the_ENIAC_(full_resolution).jpg" },
  { label: "IBM 1620 by Warren K. Leffler, public domain", href: "https://www.loc.gov/item/2022641591/" },
];
