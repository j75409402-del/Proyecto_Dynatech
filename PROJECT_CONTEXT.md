> **CPU de Cloudflare Workers, 23-dic-2026 (PR, sin publicar):** las páginas públicas volvían a renderizarse en cada visita porque el layout leía `headers()` para el idioma. En el plan Free eso supera el límite de CPU (error 1102). El español vive en `src/app/(es)/` y el inglés en `src/app/en/`, cada uno con su layout raíz y sin `headers()`. Las URL no cambian. `/cotizacion`, `/correo`, `/admin` y las APIs siguen dinámicas. NO VERIFICADO en producción hasta el deploy.
> **Portada en inglés, 19-dic-2026 (PR, sin publicar):** `/en` deja el carrusel y copia la portada corporativa en español: header, interruptor ES|EN, hero, cotización en 1 paso, bento de líneas, taller de cilindros, complemento, zonas francas, 6 FAQ (JSON-LD FAQPage alineado) y cierre oscuro `#0F172A`. Los enlaces internos van a las rutas en inglés. Title y description de `/en` se alinean al patrón de `/`. El español de `/` no cambia. El único teléfono sigue siendo +1 (809) 284-4336. NO VERIFICADO en producción.
> **Portada, mitad inferior, 19-dic-2026 (PR, sin publicar):** debajo de la franja de confianza, la home en español deja de repetir las 5 líneas y pasa al mismo sistema blanco corporativo: tarjetas redondeadas del taller, complemento de hidráulicos y mecanizado, banda de zonas francas, 6 preguntas frecuentes (JSON-LD FAQPage alineado) y cierre oscuro de cotización. Title, description, canonical, sitemap, robots, `/en` y `/cotizacion` no cambian. El único teléfono sigue siendo +1 (809) 284-4336. NO VERIFICADO en producción.
> **Portada corporativa, 19-dic-2026 (PR, sin publicar):** la home en español pasa a la dirección visual aprobada por el dueño: fondo blanco con rejilla, hero partido, bloque «Cotización rápida en 1 paso», bento de líneas y franja de confianza. Title, description, canonical, JSON-LD, sitemap, robots, rutas y el flujo `/cotizacion` no cambian. Recortes en `public/images/home/`. El único teléfono sigue siendo +1 (809) 284-4336. `/en` conserva el carrusel. NO VERIFICADO en producción.
> **SEO Plan de Ataque 1, 18-dic-2026 (PR, sin publicar):** el H1 de `/cilindros-neumaticos` queda «Cilindros y botellas neumáticas en Santo Domingo», igual que el title; el cuerpo sigue nombrando la reparación y el hidráulico como complemento. `/`, `/cilindros-neumaticos` y `/sellos-y-componentes` enlazan a `/servicios` con el ancla «reparación de cilindros neumáticos». El title de `/servicios` y un H2 dicen «reparación y reconstrucción de cilindros neumáticos» en Santo Domingo, República Dominicana. Title de `/valvulas-neumaticas`: «Válvulas neumáticas y electroválvulas en Santo Domingo · Dynatech». La meta description de `/sensores` dice «en Santo Domingo». Titles más cortos en `/`, `/aplicaciones` y `/nosotros`. `lastmod` en español del sitemap: 2026-12-17. `/reparacion-cilindros-neumaticos` sigue redirigiendo a `/servicios`. Sin CNC, sin gabinetes, sin precios. NO VERIFICADO en producción.
> **Teléfono único, 18-dic-2026 (PR, sin publicar):** el único número público es +1 (809) 284-4336, para llamadas (`tel:+18092844336`) y para WhatsApp (`wa.me/18092844336`). Se muestra una vez como «Teléfono y WhatsApp». El JSON-LD `telephone` usa ese número y el `contactPoint` lleva el mismo teléfono y la URL de WhatsApp. `generate_lead` cuenta el `tel:` como `phone` y el enlace de WhatsApp como `whatsapp`. Correo `cotizaciones.dynatech@outlook.com` y horario (lun–vie 8:00 AM–4:00 PM, sábado 8:00 AM–12:00 PM) no cambian. NO VERIFICADO en producción.
> **SEO de líneas, 18-dic-2026 (PR, sin publicar):** títulos, descripciones, FAQ y JSON-LD de las páginas de línea, con las consultas de Search Console (neumática y sensores primero). La frase visible pide cotizar con código o foto de la etiqueta por WhatsApp o correo, desde Santo Domingo. No se creó `/reparacion-cilindros-neumaticos`: esa URL ya responde 308 a `/servicios` y la redirección se conserva. La reparación queda más clara en `/servicios` y `/cilindros-neumaticos`. Sin CNC, sin gabinetes, sin precios y sin marcas nuevas. NO VERIFICADO en producción.
> **Menú, 18-dic-2026 (PR, sin publicar):** Instrumentación entra en la barra principal, justo después de Sensores (`/instrumentacion`; inglés «Instrumentation» → `/en/instrumentation`). El orden queda: cilindros, Neumática, Sensores, Instrumentación, Control eléctrico, Resistencias eléctricas y Mecanizado de piezas. Sale de «Otras líneas» y del menú móvil de otras páginas, para no repetirse. Cilindros sigue primero y Mecanizado de piezas al final. Sin CNC ni marcas. NO VERIFICADO en producción.
> **Correo comercial, 17-dic-2026 (PR, sin publicar):** el correo público es `cotizaciones.dynatech@outlook.com` (`CONTACT.email` en `src/lib/constants.ts`). Lo usan el pie, contacto, nosotros, las páginas legales, el inglés (`/en`), el JSON-LD, `/correo` (mailto) y el panel «Cotizar por correo». Ese cambio no tocó los teléfonos; desde el 18-dic-2026 hay un solo número público (ver la nota de arriba). `NEXT_PUBLIC_CONTACT_EMAIL` no está definida en Vercel, así que se publica el valor por defecto. `LEAD_NOTIFY_EMAIL` sigue en Vercel y no se tocó: hay que confirmar que apunte a este buzón. NO VERIFICADO en producción.
> **Menú, 14-dic-2026 (PR, sin publicar):** «Mecanizado de piezas» entra en Líneas, después de resistencias, y apunta a `/mecanizado` (inglés: «Parts machining» → `/en/industrial-machine-shop`). El H1 de esa página sigue siendo «Taller industrial». Salen del menú «Válvulas neumáticas» (siguen en `/neumatica`) y «Sellos y componentes» (siguen en `/cilindros-neumaticos`). Las URL no se borran. Sin CNC. NO VERIFICADO en producción.
> **Barra, 14-dic-2026 (PR, sin publicar):** la barra principal (escritorio, lista móvil de la portada y menú) enlaza, en este orden, cilindros, Neumática (`/neumatica`, en inglés «Pneumatics» → `/en/pneumatics`), Sensores, Control eléctrico y Resistencias eléctricas. Sensores no cambia. Instrumentación sigue fuera de esa barra (`/instrumentacion`, «Otras líneas» y pie). NO VERIFICADO en producción.
> **Inglés y sitelinks, 14-dic-2026 (PR, sin publicar):** la barra de #31 se conserva en español. En inglés, las mismas cuatro líneas y el mismo orden, con el interruptor ES|EN en esa barra (escritorio y móvil). `/en/catalog` responde 301 a `/en` y sale del sitemap y del mapa hreflang. El H1 del taller en inglés es «Industrial machine shop». NO VERIFICADO en producción.
> **Sitelinks, 14-dic-2026 (PR, sin publicar):** la barra principal y la portada enlazan, en este orden, fabricación y reparación de cilindros neumáticos e hidráulicos (`/cilindros-neumaticos`), Sensores, Control eléctrico y Resistencias eléctricas. Esos textos coinciden con el `<title>` y el H1. `/catalogo` responde 301 a `/` y sale del sitemap. `/mecanizado` sigue: es el taller industrial (torno y fresadora); el H1 ya no dice «Mecanizado de piezas». Nosotros, Contacto, instrumentación, neumática y `/servicios` siguen publicados, fuera de la barra principal. `SiteNavigationElement` repite esas cuatro líneas; Google no garantiza los sitelinks. NO VERIFICADO en producción.
> **Inglés, 11-dic-2026 (PR, sin publicar):** páginas públicas en `/en` con slugs en inglés (`/en/pneumatic-cylinders`, `/en/pneumatics`, `/en/electrical-control`, `/en/sensors`, `/en/instrumentation`, `/en/electric-heating-elements`, `/en/services`, `/en/hydraulic-cylinders`, `/en/industrial-machine-shop`, `/en/contact` y el resto de páginas públicas). El español sigue en las mismas URLs. Interruptor ES | EN en el header. hreflang `es-DO`, `en` y `x-default` (español). `html lang` según el idioma. Los CTA de cotización siguen pasando por `/cotizacion` (`lang=en` solo cambia el mensaje de WhatsApp). Sin marcas, sin CNC y sin gabinetes en inglés. NO VERIFICADO en producción.
> **Teléfonos, 8-dic-2026 (superado el 18-dic-2026):** el +1 (809) 284-4336 queda solo para WhatsApp (`wa.me`, texto «Solo WhatsApp (mensajes, no llamadas)») y ya no tiene `tel:`. Las llamadas van al +1 (809) 854-2800 (`Llamadas:`, `tel:`). El JSON-LD `telephone` es el de llamadas; WhatsApp va como `contactPoint` con `wa.me`. `generate_lead` sigue en clics de WhatsApp y ahora también en la llamada. NO VERIFICADO en producción.
> **Portada y pie, 7-dic-2026:** el subtítulo «Cilindros neumáticos» del H1 del carrusel solo aparece en la diapositiva de cilindros. En las otras queda el H1 «Proveedor industrial en República Dominicana», el título y el texto de esa línea, y el botón «Cotizar por WhatsApp» (ya era genérico). «Cómo cotizar / Empieza con una foto» (portada y `/cilindros-neumaticos`) usa el mismo fondo `#0B0D10` del pie, sin raya entre ambos. El logo del pie es el oficial en claro, sin placa blanca; el del header no cambia. NO VERIFICADO en producción.
> **Carrusel de la portada, 5-dic-2026:** el avance automático se detenía con el puntero o el foco sobre el bloque y el botón seguía diciendo «Pausar». Ahora solo lo frenan ese botón y `prefers-reduced-motion`. Las seis fotos se reexportaron más grandes, la misma toma y sin texto: 1280→2560, cilindros 1536→3072 y resistencias 512→2048. y `next/image` usa calidad 85 y el ancho real de la columna de la foto. Textos, líneas y enlaces sin cambio. NO VERIFICADO en producción.
> **Portada, 3-dic-2026 (PR, sin publicar):** carrusel a todo el ancho con las seis líneas (neumática, control eléctrico, sensores, instrumentación, resistencias eléctricas y cilindros neumáticos). Debajo, fabricación, reparación y reconstrucción de cilindros. Un solo H1: proveedor industrial en República Dominicana y cilindros neumáticos. Title y meta description de `/` no cambian. El botón general sigue en `whatsappGeneral()` y el de cilindros en `whatsappCylinderService()`. NO VERIFICADO en producción.
> **Envíos nacionales, 3-dic-2026 (PR, sin publicar):** el dueño confirmó que Dynatech envía a toda República Dominicana. Se muestra «Enviamos a toda República Dominicana» en la portada (bajo el botón de cotizar), en la franja de las páginas de servicio y de línea, en el pie junto a la dirección de Santo Domingo y en /contacto. La FAQ «¿Hacen envíos fuera de Santo Domingo?» responde que sí, a todo el país, y pide coordinar por WhatsApp. El JSON-LD de Organization, LocalBusiness y Service usa `areaServed` como Country «República Dominicana» con identificador DO; la dirección de Santo Domingo no cambia. Sin plazos, costos, transportistas ni envíos gratis. Title y meta description de `/cilindros-neumaticos` y `/mecanizado` no cambian. NO VERIFICADO en producción.
> **Sin promesa de prueba, 3-dic-2026 (PR, sin publicar):** salieron del sitio las frases que prometían una prueba antes de entregar. La tarjeta relacionada de cilindros hidráulicos usa la foto `public/products/cilindro-hidraulico.webp` (alt «Cilindro hidráulico de doble efecto»). En «Otros servicios del taller», la reparación usa `public/cilindros/taller-reparando.jpg`.
> **Embarcaciones, 3-dic-2026 (PR, sin publicar):** `/cilindros-neumaticos` suma la sección «Reparación de cilindros neumáticos para embarcaciones» (texto del dueño, palabra por palabra) y la misma frase en la FAQ. El botón «Cotizar por WhatsApp» usa `whatsappService("neumatico-reparar", "Cilindro neumático de embarcación")`: pasa por `/cotizacion` y el clic sigue midiendo `generate_lead`. Title y meta description de la página no cambian. NO VERIFICADO en producción.
> **GA4 y metadatos, 3-dic-2026 (PR, sin publicar):** la etiqueta `G-9JET3799ZE` vuelve a cargarse en cada página (`ga4-bootstrap` + `gtag/js`). Mide `page_view` sin query y `generate_lead` (`method` `whatsapp` o `email`, `page_path`) en clics de WhatsApp, del teléfono +1 809 284 4336, de `/cotizacion`, del mailto de ventas, de `/correo` y de Gmail/Outlook a ese buzón. No envía si el navegador pide no rastrear, si ya se rechazó la analítica, o en `/admin`. Umami no cambia. Títulos y descripciones nuevos solo en `/cilindros-neumaticos` y `/mecanizado`. En `/privacidad`, junto a Umami, se dice que Google Analytics mide visitas y contactos por WhatsApp o correo, sin nombre, teléfono ni texto del mensaje, y que con «no rastrear» o rechazo no se envía nada (la fecha de la página pasa a diciembre 2026). NO VERIFICADO en producción.
> **Gabinetes eléctricos, 12-nov-2026:** el dueño confirmó que Dynatech ya no ofrece gabinetes eléctricos ni cajas eléctricas. Salieron de `soluciones.ts` (menú, catálogo, formulario, aplicaciones, portada y sitemap). `/gabinetes-electricos` responde 301 a `/control-electrico`. Las fotos de `public/` no se borraron. El sitemap queda en 19 URL. `robots.ts` no cambia y no hay `llms.txt`.
> **Indexación, 4-nov-2026:** sitemap con `lastModified` y las páginas públicas reales (20 URL, host `https://www.dynatech.com.do`). Fuera del sitemap y con `noindex`: `/garantias` y `/devoluciones` (borrador legal corto). `/catalogo` se queda: tablero de familias con descripción y cotización. `metadataBase` fijo y canonical propio en cada página. Títulos y descripciones nuevos en cilindros neumáticos, hidráulicos, sensores y mecanizado. La portada y el pie enlazan cada línea con ancla descriptiva. `robots.ts` no cambia.
> **Espacio y cabeceras, 2-nov-2026:** menos relleno vertical entre secciones y fondos alternos blanco / gris. Cabeceras de seguridad en `next.config.mjs`. Las APIs públicas limitan tamaño y campos. `/api/keepalive` exige `CRON_SECRET`. Next.js quedó en 16.4.4. RLS ya estaba activo en las tablas públicas de Supabase.
> **Datos confirmados, 2-nov-2026:** bloque «Reparar o cambiar» en cilindros hidráulicos (vástago recuperado o nuevo, cilindros listos, prueba de funcionamiento antes de la entrega). Electroválvulas 3/2, 5/2 y 5/3 con bobinas 24 VDC y 110 VAC. Kits de sellos de 32 a 100 mm. FAQ de equivalentes Festo/SMC. Bloque corto de zonas francas en la portada. Tipos de cilindro neumático y frase de compra en Santo Domingo. Fotoeléctricos para líneas de producción. Encabezado MCCB sin rango de amperaje. Enlace de termocuplas J/K y RTD PT100 desde instrumentación.
> **Origen del correo, 2-nov-2026:** `/correo` arma el mailto con asunto `Cotización – <página> (web)` y cuerpo `Hola, vengo de la página de <página> en dynatech.com.do y quiero cotizar:`. La página sale de `from` (el clic) o del referer. El aviso del formulario de contacto usa el mismo asunto con la página de origen. WhatsApp no cambia. El JSON de `/api/contacto` tampoco.
> **Grillas con foto, 2-nov-2026:** `/sensores` muestra los sensores más comunes en tarjetas con foto propia (inductivo, capacitivo, difuso, barrera, retrorreflectivo, fibra, final de carrera, ultrasónico, magnético de cilindro, presión y temperatura). `/breakers` muestra riel DIN de 1, 2 y 3 polos, MCCB y panel, cada uno con su foto. Las fotos están en `public/grid/`, sin marcas, y cada archivo se usa una sola vez.
> **Breakers, sensores y resistencias, 2-nov-2026:** nueva página `/breakers` (riel DIN, MCCB y panel, cualquier número de polos y amperaje; Schneider Electric, ABB, Siemens y Eaton). Sensores: M8 a M30, PNP/NPN, NO/NC, conector M12, y fotoeléctricos difusos, de barrera, retrorreflectivos y de fibra óptica; Omron, Sick, Autonics, Banner y Pepperl+Fuchs. Resistencias de cartucho, banda y tubulares; a la medida se consiguen o se mandan a fabricar; termocuplas J y K y RTD PT100. Junto a cada marca: «suministramos productos originales por código». Plazo exacto, sin origen. No se tocó el menú.
> **Líneas industriales, 2-nov-2026:** control eléctrico, gabinetes, sensores, instrumentación, resistencias, válvulas, cilindros, sellos, hidráulicos y mecanizado usan el mismo tipo de texto que /neumatica: suplidor en República Dominicana, lista de lo que ya está en el catálogo, FAQ y plazo sin cifras. No hay línea de materiales industriales en el sitio. En la portada, los cilindros neumáticos van primero en el título, la descripción y el JSON-LD. El H1 sigue siendo «Suministro industrial».
> **Página /neumatica, 2-nov-2026:** el texto responde a «proveedor de neumática en República Dominicana». Nombra piezas originales Festo y SMC por código, el taller (neumáticos e hidráulicos, torno y fresadora) y el alcance de solo suministro. El plazo no lleva cifras ni país de origen: existencia inmediata o importación, confirmada en la cotización. Sin año de fundación y sin «distribuidor autorizado». Catálogo, botones de WhatsApp y enlaces internos se mantienen.
> **Rediseño visual, 2-nov-2026 (rama `feat/rediseno-premium`, sin publicar):** misma oferta, mismas rutas y el mismo flujo `/cotizacion`. Tipografía Barlow + IBM Plex, paleta grafito/acero con el rojo de marca. Portada: titular «Suministro industrial», luego las líneas y la grilla «Neumática industrial». Fotos de línea en `public/studio/` (sin marcas; una por tarjeta). El menú Productos se mantiene abierto 300 ms al salir y también abre con clic. El correo público se muestra con `emailHref()` (`/correo`). No cambia contratos de API, dirección ni horario. El aviso de leads (`LEAD_NOTIFY_EMAIL`) no se toca aquí.
> **Correo comercial, 2-nov-2026 (rama `fix/correo-contacto`, fusionada en `main` como PR #7):** el único correo de contacto público es `dynatechventas01@outlook.com` (`CONTACT.email`). Los enlaces del pie, contacto y páginas legales van a `/correo` (`<a>`, no `<Link>`). Esa ruta responde 307 al mailto con asunto `Cotización desde dynatech.com.do – …` y cuerpo `Enviado desde: <página>` más Empresa, Pieza/modelo y Cantidad. Si la visita se puede medir, `after()` inserta `whatsapp_clicks` con `channel=email` y no espera el resultado. El clic también envía `email_click` a Vercel Web Analytics. La migración `20261102052248_email_click_channel.sql` está en el repo y **no se aplicó**. No se leyeron ni se cambiaron secretos: hay que confirmar en Vercel que `NEXT_PUBLIC_CONTACT_EMAIL` no pise el valor por defecto y que `LEAD_NOTIFY_EMAIL` apunte a ese mismo buzón. Dirección y horario no cambian.

> **Medición de clics, 2-nov-2026 (rama `feat/p1-medicion-whatsapp`, sin publicar):** `/cotizacion` sigue respondiendo 307 a `wa.me/18092844336`. Si la visita se puede medir (no es bot, prefetch, DNT, GPC ni `nt=1`), `after()` inserta una fila en `whatsapp_clicks` y no espera el resultado. Tiempo límite 2 s. Si faltan `SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_URL` o `SUPABASE_SERVICE_ROLE_KEY`, no registra nada y la redirección sigue. No hay variable nueva. La migración `20261102042300_whatsapp_clicks.sql` está en el repo y **no se aplicó** a producción (`hkubisdxytxogadatlif`). `<Analytics />` envía el evento `whatsapp_click` en el clic del CTA; hay que activar Web Analytics en Vercel. No se guarda IP ni el mensaje.

> **Publicado 15-oct-2026:** PR #3 en producción (merge `12b3b92`, contenido de `fb914a9`): conversión por WhatsApp, atribución de Google Ads («Vengo de un anuncio de Google» con `utm_source=google` + `utm_medium=cpc`), segundo teléfono de llamadas y foto real recortada. `taller-cilindros-neumaticos.jpg` está retocada con IA (confirmado por el dueño): no usarla. Pendiente técnico: diagnóstico de errores del envío a Umami desde el servidor. Evidencia: `docs/ads-atribucion/EVIDENCIA.md`.
> **Segundo teléfono, 15-oct-2026 (superado el 18-dic-2026):** hubo un número aparte, solo para llamadas, junto al de WhatsApp en la barra, el menú, el pie, /contacto y /nosotros. Desde el 18-dic-2026 no se publica. Queda un solo número para llamar y para WhatsApp.
> **Atribución de Google Ads, 14-oct-2026 (rama `mejora/conversion-cotizacion-whatsapp`, pendiente de aprobación para publicar):** si la visita trae `utm_source=google` y `utm_medium=cpc`, `/cotizacion` añade «Vengo de un anuncio de Google» al mensaje de WhatsApp (también con la analítica rechazada, sin evento). El evento `quote_whatsapp_click` no cambia: conserva `service` y UTM. Ver `docs/WHATSAPP_COTIZACION.md`.
> **Conversión por necesidad, 14-oct-2026 (rama `mejora/conversion-cotizacion-whatsapp`, pendiente de aprobación):** CTA único «Cotizar por WhatsApp» en todo el sitio (se retiró el botón contiguo «WhatsApp» del encabezado, menú móvil, heros, cierres y experiencia 3D). `/cotizacion` acepta `svc` (reparar/fabricar neumático, hidráulico, mecanizado, componente, foto) con mensaje corto propio y propiedad `service` en Umami; el contrato anterior (`item`, `linea`, `tpl`, `from`, UTM) sigue igual. Portada: H1 de cilindros neumáticos e hidráulicos + mecanizado, accesos por necesidad, bloque «Taller», antes/después más arriba (sin rótulo de «foto real» hasta verificar su origen). Menú y pie agrupan «Taller» y «Componentes neumáticos». Ver `docs/WHATSAPP_COTIZACION.md`.
> **Cotización por WhatsApp, 4-oct-2026 (AP-004 aprobado por el dueño):** `/cotizacion` redirige a WhatsApp Business con mensaje precargado y mide `quote_whatsapp_click` (source_page, product, UTM) en Umami desde el servidor. El formulario por correo salió del flujo (`/cotizacion/correo` → 307 `/cotizacion`) y queda como legado. Ver `docs/WHATSAPP_COTIZACION.md`.

> **Oferta completa y catálogo, 15-oct-2026 (rama `mejora/web-oferta-completa`, pendiente de aprobación):** portada en dos bloques, «Fabricación, reparación y mecanizado» y «Suministro industrial» (neumática, control industrial, automatización, instrumentación, resistencias y termocuplas). `soluciones.ts` agrega `grupo`, `soloSuministro`, `GRUPOS_SUMINISTRO` y `SOLO_SUMINISTRO`: control, automatización e instrumentación son **solo suministro** (sin instalación, programación, mantenimiento, armado de tableros ni puesta en marcha), aviso visible. Nueva página **`/catalogo`** (no `/productos`: esa ruta está reservada por las redirecciones del catálogo de SKUs retirado) con categorías, imagen, descripción y botón «Cotizar» por categoría (`quoteHref(categoría, línea)`). Mecanizado: torno y fresadora (confirmado por el dueño), **no anunciar CNC**. `RevealObserver` desactivado: sin animación de entrada. Formulario de contacto: «¿Qué necesitas?» como lista que se guarda en `subject` (contrato de `/api/contacto` sin cambios). Enlaces de Ads, atribución, medición y visor 3D sin cambios.
> **Envío del clic de cotización a Umami, 15-oct-2026:** `/cotizacion` envía `quote_whatsapp_click` con `src/lib/quote-event.ts`: límite de 8 s (antes 3 s) dentro de `after()`, una línea de error `quote_event_send_failed` en los registros de Vercel por cada fallo y un solo reintento si la conexión no llegó a abrirse (sin duplicados). El evento y sus propiedades no cambian. Causa del clic perdido y conciliación en `docs/ads-atribucion/EVIDENCIA.md` §8.
> **Vistas previas sin analítica, 15-oct-2026:** en Vercel, `NEXT_PUBLIC_DISABLE_ANALYTICS=1` existe solo en el entorno Preview; deja vacío el ID de Umami al compilar (sin script en el navegador y sin evento de servidor en `/cotizacion`). Producción no la tiene. Las vistas previas compiladas antes de esa fecha siguen enviando. Evidencia: `docs/ads-atribucion/EVIDENCIA.md`.
> Analítica actual, 3-oct-2026: Umami Cloud Hobby gratuito, sin cookies de analítica ni aviso. ID público 4bbea860-f2e7-4268-9476-190563eeab0a. GA4 dejó de cargarse; cuenta conservada. Eventos manuales, sin query/hash ni datos de formularios, admin excluido, DNT y rechazo anterior respetados. Ver docs/SEO_CONVERSIONES.md.

> GA4 conectado por solicitud del propietario: G-9JET3799ZE, GoogleAnalytics.tsx con consentimiento opcional y eventos comerciales controlados. Ver docs/SEO_CONVERSIONES.md.

> **Layout y DESIGN.md, 25-dic-2026 (PR, sin publicar):** se añade `DESIGN.md` con tokens y reglas de layout (Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, Ant Design) alineados a `globals.css`. La barra de líneas recupera el padding de `.container-max`. El tablero de familias no recorta la segunda columna en 390 px. En `/cilindros-neumaticos` el H1 y el CTA van antes de la foto en móvil. En la portada móvil, «Nuestras líneas» sube y el bloque de cotización no repite el WhatsApp del hero. El header a 1024 px queda compacto. El rojo sigue siendo `#C70C1B`. NO VERIFICADO en producción.

# PROJECT_CONTEXT.md — Dynatech Web

> Prioridad comercial confirmada por el dueño, 2-oct-2026: cilindros neumáticos primero; cilindros hidráulicos y mecanizado como servicios complementarios. Mantener esa jerarquía en inicio, SEO, CTA y enlaces.

> SEO y captación, 2-oct-2026: páginas `/cilindros-hidraulicos` y `/mecanizado` basadas en oferta confirmada por el dueño; enlaces, sitemap de 18 URLs y opciones del formulario. Metadatos comerciales locales, LocalBusiness y eventos comerciales sin datos personales. Cambios locales probados, no publicados. El dueño no tiene cuenta GA4/GTM; hay que crearla para estadísticas persistentes. Ver `docs/SEO_CONVERSIONES.md`. Repositorio recuperado en `C:/Users/senm1/Dynatech/web-recuperada-20261002`, rama `mejora-captacion-20261002`, base `origin/main` en `73c0956`. Se preservaron los cambios previos del formulario y avisos de correo.

> Correo, 2-oct-2026: preparada la ruta `/cotizacion/correo` con el formulario existente; QuoteCTA enlaza allí conservando el contexto. Resend tiene el dominio verificado y las variables de producción guardadas en Vercel para el aviso de leads. Publicación y prueba real pendientes. APIs/webhooks mantienen su contrato; se añadió Reply-To validado y timeout en webhooks. Ver `docs/CORREO_SOLICITUDES.md`. El buzón público vigente es el del 17-dic-2026, arriba.

> Contexto para el agente de programación que continúe este proyecto.
> **Estado documentado: 1-oct-2026.** Commit de referencia: el último de `main` que incluya este archivo. El último commit de código antes de esta documentación es `00ba341`.
> Ver también: `HANDOFF.md` (resumen corto), `AUDITORIA_COMPLETA.md` (estado real y pendientes) y `docs/CLOUDFLARE.md` (hosting alternativo preparado).
> Convención: **NO VERIFICADO** = no se pudo comprobar desde el código ni desde las pruebas hechas.

---

## 1. Qué es Dynatech

**Dynatech Ingeniería SRL** es una empresa de Santo Domingo, República Dominicana (RNC 133-45350-9). Es un proveedor industrial B2B para empresas, fábricas y zonas francas. Todo se vende **bajo cotización**: no hay precios, carrito, checkout ni inventario público.

Líneas que presenta la web hoy:

1. Neumática
2. Control eléctrico
3. Sensores
4. Instrumentación
5. Resistencias eléctricas

Además, como **línea destacada**: fabricación, reparación y reconstrucción de **cilindros neumáticos** (cambio de sellos, kits de sellos, vástagos cromados, fabricación bajo muestra o plano, cilindros personalizados).

## 2. Objetivo comercial de la web

Generar **solicitudes de cotización**. Prioridad acordada con el dueño:

visibilidad de soluciones → confianza → contacto → solicitud de cotización → WhatsApp / email.

Cada página termina en un bloque de cotización (`QuoteCTA`) con botón al formulario `/cotizacion` y botón de WhatsApp.

## 3. Historia que debes conocer (no la repitas)

| Fecha | Commit | Qué pasó |
|---|---|---|
| hasta 8-sep-2026 | `6178629` | **Última versión con el catálogo de SKUs**: productos y categorías leídos de Supabase, buscador, filtros, fichas de producto, carrito de cotización (~150 redirecciones). |
| 30-sep-2026 | `75f0337` | Se **retiró el catálogo** y el sitio se enfocó solo en cilindros neumáticos (motivo: bajar el gasto de Supabase, que se había pasado del límite de egress). |
| 1-oct-2026 | `bbf24f1` | El dueño pidió presentar otra vez las **5 líneas industriales**, pero **sin** volver al catálogo de SKUs: una página por línea con subcategorías y botón de cotizar. Cilindros quedan como línea destacada. También se corrigieron pendientes de seguridad (ver auditoría). |
| 1-oct-2026 | `5703927` | El menú "Soluciones" pasó a llamarse "Productos". |
| 1-oct-2026 | `00ba341` | Se **preparó** (no se desplegó) el hosting en Cloudflare Workers como alternativa más barata a Vercel. |

- El catálogo viejo sigue en el historial de git: `git show 6178629:<ruta>`.
- **No restaures el catálogo de SKUs** sin pedido explícito del dueño.
- La rama remota `claude/dynatech-redesign-ptmqty` (`e1b9b52`) es un borrador viejo que **no compila**. Ignórala.

## 4. Stack

| Área | Tecnología |
|---|---|
| Framework | Next.js **16.3.8**, App Router, Turbopack |
| UI | React 19, TypeScript 5.9 (`strict`), alias `@/*` → `src/*` |
| Estilos | Tailwind CSS 3.4 + `src/app/globals.css` (clases `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.card`, `.eyebrow`, `.container-max`, `.section-pad`, `.grid-bg`) |
| Animación | framer-motion 12 (`Reveal`, `TiltCard`, `HeroScene`) |
| Formularios | react-hook-form + zod (validación en cliente y servidor) |
| Íconos | lucide-react + `WhatsAppIcon` propio |
| Backend | Route Handlers (`src/app/api/*`) + Server Actions (`src/app/admin/actions.ts`) |
| Datos | Supabase (Postgres + RLS + Auth + Storage). **Las páginas públicas no leen la base.** |
| Hosting en producción | **Vercel** (plan Pro, visto en el panel del dueño). Proyecto: `j75409402-dels-projects/proyecto-dynatech` |
| Hosting alternativo | Cloudflare Workers con `@opennextjs/cloudflare` 1.20.7: **preparado y probado en local, NO desplegado** |
| Lint | ESLint 9 + `eslint-config-next` 16.3.8 (`eslint.config.mjs`) |
| Fuentes | IBM Plex Sans + IBM Plex Mono (`next/font/google`) |
| Tests / CI / analítica | **No existen** |

## 5. Estructura del proyecto

```
src/
  middleware.ts               Protege /admin/* (antes proxy.ts; ver §11)
  app/
    (es)/layout.tsx           Layout raíz en español (sin headers(); si no, Cloudflare Free supera el CPU)
    en/layout.tsx             Layout raíz en inglés
    global-not-found.tsx      404 de URLs que no coinciden
    (es)/page.tsx             Home en español (la URL pública sigue en `/`)
    (es)/not-found.tsx        404 en español
    (es)/neumatica/  control-electrico/  sensores/  instrumentacion/  resistencias-electricas/
                              Páginas de línea (plantilla SolucionPage; neumatica agrega bloque de cilindros). URL pública sin `(es)`.
    cilindros-neumaticos/     Tipos de cilindro, fabricar vs reparar, qué necesitamos para cotizar
    servicios/                6 servicios de cilindros (anclas), antes/después, FAQ (+JSON-LD Service y FAQPage)
    sellos-y-componentes/     Kits de sellos, vástagos, componentes bajo medida
    nosotros/  contacto/  cotizacion/
    garantias/  devoluciones/  privacidad/  terminos/   (components/legal/LegalPage)
    robots.ts  sitemap.ts     sitemap estático (16 URLs)
    admin/                    layout (noindex), login, page (cotizaciones y mensajes), actions.ts
    api/cotizacion            POST → tabla quotes (+ webhook + correo opcional)
    api/contacto              POST → tabla contact_messages (+ webhook + correo opcional)
    api/upload-adjunto        POST JSON → devuelve URL firmada de subida a Storage
    api/keepalive             GET (cron) → lee 1 fila de site_settings
  components/
    layout/     Navbar (desplegable "Productos"), Footer, Breadcrumbs (+JSON-LD)
    home/       Hero, HomeSections
    soluciones/ SolucionPage (plantilla de las 5 líneas)
    cta/        QuoteCTA + quoteHref(item, tipo)
    forms/      QuoteForm, ContactForm
    motion/     Reveal, TiltCard, HeroScene
    ui/         Input, Textarea, Label, Accordion
    legal/      LegalPage
    icons/      WhatsAppIcon
  lib/
    constants.ts     SITE, CONTACT, SOCIAL, NAV          ← datos de empresa y menú (fuente única)
    soluciones.ts    SOLUCIONES (5 líneas, subcategorías, aplicaciones)  ← fuente única
    servicios.ts     SERVICIOS, COMPONENTES (cilindros), GRUPOS_DE_SOLICITUD, TIPOS_DE_SOLICITUD
    whatsapp.ts      whatsappLink, whatsappGeneral, whatsappCylinderService, whatsappSolucion, whatsappQuoteRequest
    adminAuth.ts / adminEmails.ts   Lista de correos autorizados del admin
    antispam.ts      Límite por IP, campo trampa, tiempo mínimo, control de origen
    notify.ts        Aviso de leads por correo (Resend, opcional)
    uploadAdjunto.ts Subida directa navegador → Supabase Storage
    leads.ts         Estados de cotización
    supabase/        client.ts (navegador), server.ts (createClient con cookies / createServiceClient), middleware.ts
  types/  database.types.ts (generado por Supabase CLI; incluye tablas del catálogo viejo), index.ts
supabase/   migrations/ (3), seed.sql, config.toml
public/     117 archivos (~12 MB); 11 en uso (ver §15)
cloudflare/ route-cache-incremental-cache.ts   (solo hosting Cloudflare)
custom-worker.ts, wrangler.jsonc, open-next.config.ts, public/_headers, .dev.vars.example   (solo Cloudflare)
vercel.json  cron diario de Vercel
docs/CLOUDFLARE.md
```

## 6. Rutas

| Ruta | Tipo | Contenido |
|---|---|---|
| `/` | estática | Home |
| `/neumatica`, `/control-electrico`, `/sensores`, `/instrumentacion`, `/resistencias-electricas` | estáticas | Páginas de línea |
| `/cilindros-neumaticos`, `/servicios`, `/sellos-y-componentes` | estáticas | Línea destacada de cilindros |
| `/nosotros`, `/contacto` | estáticas | |
| `/cotizacion` | dinámica | Redirige 307 a WhatsApp |
| `/garantias`, `/devoluciones`, `/privacidad`, `/terminos` | estáticas | Legales (borrador genérico, no revisado por abogado) |
| `/sitemap.xml`, `/robots.txt`, `/icon.png` | estáticas | |
| `/admin/login` | estática | Login (noindex) |
| `/admin` | dinámica | Cotizaciones y mensajes recibidos |
| `/api/cotizacion`, `/api/contacto`, `/api/upload-adjunto`, `/api/keepalive` | dinámicas | |

Ninguna página pública consulta Supabase al navegar.

## 7. Componentes principales

| Componente | Notas |
|---|---|
| `Navbar` | Sticky. Desde `lg` (1024 px): desplegable **"Productos"** (5 líneas + grupo «Taller y componentes»), Cilindros, Servicios, Nosotros, Contacto y un solo botón rojo «Cotizar por WhatsApp» (oct-2026). Debajo de 1024 px: menú hamburguesa con el mismo CTA arriba, luego «Taller» y «Componentes neumáticos». |
| `Footer` | Columnas Productos / Empresa / Ayuda / Contacto, RNC, Instagram, LinkedIn. |
| `Hero` | H1 "Soluciones industriales para empresas que no pueden detenerse" (sin `opacity:0` inicial, por LCP), foto del taller, chips "Cotizamos a partir de". |
| `SolucionPage` | Plantilla de línea: Hero (banner) → bloque destacado opcional → subcategorías → aplicaciones → otras líneas → QuoteCTA. JSON-LD Service. |
| `QuoteCTA` | Bloque oscuro de cierre. Props: `eyebrow`, `title`, `text`, `quoteItem`, `quoteTipo`, `whatsappHref`. |
| `QuoteForm` / `ContactForm` | Ver §9. |

## 8. Supabase

- Proyecto: `hkubisdxytxogadatlif` (`https://hkubisdxytxogadatlif.supabase.co`). Plan actual: **NO VERIFICADO** (el dueño pasó a un plan pago en sep-2026; si ya lo bajó a Free, no se sabe).

| Tabla | Uso | Estado verificado el 1-oct-2026 |
|---|---|---|
| `quotes` | Cotizaciones del formulario | **0 filas** (nunca entró una cotización por la web) |
| `contact_messages` | Formulario de contacto | 0 filas |
| `products` / `categories` / `product_variants` / `brands` | Catálogo viejo, **archivado**. No se muestra en la web. | 169 productos, 82 categorías |
| `site_settings` | Solo la lee el cron keepalive | existe |
| `whatsapp_clicks` | Clics de `/cotizacion` (`channel=whatsapp` por defecto) y de `/correo` (`channel=email`). Sin IP ni datos personales. RLS activo, sin lectura pública, `INSERT` solo para `service_role`. | Migraciones en el repo; **no aplicadas** a producción |

- **Storage:** bucket `cotizacion-adjuntos`, **público**, límite 10 MB, tipos PNG/JPEG/WEBP/PDF. Se creó por API y no está en las migraciones. Vacío al 1-oct.
- **Auth:** 1 usuario, `dynatechgerencia@outlook.com`. Los **registros públicos están ABIERTOS** (`disable_signup=false`). Lo tiene que cerrar el dueño en el panel de Supabase.
- **Desfase de esquema:** `products.internal_code` existe en la base y en `database.types.ts` pero no en las migraciones.

## 9. APIs y formularios

### `POST /api/cotizacion` (contrato sin cambios desde el catálogo)

```json
{ "company_name": "...", "contact_name": "...", "email": "...", "phone": "...",
  "rnc": "opcional", "city": "opcional",
  "items": [{ "sku": "", "name": "...", "quantity": 1, "notes": "..." }],
  "message": "opcional" }
```

- Respuesta: `201 {"quote_number":"COT-AAAAMMDD-xxxxxx"}`.
- **Campos opcionales nuevos (1-oct), los ignora zod y no llegan al webhook:** `sitio_web` (campo trampa) y `_t` (timestamp de carga del formulario).
- **Respuestas nuevas:**
  - `403` si `Origin` es de otro sitio.
  - `429` si una IP pasa de 5 envíos en 10 minutos.
  - `503` si faltan las variables de Supabase.
  - Si detecta un bot, responde `201 {"quote_number":"COT-RECIBIDA"}` sin guardar nada.

### `POST /api/contacto`

Body `{name, email, phone?, company?, subject?, message}`. Mismas protecciones; responde `201 {"ok":true}`.

### `POST /api/upload-adjunto` (contrato CAMBIADO el 1-oct)

- **Antes:** multipart con el archivo.
- **Ahora:** JSON `{name, type, size}` → `{uploadUrl, publicUrl, apikey}`. El navegador sube el archivo con `PUT` a `uploadUrl` (ver `src/lib/uploadAdjunto.ts`). Así se evita el límite de 4,5 MB del cuerpo en Vercel.
- `apikey` es la clave pública anon. El servidor pone el nombre del archivo (`AAAA-MM-DD/<timestamp>-<aleatorio>.<ext>`).
- Límite: 15 solicitudes por IP cada 10 minutos.

### `QuoteForm` (`/cotizacion`)

- **Campos:** tipo* (select agrupado: "Cilindros neumáticos" y "Soluciones industriales"), cantidad*, descripción*, "¿Con qué información cuentas?" (chips), hasta 3 adjuntos de 10 MB, empresa*, contacto*, email*, teléfono*, RNC y ciudad.
- **Precarga:**
  - `?nombre=X` preselecciona X si es una opción; si no, elige "Otro" y pone X en la descripción.
  - `?tipo=Y&nombre=X` preselecciona la línea Y y pone X en la descripción.
  - Los enlaces se arman con `quoteHref(item, tipo)`.
- **Si el envío falla**, muestra un botón "Enviar por WhatsApp" con la solicitud ya redactada.

### `ContactForm` (`/contacto`)

Si falla, ofrece WhatsApp.

## 10. Webhooks, correo y WhatsApp

- **Webhooks opcionales:** `QUOTE_WEBHOOK_URL` y `CONTACT_WEBHOOK_URL` (POST con el JSON del lead, pensado para n8n). Si están configurados en Vercel: **NO VERIFICADO**.
- **Correo:**
  - `src/lib/notify.ts` manda el aviso de lead por Resend solo si existen `RESEND_API_KEY` y `LEAD_NOTIFY_EMAIL`.
  - Si existen en Vercel: **NO VERIFICADO**. Probablemente no, porque el dueño no ha creado la cuenta.
  - Sin `RESEND_FROM` se usa `onboarding@resend.dev`, que solo entrega al dueño de la cuenta Resend.
  - No se envía acuse de recibo al cliente.
- **WhatsApp:**
  - Solo enlaces `wa.me/<CONTACT.whatsapp>?text=...` con mensaje precargado, desde `src/lib/whatsapp.ts`.
  - No hay API de WhatsApp Business ni botón flotante.
  - Número en producción (verificado en el HTML): `18092844336`.

## 11. Panel `/admin`

- **Acceso:**
  - Supabase Auth (email + contraseña) **y** el correo debe estar en `ADMIN_EMAILS` (separados por coma).
  - Sin esa variable, solo entra `dynatechgerencia@outlook.com`.
  - Lo controlan `src/middleware.ts`, `src/lib/supabase/middleware.ts`, `getAdminUser()` en la página y `requireAdmin()` en las server actions.
- **Contenido:**
  - Últimas 100 cotizaciones (con estado editable: nuevo, en revisión, enviada, cerrada ganada, cerrada perdida) y enlaces a los adjuntos.
  - Últimos 100 mensajes de contacto (marcar atendido o pendiente).
- **Ya no existen** el inventario de productos ni `/admin/configuracion`; se retiraron el 1-oct.
- **Tiene `noindex`** y `robots.txt` lo bloquea.
- **`middleware.ts` en vez de `proxy.ts`:** el adaptador de Cloudflare no soporta el proxy de Next 16, que corre en Node. En Vercel funciona igual, con un aviso de "deprecated" en el build.

## 12. Variables de entorno

| Variable | Uso | En producción (Vercel) |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_URL` | Conexión | Configurada (los formularios y el keepalive responden) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_ANON_KEY` | Clave pública | Configurada (la devuelve `/api/upload-adjunto`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Escrituras del servidor, incluido el insert de `whatsapp_clicks`. **Secreta**. No hay variable nueva para esa tabla. | Configurada (el keepalive y las URLs firmadas funcionan) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE` | Datos visibles | NO VERIFICADO si existen. Lo que se ve en producción coincide con los valores por defecto de `constants.ts` |
| `NEXT_PUBLIC_SITE_URL` | Canonical, sitemap, JSON-LD | NO VERIFICADO. El canonical en producción sale `https://www.dynatech.com.do` (correcto) |
| `QUOTE_WEBHOOK_URL`, `CONTACT_WEBHOOK_URL` | Webhooks | NO VERIFICADO |
| `ADMIN_EMAILS` | Admins | NO VERIFICADO (sin ella aplica el valor por defecto) |
| `CRON_SECRET` | Protege `/api/keepalive` | **No está configurada**: el endpoint responde sin token |
| `RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, `RESEND_FROM` | Aviso de leads | NO VERIFICADO (probablemente no) |

- `.env.local` (local, fuera de git) apunta a un Supabase local. **No lo modifiques ni lo subas.**
- `.env.example` solo tiene marcadores.

## 13. Vercel (producción actual)

- Dominio `www.dynatech.com.do` apunta a Vercel (A `76.76.21.21`). `dynatech.com.do` redirige 308 a www.
- Los nameservers del dominio están en `dns1-4.midominio.do` (NIC.do).
- El deploy es automático al hacer push a `main` (integración GitHub↔Vercel).
- Cron en `vercel.json`: `GET /api/keepalive` a diario a las 13:00 UTC, para que Supabase Free no pause el proyecto.
- Plan: Pro (≈ 20 USD/mes). El plan Hobby de Vercel prohíbe el uso comercial, así que no sirve para Dynatech.

## 14. Hosting: Cloudflare Workers

Ver `docs/CLOUDFLARE.md`. Producción (`https://www.dynatech.com.do`) responde con `x-opennext: 1` (Worker `dynatech-web`, plan Free).

- **Resumen:**
  - `npm run preview` levanta el sitio en workerd local.
  - `npm run deploy` lo despliega.
  - `custom-worker.ts` reemplaza el cron de Vercel.
  - `cloudflare/route-cache-incremental-cache.ts` traduce las claves de caché nuevas de Next 16.3 al formato que espera OpenNext 1.20. Sin eso, cada visita renderiza la página.
- **CPU del plan Free:** 10 ms por request. Las páginas públicas tienen que salir prerenderizadas (`Cache-Control: s-maxage=…`). No llamar `headers()` ni `cookies()` en layouts o componentes de esas páginas: eso las vuelve dinámicas y el SSR supera el límite (error 1102).
- El idioma no sale de una cabecera: `src/app/(es)/layout.tsx` (español) y `src/app/en/layout.tsx` (inglés). Las URL públicas no cambian.

## 15. SEO

- Cada página pública tiene `title`, `description` y canonical.
- JSON-LD:
  - `Organization` en todas.
  - `BreadcrumbList` en las páginas con migas.
  - `Service` en las 5 líneas y en `/servicios`.
  - `FAQPage` en `/servicios`.
- `sitemap.xml` estático con 16 URLs. `robots.txt` bloquea `/api/` y `/admin`.
- Las páginas de línea tienen `og:image` (su banner). La home **no tiene** `og:image`.

## 16. Redirecciones (`next.config.mjs`, 22 reglas 308)

- `/reparacion-cilindros-neumaticos` → `/servicios`; `/faq` → `/servicios#preguntas-frecuentes`; `/carrito` → `/cotizacion`; `/mapa-del-sitio` → `/`.
- `/categorias|productos/cil*` → `/cilindros-neumaticos`; `kit*` y `accesorios-neumaticos*` → `/sellos-y-componentes`.
- Las URLs viejas de cada línea van a su página nueva:
  - `valvula*`, `fitting*`, `unidades-frl*`, etc. → `/neumatica`
  - `electrica`, `rele*`, `fusible*`, `finales-de-carrera*`, etc. → `/control-electrico`
  - `sensor*`, `fotocelda*`, etc. → `/sensores`
  - `instrumentacion`, `temperatura*`, `manometro*`, etc. → `/instrumentacion`
  - `resistencia*`, `termocupla*`, `alambre*`, `materiales` → `/resistencias-electricas`
- Cualquier otra `/productos/*` o `/categorias/*` → `/`.
- El orden importa (específicas primero). **No las elimines:** preservan el posicionamiento de las URLs del catálogo viejo.

## 17. Imágenes

- `public/` tiene 117 archivos (~12 MB). **Solo 11 están en uso:**
  - `logo-mark.png`
  - `cilindros/` (taller-reparando, antes-…, despues-…)
  - `products/cilindros-neumaticos.jpg` y `products/kit-sello-cilindro-neumatico.jpg`
  - los 5 banners de `banners/` (neumatica-industrial, controles-electricos, sensores-fotoceldas, instrumentacion-procesos, resistencias-electricas-industriales)
- **No borres las demás.** Son del catálogo archivado y la base apunta a ellas.
- Los banners los diseñó y aprobó el dueño, pero **muestran logos de terceros** (Schneider, ABB, WIKA, Omron, SICK, Airtac…). Está pendiente su confirmación.
- No hay logo en SVG ni imagen Open Graph general.

## 18. Diseño

- Tokens, breakpoints y reglas de layout: `DESIGN.md`. Antes de cambiar una página o un componente visual, leerlo y verificar en 390, 1024 y 1440 px.
- Tema claro.
  - Rojo de marca **`#C70C1B`** (`signal`, rojo del logo oficial desde el 17-nov-2026), hover `#A30A16`, suave `#FEE7EB`.
  - Texto casi negro `#0B0D10` (`surface`).
  - **Ojo:** `carbon-*` son blancos y grises claros (fondos), y `surface` es el oscuro.
- Tipografía: IBM Plex Sans para el texto e IBM Plex Mono para eyebrows y datos.
- Radios de 2–4 px, rejillas con separadores de 1 px, corner brackets rojos, eyebrows numerados ("01 · …").
- Respeta `prefers-reduced-motion`.

## 19. Cómo arrancar

```bash
git clone https://github.com/j75409402-del/Proyecto_Dynatech && cd Proyecto_Dynatech
npm ci
cp .env.example .env.local      # poner credenciales (pedirlas al dueño o usar Supabase local)
npm run dev                     # http://localhost:3000
npx tsc --noEmit                # typecheck
npm run lint                    # ESLint (0 errores; 1 aviso en postcss.config.mjs)
npm run build                   # build de Vercel/Next
npm run preview                 # build + servidor local de Cloudflare (opcional)
```

Los archivos usan CRLF en Windows. Con un git sin `core.autocrlf` pueden aparecer cambios falsos de fin de línea.

## 20. Reglas — qué NO modificar sin aprobación del dueño

1. **No restaures el catálogo de SKUs** (productos individuales, buscador, carrito).
2. **No inventes** productos, subcategorías, marcas, servicios, especificaciones, precios, inventario, datos de contacto ni dominios.
   - La oferta vive en `src/lib/soluciones.ts` (sacada del catálogo viejo) y `src/lib/servicios.ts` (dada por el cliente).
3. **Fuente única:** datos de empresa en `constants.ts`; líneas en `soluciones.ts`; servicios de cilindros en `servicios.ts`.
4. **No elimines las redirecciones** de `next.config.mjs`.
5. **No cambies el contrato** de `/api/cotizacion` ni de `/api/contacto` (JSON y webhook) sin documentarlo: puede haber un n8n conectado (NO VERIFICADO).
6. **No ejecutes** `npm run db:reset` ni `npm run db:seed` contra producción, ni borres tablas. `quotes` y `contact_messages` guardan leads reales; las del catálogo guardan el inventario archivado.
7. **No borres imágenes** de `public/`.
8. **No toques el cron keepalive** (`vercel.json`, `/api/keepalive`, `custom-worker.ts`).
9. **No subas secretos** ni modifiques `.env.local`.
10. **Identidad visual:** rojo `#C70C1B`, logo, IBM Plex, radios mínimos.
11. **Páginas nuevas:**
    - Deben llevar `metadata` (title, description, canonical), `Breadcrumbs` y `QuoteCTA`, y agregarse a `sitemap.ts`.
    - Si van en el menú, agregarlas a `NAV` o `SOLUCIONES`.
    - Los CTA de cotización deben usar `quoteHref()`.
12. Textos en español de RD, tuteo.
# SEO orgánico, 3-oct-2026

Primera ejecución completa de investigación y mapa en `docs/SEO_ORGANICO_20261003.md`. Copia aislada desde `33e3a6b`; se conservan Umami, las cinco líneas y servicios actuales. Se prepara `/valvulas-neumaticas` como detalle de una subcategoría existente, navegación de subcategorías, metadata plural de controles, enlaces y horario de LocalBusiness. Sin nuevos modelos, inventario, servicios integrales ni cambios de APIs/datos/hosting. Publicación pendiente de revisión del propietario; ver pruebas y límites en el informe.


## Publicación autorizada de Cilindros — 2026-10-04

El propietario aprobó la dirección Dynatech 3D v1 y autorizó expresamente publicar solo Cilindros con marca de agua de Dynatech. Entrega aislada desde `4daf297`; conserva la web pública de las demás categorías. Se mantienen rutas, datos comerciales, APIs, formularios, analítica, SEO y configuración de hosting. El encabezado oscuro se aplica exclusivamente a `/cilindros-neumaticos`. La prueba física en móvil continúa pendiente. Ver `docs/experiencia-3d/PUBLICACION-CILINDROS-V1.md` para validación.


### Acceso a Cilindros desde la portada — 2026-10-04

El propietario señaló que no encontraba la experiencia publicada desde la portada real. Se añade una entrada visible de Cilindros en 3D inmediatamente bajo el encabezado de inicio, y se identifica claramente el enlace en los menús desktop y móvil. Se conserva el hero comercial, WhatsApp, formularios, rutas y la experiencia 3D aprobada. No se incorpora ninguna escena nueva a otras categorías.

Validado antes de publicar: typecheck, lint (solo aviso previo), build; acceso desde la portada visible sin desplazar y enlaces de menú en 320, 390, 768, 1024 y 1440 px; llegada a Cilindros también sin JavaScript y con reduced-motion; 57 combinaciones comerciales y suite de analytics correctas. Evidencia en `docs/cilindros-premium/acceso-portada/local/verificacion.json`.


## WEB-030 · 30-oct-2026 · renovación comercial B2B local

Rama `web-b2b-20261030`, base origin/main `1a78844`, respaldo Git `backup/antes-b2b-20261030`. Sin publicación. Portada orientada a suministro bajo cotización y pedido; catálogo, rutas, APIs, WhatsApp y Umami conservados. Configuración de ubicación/servicios en `src/lib/operations.ts`, INACTIVA: dirección y horarios actuales siguen publicados en la vista previa. No se anunció mudanza. Cilindros conserva su diseño/modelo; corrección puntual del reposo de cámara a alta frecuencia.

Auditoría, checklist de mudanza, resultados y límites: `docs/b2b-20261030/AUDITORIA-Y-PLAN.md`, `RESULTADO.md` y `SUPABASE-LECTURA.md`. Supabase revisado solo en lectura mediante el plugin solicitado; sin claves ni cambios en producción.
