"use client";

import { useId, useState } from "react";
import { ArrowRight, ScanSearch, Type } from "lucide-react";
import { CONTACT, emailHref } from "@/lib/constants";
import { quoteBridgeHref } from "@/lib/quote";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

const FOTO_HREF = quoteBridgeHref({ svc: "foto" });
const CODIGO_HREF = quoteBridgeHref({ item: "Código o referencia" });
const WHATSAPP_DIRECTO = `https://wa.me/${CONTACT.whatsapp}`;

export function QuoteRapida() {
  const inputId = useId();
  const [codigoAbierto, setCodigoAbierto] = useState(false);
  const [codigo, setCodigo] = useState("");

  const codigoHref = codigo.trim() ? quoteBridgeHref({ item: codigo.trim() }) : CODIGO_HREF;

  return (
    <section className="hc-quote" aria-labelledby="cotizacion-rapida" data-fab-hide="">
      <div className="container-max hc-quote-grid">
        <div className="hc-quote-copy" data-hc-reveal="">
          <p className="hc-kicker">Cotiza ahora</p>
          <h2 id="cotizacion-rapida">Cotización rápida en 1 paso</h2>
          <p>Elige cómo nos envías lo que necesitas. Te respondemos con la cotización por WhatsApp o correo.</p>
        </div>
        <div className="hc-quote-card" data-hc-reveal="">
          <div className="hc-quote-head">
            <p>Por WhatsApp</p>
            <span>1 paso</span>
          </div>
          <a href={FOTO_HREF} target="_blank" rel="noopener" className="hc-quote-step">
            <span className="hc-quote-ico" aria-hidden="true"><ScanSearch className="h-4 w-4" /></span>
            <span>
              <b>Foto de la placa</b>
              <small>Toma una foto de la placa del equipo</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </a>
          <button type="button" className="hc-quote-step" onClick={() => setCodigoAbierto(true)} aria-expanded={codigoAbierto} aria-controls={inputId}>
            <span className="hc-quote-ico" aria-hidden="true"><Type className="h-4 w-4" /></span>
            <span>
              <b>Código</b>
              <small>Escribe el código o la referencia</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </button>
          {codigoAbierto && (
            <div className="hc-quote-code">
              <label htmlFor={inputId}>Código o referencia</label>
              <div>
                <input
                  id={inputId}
                  name="codigo"
                  value={codigo}
                  onChange={(event) => setCodigo(event.target.value)}
                  autoComplete="off"
                  placeholder="Ej. el código de la placa"
                />
                <a href={codigoHref} target="_blank" rel="noopener" className="hc-quote-code-go">
                  Cotizar
                </a>
              </div>
            </div>
          )}
          <a href={WHATSAPP_DIRECTO} target="_blank" rel="noopener" className="hc-quote-step">
            <span className="hc-quote-ico is-wa" aria-hidden="true"><WhatsAppIcon className="h-4 w-4" /></span>
            <span>
              <b>WhatsApp 809-284-4336</b>
              <small>Te respondemos con tu cotización</small>
            </span>
            <ArrowRight className="hc-quote-arr h-4 w-4" aria-hidden="true" />
          </a>
          <a href={quoteBridgeHref()} target="_blank" rel="noopener" className="hc-quote-go">
            <WhatsAppIcon className="h-5 w-5" />
            Cotizar por WhatsApp
          </a>
          <p className="hc-quote-mail">
            o por correo:{" "}
            <a href={emailHref()}>{CONTACT.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
