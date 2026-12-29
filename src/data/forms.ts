import type { Lang } from "./events";

/** The three forms visitors can fill in. */
export type FormKind = "message" | "application" | "registration";
type Words = { en: string; bn: string };
export type Field = {
  name: string;
  label: Words;
  type?: "email" | "tel" | "textarea" | "select" | "choices";
  required?: Words;
  hint?: Words;
  options?: Words[];
  autoComplete?: string;
  pattern?: string;
  max: number;
};
const w = (en: string, bn: string): Words => ({ en, bn });

const name: Field = { name: "name", label: w("Name", "নাম"), required: w("Enter your name.", "আপনার নাম লিখুন।"), autoComplete: "name", max: 120 };
const email: Field = { name: "email", label: w("Email", "ইমেইল"), type: "email", required: w("Enter an email address in the form name@example.com.", "name@example.com এর মতো একটি ইমেইল ঠিকানা লিখুন।"), autoComplete: "email", max: 200 };

export const forms: Record<FormKind, Field[]> = {
  message: [
    name, email,
    { name: "subject", label: w("Subject", "বিষয়"), type: "select", max: 80, options: [w("General enquiry", "সাধারণ জিজ্ঞাসা"), w("Membership", "সদস্যপদ"), w("Speaking at an event", "অনুষ্ঠানে বক্তব্য দেওয়া"), w("Sponsorship and partnership", "স্পনসর ও অংশীদারত্ব")] },
    { name: "message", label: w("Message", "বার্তা"), type: "textarea", required: w("Enter your message.", "আপনার বার্তা লিখুন।"), max: 5000 },
  ],
  application: [
    name, email,
    { name: "student", label: w("BUET student ID", "বুয়েট স্টুডেন্ট আইডি"), required: w("Enter your seven-digit student ID.", "আপনার সাত অঙ্কের স্টুডেন্ট আইডি লিখুন।"), pattern: "[0-9]{7}", max: 7 },
    { name: "phone", label: w("Phone number (optional)", "ফোন নম্বর (ঐচ্ছিক)"), type: "tel", autoComplete: "tel", max: 30 },
    { name: "teams", label: w("Committees you would like to work with", "যেসব কমিটিতে কাজ করতে চান"), type: "choices", required: w("Choose at least one committee.", "অন্তত একটি কমিটি বেছে নিন।"), max: 400, options: [
      w("Technical", "টেকনিক্যাল"), w("Program", "প্রোগ্রাম"), w("Organizing", "আয়োজন"), w("Outreach & Networking", "যোগাযোগ ও নেটওয়ার্কিং"), w("Publication", "প্রকাশনা"), w("Graphics & Design", "গ্রাফিকস ও ডিজাইন"), w("Photography & Videography", "ফটোগ্রাফি ও ভিডিওগ্রাফি"),
    ] },
    { name: "why", label: w("Why do you want to join?", "কেন যোগ দিতে চান?"), type: "textarea", required: w("Tell us why you want to join.", "কেন যোগ দিতে চান, তা লিখুন।"), hint: w("A few sentences are enough.", "কয়েকটি বাক্যই যথেষ্ট।"), max: 3000 },
    { name: "work", label: w("Something you have made, organised or taken part in (optional)", "আপনার বানানো, আয়োজন করা বা অংশ নেওয়া কোনো কাজ (ঐচ্ছিক)"), type: "textarea", max: 3000 },
  ],
  registration: [
    name, email,
    { name: "from", label: w("Department and batch, or organisation", "বিভাগ ও ব্যাচ, অথবা প্রতিষ্ঠান"), required: w("Enter your department and batch, or where you work.", "আপনার বিভাগ ও ব্যাচ, অথবা কর্মস্থল লিখুন।"), max: 160 },
  ],
};

/** What is wrong with each answer, by field. Empty when everything is fine. */
export function problems(kind: FormKind, answers: Record<string, string>, lang: Lang = "en") {
  const found: Record<string, string> = {};
  for (const f of forms[kind]) {
    const v = (answers[f.name] ?? "").trim();
    const wrong = (f.required && !v)
      || (v && f.type === "email" && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(v))
      || (v && f.pattern && !new RegExp(`^${f.pattern}$`).test(v));
    if (wrong) found[f.name] = f.required?.[lang] ?? "";
    else if (v.length > f.max) found[f.name] = lang === "bn" ? `সর্বোচ্চ ${f.max} অক্ষর লেখা যাবে।` : `Keep this under ${f.max} characters.`;
  }
  return found;
}
