import type { Award } from "@/content/site";

export function Honours({ awards }: { awards: Award[] }) {
  return (
    <ul className="honours">
      {awards.map((a) => <li key={a.year + a.title + a.by}><span>{a.year}</span><div><h3>{a.title}</h3><p>{a.by}</p></div></li>)}
    </ul>
  );
}
