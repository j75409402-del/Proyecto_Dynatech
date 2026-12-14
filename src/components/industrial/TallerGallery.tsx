import Image from "next/image";

/**
 * Fotos y video reales del taller (enviados por el dueño el 15-oct-2026). Según el dueño, las
 * piezas en el torno son cilindros hidráulicos (los del piso, en la otra foto, son neumáticos).
 * Pies en lenguaje natural, sin afirmar cliente, medidas, tolerancias ni plazos.
 * El video no se reproduce solo: se abre con el botón de play.
 */
export const TALLER_FOTOS = [
  {
    src: "/taller/torno-eje-fresadora.jpg",
    width: 768,
    height: 1024,
    alt: "Fabricación de un eje en el torno del taller de Dynatech; al fondo, la fresadora",
    caption: "Fabricación de eje.",
  },
  {
    src: "/taller/torno-pieza-larga-polipasto.jpg",
    width: 900,
    height: 1600,
    alt: "Cilindro hidráulico largo montado en el torno, sostenido con un polipasto en el taller de Dynatech",
    caption: "Para las piezas largas usamos el polipasto.",
  },
] as const;

/** Videos reales (sin sonido, sin reproducción automática; solo se descargan al darle play). */
export const TALLER_VIDEOS = [
  {
    src: "/taller/torno-eje-video.mp4",
    poster: "/taller/torno-eje-video-poster.jpg",
    label: "Video real del taller: cilindro hidráulico en el torno",
    caption: "Trabajo real, grabado en el taller.",
  },
  {
    // Enviado por el dueño el 19-oct-2026: «cilindro hidráulico fabricado». Comprimido (56 s, 4,6 MB, sin audio).
    src: "/taller/cilindro-hidraulico-fabricado-video.mp4",
    poster: "/taller/cilindro-hidraulico-fabricado-poster.jpg",
    label: "Video real del taller: cilindro hidráulico fabricado en el torno",
    caption: "Cilindro hidráulico fabricado en nuestro taller.",
  },
] as const;

type Src = (typeof TALLER_FOTOS)[number]["src"];

const EN_FOTO: Record<Src, { alt: string; caption: string }> = {
  "/taller/torno-eje-fresadora.jpg": {
    alt: "A shaft being made on the lathe at the Dynatech shop; the milling machine is in the background",
    caption: "Shaft fabrication.",
  },
  "/taller/torno-pieza-larga-polipasto.jpg": {
    alt: "A long hydraulic cylinder mounted on the lathe, held with a hoist at the Dynatech shop",
    caption: "For long parts we use the hoist.",
  },
};

const EN_VIDEO = {
  "/taller/torno-eje-video.mp4": {
    label: "Real shop video: hydraulic cylinder on the lathe",
    caption: "Real work, recorded in the shop.",
  },
  "/taller/cilindro-hidraulico-fabricado-video.mp4": {
    label: "Real shop video: hydraulic cylinder fabricated on the lathe",
    caption: "Hydraulic cylinder fabricated in our shop.",
  },
} as const;

export function TallerGallery({ video = true, omitir = [], locale = "es" }: { video?: boolean; /** Fotos que ya están en el hero de la página. */ omitir?: Src[]; locale?: "es" | "en" }) {
  const english = locale === "en";
  return (
    <div className={`taller-gallery ${TALLER_FOTOS.length - omitir.length + (video ? TALLER_VIDEOS.length : 0) >= 4 ? "cols-4" : ""}`}>
      {TALLER_FOTOS.filter((f) => !omitir.includes(f.src)).map((f) => (
        <figure key={f.src}>
          <div className="taller-gallery-frame">
            <Image src={f.src} alt={english ? EN_FOTO[f.src].alt : f.alt} width={f.width} height={f.height} sizes="(max-width: 767px) 100vw, 33vw" className="h-full w-full object-cover" />
            <span className="img-note is-real">{english ? "Real photo · Dynatech shop" : "Foto real · taller Dynatech"}</span>
          </div>
          <figcaption>{english ? EN_FOTO[f.src].caption : f.caption}</figcaption>
        </figure>
      ))}
      {video && TALLER_VIDEOS.map((v) => (
        <figure key={v.src}>
          <div className="taller-gallery-frame">
            <video
              src={v.src}
              poster={v.poster}
              controls
              playsInline
              muted
              preload="none"
              width={480}
              height={848}
              className="h-full w-full object-cover"
              aria-label={english ? EN_VIDEO[v.src].label : v.label}
            />
            <span className="img-note is-real is-top">{english ? "Real video · Dynatech shop" : "Video real · taller Dynatech"}</span>
          </div>
          <figcaption>{english ? EN_VIDEO[v.src].caption : v.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
