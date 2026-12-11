import type { Subcategoria } from "@/lib/soluciones";

/**
 * Créditos de las fotos de referencia de terceros (Wikimedia Commons, licencias libres).
 * Las licencias CC BY / CC BY-SA exigen autor, licencia y enlace; las fotos se recortaron
 * y se difuminó el rótulo de marca cuando lo había («editada»).
 */
export function PhotoCredits({ items, locale = "es" }: { items: Subcategoria[]; locale?: "es" | "en" }) {
  const conCredito = items.filter((s) => s.credit);
  if (!conCredito.length) return null;
  return (
    <p className="photo-credits">
      <span>{locale === "en" ? "Photo credits:" : "Créditos de fotos:"}</span>{" "}
      {conCredito.map((s, i) => (
        <span key={s.id}>
          {s.title}: <a href={s.credit!.url} target="_blank" rel="noopener noreferrer">{s.credit!.author}</a>, {s.credit!.license}, Wikimedia Commons, {locale === "en" ? "edited" : "editada"}{i < conCredito.length - 1 ? " · " : "."}
        </span>
      ))}
    </p>
  );
}
