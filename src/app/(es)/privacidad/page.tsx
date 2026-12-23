import type { Metadata } from "next";
import { commercialMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";
import { CONTACT, SITE, emailHref } from "@/lib/constants";

export const metadata: Metadata = commercialMetadata("Política de privacidad", "Cómo Dynatech Ingeniería SRL recopila, usa y protege los datos que compartes en este sitio.", "/privacidad");

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Política de privacidad"
      updated="diciembre 2026"
      intro={`Este es un documento de referencia general — si tu empresa requiere una versión revisada por asesoría legal, contáctanos y la actualizamos. En Dynatech Ingeniería SRL ("Dynatech", "nosotros") respetamos la privacidad de quienes visitan ${SITE.url} y usan nuestros formularios de cotización y contacto.`}
      sections={[
        {
          heading: "Qué información recopilamos",
          body: (
            <p>
              Cuando completas el formulario de cotización, el formulario de contacto o nos
              escribes por WhatsApp, recopilamos los datos que nos proporcionas voluntariamente:
              nombre, empresa, RNC, correo electrónico, teléfono, ciudad, el detalle del trabajo
              que necesitas y los archivos que adjuntes (planos o fotos), que usamos solo para
              cotizar. No solicitamos ni almacenamos datos de tarjetas de
              pago ni información financiera a través del sitio.
            </p>
          ),
        },
        {
          heading: "Para qué usamos tus datos",
          body: (
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Responder tu solicitud de cotización o consulta.</li>
              <li>Coordinar entregas y facturación de pedidos confirmados.</li>
              <li>Contactarte sobre el estado de tu solicitud (por correo o WhatsApp).</li>
              <li>Mejorar nuestro servicio al cliente.</li>
            </ul>
          ),
        },
        {
          heading: "Con quién compartimos tu información",
          body: (
            <p>
              No vendemos ni alquilamos tus datos a terceros. Solo los compartimos cuando es
              necesario para cumplir tu solicitud (por ejemplo, con transportistas para
              coordinar una entrega) o cuando la ley nos lo requiere.
            </p>
          ),
        },
        {
          heading: "Cuánto tiempo conservamos tus datos",
          body: (
            <p>
              Conservamos la información de cotizaciones y pedidos mientras exista una relación
              comercial activa o mientras sea necesario por motivos contables/fiscales. Puedes
              solicitar la eliminación de tus datos de contacto en cualquier momento, salvo la
              información que estemos legalmente obligados a conservar.
            </p>
          ),
        },
        {
          heading: "Tus derechos",
          body: (
            <p>
              Puedes solicitarnos en cualquier momento acceder, corregir o eliminar tus datos
              personales escribiéndonos a{" "}
              <a href={emailHref()} className="text-signal hover:underline">
                {CONTACT.email}
              </a>
              .
            </p>
          ),
        },
        {
          heading: "Cookies y analítica",
          body: (
            <p>
              Usamos Umami Cloud para medir visitas, páginas consultadas y acciones como
              clics en WhatsApp, teléfono, correo o solicitudes enviadas. Esta medición no usa
              cookies de analítica ni seguimiento entre sitios.               No enviamos nombres, correos,
              teléfonos, mensajes, adjuntos ni contenidos de formularios al panel.
              También usamos Google Analytics, de Google, para saber cuántas personas visitan el sitio y cuántas nos escriben por WhatsApp o correo. No recogemos tu nombre, tu teléfono ni lo que escribes en los mensajes. Si rechazas la analítica o tu navegador tiene activado «no rastrear», no se envía nada.
              El clic que abre la cotización por WhatsApp también puede guardarse en nuestra
              base: la página de origen, la campaña (utm_source, utm_medium y utm_campaign),
              la página de referencia sin parámetros y los primeros caracteres del navegador.
              No guardamos la dirección IP, el mensaje de WhatsApp ni datos de contacto.
              Si activamos Vercel Web Analytics, cuenta las páginas vistas y el evento
              whatsapp_click con la misma regla: sin cookies de analítica y sin datos personales.
              Umami procesa datos técnicos de navegación para ofrecer estadísticas; el servicio
              está alojado en Estados Unidos y este plan conserva las estadísticas durante seis meses.
              Vercel también procesa esa medición en Estados Unidos cuando el panel está activo.
              No activamos publicidad ni grabaciones de sesiones. Respetamos la señal
              «No rastrear» del navegador y el rechazo de analítica guardado anteriormente.
              Las cookies técnicas necesarias para el funcionamiento son independientes.
              Puedes consultar la <a href="https://umami.is/privacy" className="text-signal hover:underline">política de privacidad de Umami</a>.
            </p>
          ),
        },
        {
          heading: "Cambios a esta política",
          body: (
            <p>
              Podemos actualizar esta política ocasionalmente. La fecha de &quot;última
              actualización&quot; al inicio de esta página refleja la versión vigente.
            </p>
          ),
        },
      ]}
    />
  );
}
