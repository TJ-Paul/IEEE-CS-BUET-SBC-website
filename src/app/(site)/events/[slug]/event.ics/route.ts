import { calendarFile, hasPage } from "@/data/events";
import { publicEvents } from "@/data/store";

export const dynamic = "force-static";
export const generateStaticParams = () => publicEvents().filter(hasPage).map(({ slug }) => ({ slug }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params, event = publicEvents().find((e) => e.slug === slug);
  return event ? new Response(calendarFile(event), { headers: { "Content-Type": "text/calendar; charset=utf-8" } }) : new Response("Not found", { status: 404 });
}
