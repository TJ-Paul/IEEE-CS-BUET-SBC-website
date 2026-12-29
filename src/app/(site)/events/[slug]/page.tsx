import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dhakaToday, hasPage } from "@/data/events";
import { publicEvents } from "@/data/store";
import { EventView } from "@/views/EventView";

type Props = { params: Promise<{ slug: string }> };
const pages = () => publicEvents().filter(hasPage);

export const generateStaticParams = () => pages().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params, event = pages().find((e) => e.slug === slug);
  return event ? { title: event.title, description: event.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params, all = pages(), at = all.findIndex((e) => e.slug === slug);
  if (at < 0) notFound();
  return <EventView key={slug} slug={slug} built={all[at]} earlier={all[at + 1]} later={all[at - 1]} today={dhakaToday()} />;
}
