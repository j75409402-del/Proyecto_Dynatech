import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, ScanSearch, Wrench } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappGeneral } from "@/lib/whatsapp";
import { QuoteRapida } from "@/components/home/QuoteRapida";
import { HomeMotion } from "@/components/home/HomeMotion";

export function HomeCorporate() {
  return (
    <div className="home-corp">
      <HomeMotion />
      <section className="hc-hero" aria-labelledby="home-hero-title">
        <div className="container-max hc-hero-grid">
          <div className="hc-hero-copy">
            <p className="hc-kicker"><i aria-hidden="true" />Suministros industriales · Santo Domingo</p>
            <h1 id="home-hero-title">
              Cilindros neumáticos y <em>suministros industriales</em> en Santo Domingo
            </h1>
            <p className="hc-lead">Fabricamos y reparamos cilindros neumáticos e hidráulicos. Cotiza rápido por foto o código.</p>
            <div className="hc-hero-ctas" data-fab-hide="">
              <a href={whatsappGeneral()} target="_blank" rel="noopener" className="hc-btn hc-btn-red">
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                WhatsApp {CONTACT.phone}
              </a>
              <Link href="/contacto" className="hc-btn hc-btn-line">
                Enviar solicitud
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hc-stage" aria-hidden="false">
            <div className="hc-panel">
              <span className="hc-corner hc-c1" />
              <span className="hc-corner hc-c2" />
              <span className="hc-corner hc-c3" />
              <span className="hc-corner hc-c4" />
              <p className="hc-stage-tag">DYNATECH / NEUMÁTICA INDUSTRIAL</p>
              <div className="hc-badge">
                <p>Línea principal</p>
                <b>Cilindro neumático ISO</b>
                <span>Fabricación · Reparación · Reconstrucción</span>
              </div>
              <Image
                src="/images/home/cilindro_iso.webp"
                alt="Cilindro neumático ISO"
                width={900}
                height={428}
                priority
                fetchPriority="high"
                quality={85}
                className="hc-iso"
                sizes="(max-width: 767px) 86vw, 470px"
              />
              <Image
                src="/images/home/valvula.webp"
                alt="Electroválvula neumática"
                width={640}
                height={489}
                className="hc-val"
                sizes="(max-width: 767px) 34vw, 190px"
              />
              <Image
                src="/images/home/fittings.webp"
                alt="Fittings neumáticos"
                width={640}
                height={498}
                className="hc-fit"
                sizes="(max-width: 767px) 34vw, 190px"
              />
              <span className="hc-lbl hc-lbl-fit">Fittings</span>
              <span className="hc-lbl hc-lbl-val">Electroválvula</span>
            </div>
          </div>
        </div>
      </section>

      <QuoteRapida />

      <section className="hc-lines" id="nuestras-lineas" aria-labelledby="nuestras-lineas-titulo">
        <div className="container-max">
          <div className="hc-lines-head" data-hc-reveal="">
            <h2 id="nuestras-lineas-titulo">
              Nuestras líneas
              <span>Todo lo que tu planta necesita, en un solo proveedor</span>
            </h2>
            <a href="#todas-las-lineas" className="hc-more">Ver todas las líneas <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>

          <div className="hc-bento">
            <Link href="/cilindros-neumaticos" className="hc-card hc-card-big" data-hc-reveal="">
              <span className="hc-pill">Prioridad · Taller propio</span>
              <h3>Cilindros neumáticos</h3>
              <p>Estándar, fabricación a medida, reparación y reconstrucción.</p>
              <span className="hc-big-imgs">
                <Image src="/images/home/cilindro_iso.webp" alt="" width={900} height={428} className="hc-big-a" sizes="196px" />
                <Image src="/images/home/valvula.webp" alt="" width={640} height={489} className="hc-big-b" sizes="84px" />
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href="/neumatica" className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/manguera_azul.webp" alt="" width={520} height={349} sizes="70px" />
                <Image src="/images/home/fittings.webp" alt="" width={640} height={498} sizes="70px" />
              </span>
              <span className="hc-card-tx">
                <h3>Neumática</h3>
                <p>Mangueras, fittings, válvulas y electroválvulas.</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href="/sensores" className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/inductivo.webp" alt="" width={480} height={200} sizes="70px" />
                <Image src="/images/home/capacitivo.webp" alt="" width={419} height={260} sizes="56px" />
              </span>
              <span className="hc-card-tx">
                <h3>Sensores y fotoceldas</h3>
                <p>Inductivos, capacitivos y fotoceldas.</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href="/control-electrico" className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/breaker.webp" alt="" width={359} height={420} sizes="56px" />
                <Image src="/images/home/contactor.webp" alt="" width={386} height={420} sizes="56px" />
              </span>
              <span className="hc-card-tx">
                <h3>Control eléctrico</h3>
                <p>Breakers DIN, contactores y relés.</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <Link href="/resistencias-electricas" className="hc-card hc-card-sm" data-hc-reveal="">
              <span className="hc-thumbs">
                <Image src="/images/home/banda_mica.webp" alt="" width={420} height={418} sizes="70px" />
                <Image src="/images/home/cartucho.webp" alt="" width={420} height={405} sizes="48px" />
              </span>
              <span className="hc-card-tx">
                <h3>Resistencias eléctricas</h3>
                <p>De banda, cartucho, inmersión y más.</p>
              </span>
              <span className="hc-go" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
            </Link>

            <div className="hc-card hc-card-wide" data-hc-reveal="">
              <span className="hc-wide-im">
                <Image src="/images/home/manometro.webp" alt="" width={277} height={360} sizes="64px" />
              </span>
              <span className="hc-card-tx">
                <h3>Instrumentación</h3>
                <p>Manómetros, transmisores, termocuplas y controladores de temperatura.</p>
              </span>
              <span className="hc-tags">
                <span>Manómetros</span>
                <span>Transmisores</span>
                <span>Termocuplas</span>
              </span>
              <Link href="/instrumentacion" className="hc-wide-link">
                Cotizar instrumentación
                <ArrowRight className="hc-wide-arr h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hc-trust" aria-label="Datos de Dynatech">
        <div className="container-max hc-trust-grid" data-hc-reveal="">
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><MapPin className="h-5 w-5" /></span>
            <div>
              <b>Santo Domingo, RD</b>
              <span>Atención a plantas e industrias</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><Wrench className="h-5 w-5" /></span>
            <div>
              <b>Taller propio de torno y fresadora</b>
              <span>Fabricación, reparación y mecanizado</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><ScanSearch className="h-5 w-5" /></span>
            <div>
              <b>Cotización por foto o código</b>
              <span>Por WhatsApp o correo</span>
            </div>
          </div>
          <div className="hc-trust-item">
            <span className="hc-trust-ico" aria-hidden="true"><Mail className="h-5 w-5" /></span>
            <div>
              <b><a href={emailHref()}>{CONTACT.email}</a></b>
              <span>Envíanos tu lista o el código</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
