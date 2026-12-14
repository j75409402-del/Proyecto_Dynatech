import Link from "next/link";
import { Band, SectionHead } from "@/components/page/Blocks";
import { ENTREGA } from "@/lib/entrega";

export function LineSupply({
  id,
  items,
  entrega = ENTREGA,
  kicker = "Suministro",
  title = "Qué suministramos",
  linkLabel = "Ver en el catálogo",
}: {
  id: string;
  items: { label: string; text: string; href: string; linkText?: string }[];
  entrega?: string;
  kicker?: string;
  title?: string;
  linkLabel?: string;
}) {
  return (
    <Band tone="white" labelledBy={id}>
      <SectionHead kicker={kicker} id={id} title={title} />
      <ul className="mt-8 grid gap-4 text-base leading-relaxed text-steel-300">
        {items.map((item) => (
          <li key={item.label}>
            <b className="text-surface">{item.label}.</b> {item.text}{" "}
            <Link href={item.href} className="text-signal">{item.linkText ?? linkLabel}</Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel-300">{entrega}</p>
    </Band>
  );
}
