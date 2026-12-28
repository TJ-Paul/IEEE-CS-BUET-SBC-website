import type { Award } from "@/content/site";

export function Honours({ awards, row }: { awards: Award[]; row?: boolean }) {
  return (
    <ul className="honours" data-row={row || undefined}>
      {awards.map((a) => <li key={a.year + a.title + a.by}><span>{a.year}</span><div><h3>{a.title}</h3><p>{a.by}</p></div></li>)}
    </ul>
  );
}
