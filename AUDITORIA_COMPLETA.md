> 23-dic-2026 — CPU de Cloudflare Workers Free: en las 24 h previas el Worker `dynatech-web` registró 1.931 invocaciones `exceededCpu`. La home concentró 1.868 y promedió ~72 ms de CPU; el plan Free corta en 10 ms. Causa: el layout raíz y el pie leían `headers()` (`x-locale`), así que `next build` marcaba todas las páginas públicas como dinámicas (`ƒ`) y producción respondía `Cache-Control: no-store`. `/_next/image` promedió ~4 ms y no fue la causa. Corrección en código: layouts raíz por idioma, sin `headers()` en páginas públicas. Build local: `/`, `/neumatica`, `/en` y el resto de páginas públicas quedan `○` estáticas. Preview OpenNext: esas rutas responden 200 con `s-maxage=31536000`. NO VERIFICADO en producción hasta el deploy. Sin cambio de textos, URL ni teléfono.
> 19-dic-2026 — Portada `/en` alineada 1:1 con la portada corporativa en español (hero, cotización en 1 paso, líneas, taller, complemento, zonas francas, 6 FAQ + JSON-LD y cierre oscuro). Sale el carrusel y la grilla duplicada. Enlaces internos a rutas en inglés. Title y description de `/en` se alinean al patrón de `/`. `/` no cambia. Teléfono único +1 (809) 284-4336. NO VERIFICADO en producción.
> 19-dic-2026 — Portada en español: mitad inferior alineada al blanco corporativo. Se retira la grilla duplicada «Lo que tu planta necesita». Taller, complemento, zonas francas, 6 FAQ (sin repetir zonas francas) y cierre de cotización. JSON-LD FAQPage sigue a las preguntas visibles. Title, description, canonical, sitemap y rutas se conservan. Teléfono único +1 (809) 284-4336. NO VERIFICADO en producción.
> 19-dic-2026 — Portada en español rediseñada (blanco corporativo + cotización en 1 paso). Title, description, canonical, JSON-LD, sitemap y rutas se conservan. Recortes WebP en `public/images/home/`. Teléfono único +1 (809) 284-4336. NO VERIFICADO en producción.
> 18-dic-2026 — Un solo teléfono público: +1 (809) 284-4336 para llamadas y WhatsApp. El número anterior de solo llamadas salió del sitio. Correo y horario (lun–vie hasta las 4:00 PM) no cambian. NO VERIFICADO en producción.
> 18-dic-2026 — Plan de Ataque 1 (SEO, sin publicar): H1 de `/cilindros-neumaticos` alineado al title «Cilindros y botellas neumáticas en Santo Domingo». Enlaces a `/servicios` con ancla «reparación de cilindros neumáticos» desde `/`, `/cilindros-neumaticos` y `/sellos-y-componentes`. Title y H2 de `/servicios` con «reparación y reconstrucción de cilindros neumáticos» y Santo Domingo / República Dominicana. Title de válvulas con «válvulas neumáticas» al frente. Meta description de sensores con «en Santo Domingo». Titles de portada, aplicaciones y nosotros más cortos y con Santo Domingo. `lastmod` del sitemap en español: 2026-12-17. La redirección `/reparacion-cilindros-neumaticos` → `/servicios` se conserva. NO VERIFICADO en producción.
> 18-dic-2026 — SEO/AEO de las líneas: títulos y descripciones con Santo Domingo, FAQ de las consultas reales (botellas neumáticas, electroválvulas, FRL, sensores inductivos/capacitivos/fotoeléctricos, breaker tipo DIN, bandas de calor, torno y fresadora) y la señal de cotizar con código o foto por WhatsApp o correo. `/reparacion-cilindros-neumaticos` sigue redirigiendo a `/servicios`. Sin CNC, sin gabinetes y sin marcas nuevas. NO VERIFICADO en producción.
> 18-dic-2026 — Menú: Instrumentación en la barra, después de Sensores (`/instrumentacion`, inglés «Instrumentation» → `/en/instrumentation`). Mismo orden en escritorio, menú móvil, lista de la portada, pie y JSON-LD. Sale de «Otras líneas». Cilindros primero, Mecanizado de piezas al final. Sin CNC. NO VERIFICADO en producción.
> 17-dic-2026 — Correo comercial público: `cotizaciones.dynatech@outlook.com` (`CONTACT.email`). Pie, contacto, nosotros, legales, `/en`, JSON-LD, mailto de `/correo` y el panel «Cotizar por correo». WhatsApp y el teléfono de llamadas no cambian. `NEXT_PUBLIC_CONTACT_EMAIL` no está en Vercel. `LEAD_NOTIFY_EMAIL` no se modificó. NO VERIFICADO en producción.
> 14-dic-2026 — Menú: Mecanizado de piezas en Líneas (`/mecanizado`). Válvulas y sellos salen del menú; las páginas siguen. Sin CNC. NO VERIFICADO en producción.
> 14-dic-2026 — Barra: Neumática (`/neumatica`) y Pneumatics (`/en/pneumatics`) entran después de cilindros. Sensores no cambia. Instrumentación se queda fuera de la barra. NO VERIFICADO en producción.
> 14-dic-2026 — Inglés alineado con los sitelinks: las mismas cuatro líneas en `/en`, interruptor ES|EN en la barra nueva, `/en/catalog` → 301 `/en`, H1 del taller en inglés «Industrial machine shop». El español queda como el merge de #31. NO VERIFICADO en producción.
> 14-dic-2026 — Señales para sitelinks: cuatro líneas en la barra y en la portada (cilindros primero). `/catalogo` → 301 `/`. `/mecanizado` se queda como taller industrial. Sitemap sin `/catalogo` (18 URL). NO VERIFICADO en producción.
> 11-dic-2026 — Versión en inglés bajo `/en` (slugs naturales, interruptor ES|EN, hreflang es-DO/en/x-default, `lang` por página, sitemap y JSON-LD en inglés). El español conserva URLs y el mismo diseño; el único cambio visible es el interruptor. Cilindros en inglés dicen suministro estándar y fabricación, reparación y reconstrucción a la medida. Sin marcas, CNC ni gabinetes en inglés. Cotización sigue en `/cotizacion` con `lang=en`. NO VERIFICADO en producción (no se publica hasta que el dueño apruebe el PR).
> 8-dic-2026 — (superado el 18-dic-2026) 809-284-4336 quedó un tiempo solo para WhatsApp y 809-854-2800 para llamadas. Ya no: un solo número público. NO VERIFICADO en producción.
> 7-dic-2026 — Carrusel: «Cilindros neumáticos» del H1 solo en esa diapositiva. Cómo cotizar y el pie comparten `#0B0D10`. Logo del pie sin recuadro blanco (versión clara del oficial). Header sin cambio. NO VERIFICADO en producción.
> 5-dic-2026 — Carrusel de la portada: el botón «Pausar» ya no miente. El avance no se corta al pasar el puntero ni al enfocar un control; se corta con el botón o con reducir movimiento. Fotos de las diapositivas reexportadas más grandes (1280→2560, cilindros 1536→3072, resistencias 512→2048, misma toma) y calidad 85. NO VERIFICADO en producción.
> 3-dic-2026 — Portada: carrusel de las seis líneas y, debajo, fabricación, reparación y reconstrucción de cilindros. H1 único con proveedor industrial, República Dominicana y cilindros. Title y meta description sin cambio. NO VERIFICADO en producción (no se publica hasta que el dueño apruebe el PR).
> 3-dic-2026 — Envíos a toda República Dominicana, confirmados por el dueño. Visible en la portada, en `/cilindros-neumaticos`, en la franja de las páginas con hero de servicio o línea, en /contacto y en el pie (la dirección de Santo Domingo sigue). FAQ y `areaServed` Country DO en el JSON-LD existente. Sin plazos, costos ni transportista. Title y meta description de `/cilindros-neumaticos` y `/mecanizado` sin cambio. NO VERIFICADO en producción (no se publica hasta que el dueño apruebe el PR).
> 3-dic-2026 — El dueño pidió quitar del sitio las frases que prometen una prueba. La tarjeta de cilindros hidráulicos usa `public/products/cilindro-hidraulico.webp`. En «Otros servicios del taller» la reparación usa `public/cilindros/taller-reparando.jpg`. NO VERIFICADO en producción.
> 3-dic-2026 — `/cilindros-neumaticos`: sección «Reparación de cilindros neumáticos para embarcaciones» con el texto del dueño y la misma frase en la FAQ (JSON-LD FAQPage). El botón usa `/cotizacion?svc=neumatico-reparar&item=Cilindro neumático de embarcación`. Title y meta description sin cambio. NO VERIFICADO en producción (no se publica hasta que el dueño apruebe el PR).
> 3-dic-2026 — GA4 `G-9JET3799ZE` en el HTML de cada página y evento `generate_lead` en clics de WhatsApp y correo. Metadatos nuevos de `/cilindros-neumaticos` y `/mecanizado`. `/privacidad` nombra Google Analytics junto a Umami; la fecha pasa a diciembre 2026. Sin cambio de cuerpo comercial, de precios ni de catálogo. NO VERIFICADO en producción (no se publica hasta que el dueño apruebe el PR).
> 17-nov-2026 — Rediseño «Taller primero» (Dirección A, aprobada por el dueño) en la portada y en `/cilindros-neumaticos` (`src/components/taller/TallerA.tsx`, estilos `.ta-*`). Mismas URL, títulos, descripciones, canonicals, sitemap y robots. Rojo de marca = rojo del logo oficial `#C70C1B` en todo el sitio; cabecera y pie con el logo horizontal (`public/brand/dynatech-lockup*.png`, sacado de `dynatech-logo.png`). Fotos antes/después del cilindro ISO 32 mm RETIRADAS por orden del dueño («no lo quiero ver en ninguna parte»): se borraron de `public/cilindros/` y de portada, `/cilindros-neumaticos`, `/servicios`, relacionados y `soluciones.ts`. No volver a usarlas. Vástago cromado: imagen de estudio nueva (`public/products/vastago-cromado-cilindro-neumatico.webp`, generada; el dueño autorizó crearla). `/cilindros-neumaticos` ya no usa la experiencia 3D (`CylinderExperience` queda en el repo sin usar; `tests/cylinder-*.mjs` quedan obsoletos).
> 12-nov-2026 — Gabinetes eléctricos retirados por el dueño. La línea salió de menú, catálogo, formulario, aplicaciones, portada, JSON-LD y sitemap (19 URL). `/gabinetes-electricos` queda como 301 a `/control-electrico`. Fotos de `public/` conservadas. NO VERIFICADO en producción (este cambio no se publica hasta que el dueño apruebe el PR).
> 4-nov-2026 — Indexación: sitemap de 20 URL con `lastModified` (sin `/garantias` ni `/devoluciones`, que quedan `noindex`). `/catalogo` sigue indexable. Canonical de producción en cada página. Metadatos nuevos en `/cilindros-neumaticos`, `/cilindros-hidraulicos`, `/sensores` y `/mecanizado`. Portada y pie enlazan las nueve líneas. `robots.ts` igual. NO VERIFICADO en producción (el cambio no se despliega en este PR).
> 2-nov-2026 — Grillas con foto propia en `/sensores` (11 tipos) y `/breakers` (DIN 1, 2 y 3 polos, MCCB y panel). Archivos en `public/grid/`, sin marcas y sin repetir. NO VERIFICADO en producción.
> 2-nov-2026 — `/breakers` nueva. Sensores y resistencias amplían tipos confirmados por el dueño (M8–M30, PNP/NPN, NO/NC, M12, fotoeléctricos de los cuatro tipos, marcas Omron, Sick, Autonics, Banner y Pepperl+Fuchs; resistencias de banda y tubulares, termocuplas J y K, RTD PT100, a la medida se consiguen o se mandan a fabricar). Marcas de breakers: Schneider Electric, ABB, Siemens y Eaton. Sin «distribuidor autorizado» y sin origen. NO VERIFICADO en producción.
> 2-nov-2026 — Líneas industriales: control eléctrico, gabinetes, sensores, instrumentación, resistencias, válvulas, cilindros, sellos, hidráulicos y mecanizado responden como suplidor en República Dominicana, con la lista del catálogo, FAQ y FAQPage. No existe una línea de materiales industriales. La portada nombra todas las líneas y pone los cilindros neumáticos primero en título, descripción y JSON-LD. El H1 sigue siendo «Suministro industrial». Plazo sin cifras. NO VERIFICADO en producción.
> 2-nov-2026 — `/neumatica`: texto de proveedor de neumática (borrador del 2-nov, con los cambios confirmados por el dueño). Sin plazos en semanas, sin origen Estados Unidos/Europa/China, sin año de fundación y sin «distribuidor autorizado». Piezas originales Festo y SMC por código, y taller de cilindros, confirmados. NO VERIFICADO en producción.
> 2-nov-2026 — Rediseño visual (rama `feat/rediseno-premium`, sin fusionar): misma oferta. Fotos de línea en `public/studio/`, sin marcas y sin rótulo «ilustrativa». El menú Productos no se cierra al cruzar hacia una línea (puente sin hueco y 300 ms). Dirección y horario sin cambios. NO VERIFICADO en producción.
> 2-nov-2026 — Correo comercial (rama `fix/correo-contacto`, fusionada en `main` como PR #7): el contacto público es `dynatechventas01@outlook.com`. Los CTA de correo pasan por `/correo` (307 al mailto con asunto y cuerpo). El clic se registra en `whatsapp_clicks.channel` (`email`) dentro de `after()` y como evento `email_click` de Vercel Web Analytics. La migración `20261102052248_email_click_channel.sql` **no se aplicó**. Dirección y horario no se tocaron. Falta confirmación del dueño para aplicar la migración y para alinear `LEAD_NOTIFY_EMAIL` / `NEXT_PUBLIC_CONTACT_EMAIL` en Vercel.

> 2-nov-2026 — Medición (rama `feat/p1-medicion-whatsapp`, sin fusionar): `/cotizacion` registra el clic en `whatsapp_clicks` dentro de `after()` y sigue redirigiendo 307 a WhatsApp. La migración está en el repo y **no se aplicó** a `hkubisdxytxogadatlif`. Sin variable nueva. Vercel Web Analytics (`whatsapp_click`) queda en el código; hay que activarlo en el panel. Textos alternativos de las fotos de categoría y del banner de cilindros, tomados del archivo o del alt ya publicado de esa misma imagen. Dirección y horario no se tocaron. NO VERIFICADO en producción.

> 19-oct-2026 — Hero de la portada: pasarela «Lo que suministramos» con fotos del catálogo (válvulas, FRL, conexiones, pulsadores, sensores inductivos y fotoeléctricos, temperatura, resistencias de cartucho), tomadas de `soluciones.ts` (`src/lib/vitrina-suministro.ts`, `SupplyRail.tsx`). Avanza sola cada 4 s; se detiene con el ratón, el foco, al tocar o con el botón de pausa; sin movimiento con «reducir movimiento». Excluidas: fotos con marcas de terceros visibles, fotos con crédito obligatorio e ilustraciones IA. Se quitó la foto de fondo del hero (se repetía en el visor 3D): ninguna imagen se repite en la portada.
> 19-oct-2026 — Portada: pasarela «Cilindros: trabajos de nuestro taller» justo debajo del hero (`src/lib/trabajos-taller.ts`, `WorkRail.tsx`): solo fotos y videos reales confirmados por el dueño (cilindros neumáticos fabricados a partir de una muestra oxidada, 160 x 150 mm; fabricación de cilindros hidráulicos en el torno; video nuevo comprimido a 4,6 MB, sin audio, preload=none). Computadora: 3 a la vez con flechas; móvil: deslizar con la siguiente asomando; visor para ampliar fotos; sin movimiento automático. Cada imagen sale una sola vez en la portada (se retiraron de «Trabajos del taller» la foto neumática y la galería de hidráulicos). Excluidas por origen sin confirmar o por ser IA: antes/después ISO 32 mm, taller-cilindros-neumaticos.jpg, taller-reparando.jpg, taller-portada-v2.webp, cilindros-nuevos.jpg. Dirección con número (Av. Rómulo Betancourt 2158) y enlace «Cómo llegar».
> 15-oct-2026 — Fotos y video reales del taller (enviados por el dueño): `public/taller/` (torno con eje y fresadora al fondo; pieza larga con polipasto; video de 26 s sin sonido, 1,8 MB, `preload="none"`, sin reproducción automática). Rotulados «Foto real / Video real · taller Dynatech», con pies descriptivos sin afirmar cliente, medidas ni plazos. Usados en la portada («Trabajos del taller») y en /mecanizado (hero y galería). Final de carrera y caja eléctrica usan fotos reales de Wikimedia Commons con licencia libre (`public/referencia/`), rotuladas «Foto de referencia», con créditos (autor, licencia y enlace) visibles en /catalogo y en cada línea. Medición de flujo y de nivel se retiraron (el dueño no las ofrece). Termocuplas, sondas RTD y alambre de resistencia usan imágenes que el dueño confirmó como ilustraciones generadas con IA (16-oct-2026): rotuladas «Imagen ilustrativa», sin modelos ni especificaciones atribuidas. «Bajo especificación» queda como tarjeta de texto. Según el dueño, las piezas en el torno son cilindros hidráulicos y los del piso, neumáticos; /cilindros-hidraulicos usa la foto real en el hero y la galería. Pies de foto en lenguaje natural.
> 15-oct-2026 — Oferta completa (rama `mejora/web-oferta-completa`, solo vista previa). Portada en dos bloques; `/catalogo` con 30 botones de cotización por categoría verificados (307 → WhatsApp 18092844336 con el nombre de la categoría) y 30 enlaces sin errores; aviso de solo suministro en control, gabinetes, sensores e instrumentación; mecanizado con torno y fresadora, sin CNC; sin bloques ocultos por animación en 13 páginas; formulario envía la necesidad en `subject` (prueba con la petición interceptada, sin guardar). Local: tsc, lint (0 errores), build; whatsapp-quote, ads-attribution, journeys-ads 20/20, commercial 60, seo-organic, analytics y quote-event 6/6 OK. Categorías sin foto: finales de carrera, cajas eléctricas, flujo, nivel, termocuplas y RTD, alambre de resistencia.
> 15-oct-2026 — PUBLICADO en producción: PR #3 fusionado (merge `12b3b92` = `de5734f` + `fb914a9`, contenido idéntico a `fb914a9`), aprobado por el dueño. Verificado en www.dynatech.com.do (21:07–21:11 UTC): foto original recortada en la portada y /cilindros-neumaticos con la etiqueta fuera de la imagen, imagen con IA sin usar, 3D listo (three.js, nivel «medium» en 483 px), dos teléfonos `tel:` en la portada y /contacto, WhatsApp al +1 (809) 284-4336 con el mensaje de cada servicio y la frase «Vengo de un anuncio de Google» solo con `utm_source=google&utm_medium=cpc`. Analítica: ID de Umami presente en producción; `NEXT_PUBLIC_DISABLE_ANALYTICS=1` solo en Preview. Las pruebas se hicieron con la analítica rechazada (0 eventos). Detalle: `docs/ads-atribucion/EVIDENCIA.md`, sección 7.
> 15-oct-2026 — PENDIENTE TÉCNICO: el envío del evento `quote_whatsapp_click` desde el servidor (`after()` → Umami, 3 s) descarta los errores sin registrarlos. En la prueba del 15-oct llegaron 9 de 10 eventos; con una muestra tan pequeña eso no es una tasa de pérdida. Añadir un diagnóstico (registrar estado HTTP/tiempo agotado sin datos personales) antes de usar Umami como cifra principal. → RESUELTO el mismo día por la corrección de medición (línea siguiente, `src/lib/quote-event.ts`).
> 15-oct-2026 — Medición: de 10 clics de prueba se perdió 1. Los registros de Vercel muestran que llegó a /cotizacion (307) con una duración de 3.122 ms, el límite de 3 s del envío a Umami. Causa probable: tiempo agotado; la exacta NO puede recuperarse porque el error no se registraba. Corrección en `src/lib/quote-event.ts`: límite de 8 s sin retrasar WhatsApp, registro `quote_event_send_failed` por cada fallo y reintento solo si la conexión no se abrió. Pruebas: `tests/quote-event.test.mjs` 6/6 y E2E local. Ver `docs/ads-atribucion/EVIDENCIA.md` §8.
> 15-oct-2026 — Foto real mejorada a partir de la FOTO ORIGINAL: recorte 5:3 (`public/cilindros/trabajo-real-cilindros-dynatech-recorte.jpg`, 915×549, sin metadatos), menos suelo y pared, los cinco cilindros completos y una curva de luz suave que protege las altas luces; sin retoque del contenido. Etiqueta «Foto real · taller Dynatech» debajo de la imagen; columna de 520 px; pie y títulos descriptivos («Cilindros neumáticos del taller»). El original `trabajo-real-cilindros-dynatech.jpg` se restaura (no se borran imágenes de `public/`).
> 15-oct-2026 — `public/cilindros/taller-cilindros-neumaticos.jpg` (subida por el otro chat): el dueño CONFIRMÓ que fue retocada con IA. Se conserva en el repositorio pero queda SIN USAR; nunca rotularla «Foto real». La web usa solo el recorte de la foto original.
> 15-oct-2026 — Foto de trabajo real añadida en la portada y en /cilindros-neumaticos, rotulada «Foto real · taller Dynatech». Origen confirmado por el dueño en el chat el 15-oct. Las fotos antes/después del cilindro ISO 32 mm siguen sin verificar y sin ese rótulo.

> 14-oct-2026 — Conversión por necesidad (rama `mejora/conversion-cotizacion-whatsapp`, solo vista previa; producción pendiente de aprobación). CTA único «Cotizar por WhatsApp», `svc` por servicio con propiedad `service` en Umami, portada con hidráulica y mecanizado, menú «Taller» / «Componentes neumáticos». Local: tsc y lint OK; build OK con webpack y copia local de IBM Plex (sin salida a Google Fonts desde el contenedor); pruebas whatsapp-quote, commercial, seo-organic y analytics OK; prueba táctil 3D OK con 3D activo. NO VERIFICADO aún: build Turbopack en Vercel, 3D en escritorio con GPU, teléfono físico, recepción real en Umami. Pendientes de confirmar con el dueño: origen de las fotos antes/después (sin rótulo de «foto real» hasta verificar) y respuestas retiradas de /servicios (pago por transferencia, envíos nacionales, «sin importar el fabricante»).

> 4-oct-2026 — AP-004: cotización directa por WhatsApp con medición `quote_whatsapp_click` (servidor, Umami). Auditoría independiente: PASS (sin hallazgos críticos/altos). Formulario por correo legado. Pruebas: `tests/whatsapp-quote.test.mjs` + commercial/analytics/seo-organic actualizados. Detalle: `docs/WHATSAPP_COTIZACION.md`.

> 25-dic-2026 — Layout: `DESIGN.md` documenta tokens y reglas. Correcciones locales (PR, sin publicar): alineación de `.line-nav` con el contenedor; grilla de familias sin corte en 390 px; hero de cilindros con título y CTA antes de la foto en móvil; portada móvil con líneas antes del bloque de cotización compacto; header compacto a 1024 px. Verificación visual local en 390, 1024 y 1440. NO VERIFICADO en producción.

# Auditoría técnica — Sitio web de Dynatech Ingeniería SRL

**SEO y captación, 2-oct-2026:** mejoras locales de categorías, metadatos, LocalBusiness, páginas de hidráulicos/mecanizado y eventos comerciales. Typecheck, lint (un aviso conocido), build, cinco pruebas de correo y 54 comprobaciones de páginas/tamaños correctos. Formularios probados con API simulada; admin y entrega real NO VERIFICADOS en esta copia sin variables locales. Sin publicar ni conectar colector de analítica. Evidencia y pendientes en `docs/SEO_CONVERSIONES.md`.

**Correo, 2-oct-2026:** DNS de envío añadidos y dominio verificado por Resend; clave limitada al dominio y variables guardadas en Vercel. Nueva ruta `/cotizacion/correo` y botón contextual preparados sobre producción `73c0956`. Sin publicación ni prueba de entrega real todavía. Ver `docs/CORREO_SOLICITUDES.md` y resultados de validación antes de publicar.

**Versión de este documento:** 1-oct-2026 (actualiza la auditoría del 30-sep-2026 hecha sobre `75f0337`).
**Código auditado:** `main` en `00ba341`, idéntico a `origin/main` y desplegado en Vercel. Este documento se agrega en un commit posterior que solo contiene documentación.
**Convenciones:**
- ✅ funciona y se probó
- 🟡 parcial
- ❌ pendiente o no funciona
- **NO VERIFICADO** = no se pudo comprobar

Nada se marca como resuelto si no se comprobó.

---

## 0. Resumen ejecutivo

### Estado del sitio

- **Catálogo de SKUs:** retirado el 30-sep (`75f0337`). Ya no hay productos individuales, buscador, filtros, fichas ni carrito. El último commit con catálogo es `6178629`.
- **Desde el 1-oct (`bbf24f1`):** el sitio presenta otra vez las 5 líneas industriales (Neumática, Control eléctrico, Sensores, Instrumentación, Resistencias eléctricas) como **páginas de categoría**, con subcategorías y botón de cotizar, pero sin SKUs. Los cilindros neumáticos siguen como línea destacada.
- **Bajo cotización:** todo sigue así, sin precios, carrito ni inventario público.
- **Datos del catálogo viejo:** siguen archivados en Supabase (169 productos y 82 categorías) y en git.

> Nota: si un documento anterior dice que el sitio está "solo enfocado en cilindros", eso fue cierto únicamente entre el 30-sep y el 1-oct.

### Diagnóstico rápido

| Área | Estado |
|---|---|
| TypeScript (`npx tsc --noEmit`) | ✅ 0 errores |
| Build (`npm run build`) | ✅ Compila. 25 rutas: todas las públicas estáticas; `/admin` y `/api/*` dinámicas. Aviso esperado: "middleware file convention is deprecated" (ver §7) |
| Lint (`npm run lint`) | ✅ Funciona desde el 1-oct: 0 errores, 1 aviso (`import/no-anonymous-default-export` en `postcss.config.mjs`) |
| Dependencias (`npm audit --omit=dev`) | ✅ 0 vulnerabilidades (Next 16.3.8) |
| Producción (Vercel) | ✅ Las 16 URLs del sitemap responden 200; `/no-existe` responde 404; `/admin` redirige al login |
| Formularios en producción | 🟡 Validaciones y protecciones probadas. **Nunca se probó un envío real completo en producción** y la tabla `quotes` tiene 0 filas |
| Seguridad | 🟡 Mejoró mucho, pero los **registros de Supabase Auth siguen abiertos** y el bucket de adjuntos es público |
| Aviso de leads | 🟡 El panel muestra las solicitudes; el correo automático existe en el código pero no está configurado |
| Rendimiento | 🟡 No se volvió a medir con Lighthouse. Se corrigió el H1 oculto del hero; las demás secciones siguen apareciendo con animación |
| Hosting Cloudflare | 🟡 Preparado y probado en local; **no desplegado** |

---

## 1. Qué funciona (verificado)

**En producción (`https://www.dynatech.com.do`, 1-oct-2026):**
- **Páginas:** las 16 URLs públicas responden 200: `/`, las 5 líneas, `/cilindros-neumaticos`, `/servicios`, `/sellos-y-componentes`, `/nosotros`, `/contacto`, `/cotizacion` y las 4 legales.
- **Sitemap:** `/sitemap.xml` tiene 16 URLs.
- **robots.txt:** bloquea `/api/` y `/admin`.
- **404:** `/no-existe` muestra la página propia en español.
- **Dominio:** `dynatech.com.do` redirige 308 a `www`.
- **Redirecciones del catálogo viejo** (308, muestra probada):
  - `/categorias/sensores-autonics` va a `/sensores`.
  - `/categorias/fusibles` va a `/control-electrico`.
  - `/categorias/neumatica` va a `/neumatica`.
  - `/reparacion-cilindros-neumaticos` va a `/servicios`.
  - `/faq` va a `/servicios#preguntas-frecuentes`.
  - `/carrito` va a `/cotizacion`.
  - `/productos` va a `/`.
- **Admin:**
  - `/admin` sin sesión responde 307 a `/admin/login`.
  - `/admin/login` lleva `noindex, nofollow`.
- **Keepalive:** `/api/keepalive` responde `{"ok":true}`, así que las variables de Supabase están bien en Vercel.
- **Subida de adjuntos:**
  - `/api/upload-adjunto` rechaza tipos no permitidos (400) y archivos de más de 10 MB (400).
  - Con datos válidos devuelve una URL firmada.
- **Datos visibles:**
  - Email `dynatechventas01@outlook.com`.
  - Teléfono `+1 (809) 284-4336`.
  - WhatsApp `wa.me/18092844336`.
  - Canonical en `https://www.dynatech.com.do`.

**En local (`next start` y Edge headless/Playwright):**
- **Menú "Productos":** abre con clic y cierra con Escape o al sacar el mouse. Se ve completo desde 1024 px sin desbordarse.
- **Menú móvil:** funciona.
- **Sin scroll horizontal** a 390, 1024, 1280 y 1440 px en home, líneas, cotización y 404.
- **Precarga del formulario:** `/cotizacion?nombre=Válvulas neumáticas&tipo=Neumática` preselecciona "Neumática" y pone "Válvulas neumáticas" en la descripción.
- **Anti-spam:**
  - `Origin` de otro sitio responde 403.
  - El campo trampa lleno y el envío demasiado rápido responden 201 falso, sin guardar.
  - El sexto envío de contacto en 10 minutos responde 429.

**Contra Supabase de producción (script, solo con un archivo de prueba de 1×1 px que luego se borró):**
- Se probó crear la URL firmada, subir con `PUT`, leer la URL pública (200) y borrar. Funciona, incluso sin cabecera `apikey`.

**Cloudflare (local, con workerd):**
- Las páginas sirven desde caché (`x-nextjs-cache: HIT`, unos 35 ms).
- Las imágenes se optimizan a AVIF; un banner baja de 222 KB a unos 26 KB.
- Funcionan las redirecciones, la redirección del admin y la navegación interna sin errores de consola.
- El cron llama a `/api/keepalive`. En local responde 500 porque no hay variables de Supabase; en producción NO VERIFICADO.
- El paquete pesa 1,8 MB comprimido, por debajo del límite de 3 MB del plan gratis.

## 2. Qué NO pudo verificarse

| Tema | Por qué |
|---|---|
| Envío real completo de una cotización o contacto en producción, con adjunto desde el navegador | No se quiso crear un lead falso ni disparar webhooks. **Lo debe probar el dueño** |
| Login real al panel `/admin` y la vista de cotizaciones/mensajes con sesión | No se tienen credenciales (correcto). Solo se probó la redirección sin sesión |
| Variables de Vercel: webhooks, `ADMIN_EMAILS`, `RESEND_*`, `NEXT_PUBLIC_*` de contacto | Sin acceso al panel de Vercel. Solo se dedujo lo que se ve en producción (ver PROJECT_CONTEXT §12) |
| Si hay un n8n u otro consumidor del webhook | NO VERIFICADO |
| Plan actual de Supabase (Free o Pro) | NO VERIFICADO |
| Rendimiento real (Lighthouse) después de los cambios | No se volvió a medir |
| Cloudflare en producción | No hay cuenta ni deploy |
| Número de la dirección, existencia del LinkedIn, origen de las fotos del hero y antes/después | NO VERIFICADO |

---

## 3. Seguridad

| # | Hallazgo | Estado |
|---|---|---|
| S1 | Next.js con vulnerabilidades críticas (≤16.3.5) | ✅ Resuelto: 16.3.8 y `npm audit fix` dejan 0 vulnerabilidades |
| S2 | Cualquier usuario autenticado era admin | ✅ Resuelto en código: lista de correos (`ADMIN_EMAILS`, por defecto `dynatechgerencia@outlook.com`) en el middleware, la página y las server actions |
| S3 | **Registros públicos de Supabase Auth abiertos** (`disable_signup=false`, verificado el 1-oct) | ❌ **Pendiente del dueño:** Supabase → Authentication → desactivar "Allow new users to sign up". El código ya no da acceso a esas cuentas, pero conviene cerrarlo |
| S4 | Adjuntos de más de 4,5 MB fallaban en Vercel | ✅ Resuelto: subida directa con URL firmada. Mecanismo probado en Storage de producción; flujo completo desde el navegador NO VERIFICADO |
| S5 | Sin anti-spam en los formularios | 🟡 Parcial: límite por IP, campo trampa, tiempo mínimo y control de origen. **El límite es en memoria por instancia** (best effort en serverless). Sin captcha |
| S6 | Bucket `cotizacion-adjuntos` público | ❌ Pendiente: planos y fotos quedan en URLs públicas (nombres aleatorios). Pasarlo a privado exige URLs firmadas de lectura en el admin. Decisión del dueño |
| S7 | URLs firmadas solicitables sin enviar cotización | 🟡 Limitado a 15 por IP cada 10 minutos y por los límites del bucket. No hay limpieza de archivos huérfanos |
| S8 | `CRON_SECRET` no configurado | 🟡 `/api/keepalive` es público. Solo lee 1 fila; riesgo bajo |
| S9 | Tipo de archivo validado por MIME declarado, no por contenido | 🟡 El bucket además restringe tipos y tamaño |
| S10 | Secretos en el repositorio | ✅ Revisado: solo hay marcadores en `.env.example` y el README |

## 4. Rendimiento

| # | Hallazgo (auditoría del 30-sep) | Estado |
|---|---|---|
| R1 | LCP lento: H1 del hero con `opacity:0` hasta hidratar | 🟡 Corregido el H1 y el texto del hero (se pintan con el HTML). El resto de secciones (`Reveal`) siguen arrancando ocultas. **No re-medido** |
| R2 | CLS en `/cotizacion` por `<Suspense>` | 🟡 Se reservó altura en el fallback (`min-h`). **No re-medido** |
| R3 | TBT por `HeroScene` y animaciones en bucle | ❌ Sin cambios |
| R4 | framer-motion en todas las páginas, unos 670 KB de JS sin comprimir | ❌ Sin cambios (no re-medido) |
| R5 | Banners de 150–220 KB | ✅ `next/image` los sirve en AVIF/WebP del tamaño adecuado |
| R6 | Puntos rojos animados del hero sobre el H1 | ❌ Pendiente |

## 5. SEO

| # | Hallazgo | Estado |
|---|---|---|
| E1 | Canonical faltaba en `/`, contacto, cotización y legales | ✅ Resuelto: todas las páginas públicas lo tienen |
| E2 | Sin imagen Open Graph | 🟡 Las 5 líneas usan su banner como `og:image`; la home y las demás **no tienen**. Falta una imagen general 1200×630 |
| E3 | OG title/url iguales en todas las páginas | 🟡 Las 5 líneas tienen OG propio; el resto hereda el del layout |
| E4 | `/admin/login` indexable | ✅ Resuelto (`noindex` + robots) |
| E5 | Sin `LocalBusiness` (horario, geo, `sameAs`) | ❌ Pendiente. La dirección no tiene número (NO VERIFICADO) |
| E6 | 404 en inglés | ✅ Resuelto |
| E7 | Sitemap | ✅ 16 URLs estáticas |
| E8 | Search Console y analítica | ❌ No existen |
| E9 | Dominio inconsistente (`dynatech.do` en README y `.env.example`) | ✅ Resuelto en documentación. Código y producción usan `www.dynatech.com.do` |

## 6. Supabase

| # | Hallazgo | Estado |
|---|---|---|
| B1 | Registros de Auth abiertos | ❌ Ver S3 |
| B2 | Migraciones desfasadas (`products.internal_code` y bucket fuera de migraciones) | ❌ Pendiente |
| B3 | Tablas del catálogo sin uso público | Correcto y a propósito: archivadas, **no borrar** |
| B4 | `quotes` y `contact_messages` con 0 filas | Dato al 1-oct-2026. Nunca entró un lead por la web |
| B5 | Proyecto Free se pausa tras 7 días sin actividad | ✅ Mitigado: cron diario a `/api/keepalive` en Vercel (y en Cloudflare cuando se use) |
| B6 | Plan de Supabase | NO VERIFICADO. Con el sitio actual alcanza el plan Free; bajarlo lo decide el dueño en Billing |
| B7 | `npm run db:reset` / `db:seed` son destructivos | ⚠️ No ejecutar contra producción |

## 7. Vercel

| # | Hallazgo | Estado |
|---|---|---|
| V1 | Plan Pro (≈ 20 USD/mes). Hobby prohíbe el uso comercial | Informativo. Alternativa preparada en Cloudflare |
| V2 | Límite de 4,5 MB del cuerpo | ✅ Ver S4 |
| V3 | Aviso en el build: `middleware` deprecado | Esperado. Se usa `middleware.ts` en vez de `proxy.ts` porque el adaptador de Cloudflare no soporta el proxy en Node. No afecta a Vercel |
| V4 | Aviso de npm por scripts de instalación (`unrs-resolver`) | ✅ Resuelto con `allowScripts` en `package.json` (esbuild, workerd, unrs-resolver) |
| V5 | Variables de entorno | Ver PROJECT_CONTEXT §12. Parcialmente NO VERIFICADO |
| V6 | Aviso solo en la PC del dueño: "Next.js ignored package-lock.json in C:\Users\senm1" | Hay un `package-lock.json` suelto fuera del repo. No afecta a Vercel ni a Cloudflare. Si el dueño confirma que no lo usa, se puede borrar ese archivo suelto |

## 8. Panel `/admin`

| # | Hallazgo | Estado |
|---|---|---|
| A1 | Gestionaba el inventario y la configuración del catálogo retirado | ✅ Reemplazado por la vista de cotizaciones (con estado) y mensajes (atendido/pendiente). Retirados `AdminProductList`, `AdminSettingsForm`, `/admin/configuracion` y `siteSettings.ts` |
| A2 | Sin roles | ✅ Lista de correos autorizados (ver S2) |
| A3 | Vista con sesión real | NO VERIFICADO (sin credenciales) |
| A4 | Comparte el layout público (Navbar/Footer visibles en el panel) | ❌ Pendiente menor |

## 9. Diseño y UX (seguimiento del 30-sep)

| Hallazgo | Estado |
|---|---|
| "Contacto" no estaba en el menú | ✅ Está |
| Menú completo solo desde 1280 px | ✅ Desde 1024 px |
| Botones píldora vs cuadrados | ✅ Unificados (cuadrados) en header y menú móvil |
| Celda vacía en "Cómo trabajamos" en tablet | ✅ El último paso ocupa 2 columnas |
| Espacio blanco entre QuoteCTA y footer | ✅ Quitado |
| "PDF, JPG, PNG" sin mencionar WEBP | ✅ Corregido |
| ContactForm sin respaldo por WhatsApp | ✅ Agregado |
| Inputs de 14 px (zoom en iOS) | ❌ Pendiente |
| `/servicios` con hero sin imagen | ❌ Pendiente |
| Botón flotante de WhatsApp en móvil | ❌ No existe; requiere aprobación del dueño |
| Logo SVG | ❌ No existe |
| Admin con layout público | ❌ Pendiente menor |

## 10. Contenido que requiere confirmación del dueño

- **Logos de terceros en los banners de las 5 líneas:** Schneider, ABB, Omron, Eaton, WIKA, Ashcroft, SICK, Banner, Panasonic, Airtac, entre otros. Son banners aprobados antes por el dueño, pero muestran marcas.
- **Ítems pedidos por el dueño que no están documentados en el catálogo** y por eso no se publicaron: transformadores de control, reguladores eléctricos y tableros eléctricos.
- **Hero de la home:** volvió a "Soluciones industriales para empresas que no pueden detenerse" (frase anterior del dueño). "CILINDROS NEUMÁTICOS A LA MEDIDA" quedó como título de la sección destacada.
- **Textos de aplicaciones** de cada línea (genéricos, sin marcas ni especificaciones).
- **Páginas legales:** borrador genérico, no revisado por un abogado.

## 11. Pendientes prioritarios

**Alta**
1. Cerrar los registros de Supabase Auth (S3). Lo hace el dueño, en 1 minuto.
2. Probar un envío real de cotización con adjunto en producción y revisarlo en `/admin` (§2).
3. Configurar el aviso de leads: Resend (`RESEND_API_KEY`, `LEAD_NOTIFY_EMAIL`, idealmente dominio verificado y `RESEND_FROM`) o confirmar `QUOTE_WEBHOOK_URL`.
4. Decidir hosting: quedarse en Vercel Pro o completar Cloudflare (`docs/CLOUDFLARE.md`).
5. Decidir si el bucket de adjuntos pasa a privado (S6).

**Media**
6. Imagen Open Graph general y OG por página (E2, E3); `LocalBusiness` (E5).
7. Rendimiento: medir con Lighthouse; no ocultar secciones hasta hidratar; aligerar `HeroScene` (R1–R4).
8. Alinear migraciones con la base real (B2).
9. `.gitattributes` (`* text=auto eol=lf`) para evitar cambios falsos por CRLF.
10. `CRON_SECRET` en Vercel/Cloudflare (S8).

**Baja**
11. Inputs de 16 px en móvil; hero de `/servicios` con imagen; botón flotante de WhatsApp (si se aprueba); logo SVG; layout propio del admin.
12. Limpiar código sin uso (`formatCurrency` y `slugify` en `utils.ts`, tipos del catálogo en `types/index.ts`, clases `.sku-tag` y `.spec-*`).


## Medición sin cookies — 3-oct-2026

Por solicitud del propietario, se sustituye la carga de GA4 y su aviso por Umami Cloud. Cuenta del propietario; plan Hobby: $0, 100.000 eventos/mes, un sitio y seis meses de retención, región Estados Unidos. Sitio real creado: `4bbea860-f2e7-4268-9476-190563eeab0a`; script oficial `https://cloud.umami.is/script.js`. Sin prueba de pago ni tarjeta. La cuenta GA4 anterior permanece disponible, pero no se carga en la web.

`CookielessAnalytics.tsx` manda vistas manuales y los cinco eventos existentes. Desactiva seguimiento automático para evitar duplicados y parámetros privados. Rutas y referrer sin query/hash; campos del formulario, adjuntos, texto de WhatsApp y URLs de contacto no se envían. Excluye admin y respeta DNT y rechazos anteriores. No publicidad, identificación de usuarios ni grabaciones. Privacidad actualizada con proveedor y retención.

Verificación local: typecheck, lint (solo aviso preexistente de postcss), build; 54 combinaciones de páginas y tamaños; prueba de analítica con colector simulado: una vista por navegación, un evento por clic, sin cookies ni datos privados, sin aviso, DNT/rechazo/admin y funcionamiento si se bloquea el colector. La aceptación técnica y las cifras del panel en producción deben verificarse después del despliegue. Los clics indican intención; no demuestran conversación ni venta. Entrega real del correo y seguimiento comercial siguen pendientes de prueba con el dueño.
# SEO orgánico, 3-oct-2026

Auditoría HTTP actual: 18 rutas de producción con 200, un H1, metadatos y canonical. Mapa de 48 intenciones y una página de válvulas preparada sobre oferta existente; mejoras conservadoras de navegación y datos estructurados. Ver `docs/SEO_ORGANICO_20261003.md` y su evidencia. Sin afirmar nuevas posiciones o ventas; métricas actuales de Search Console/Umami no obtenidas. Publicación pendiente de revisión.


## Publicación autorizada de Cilindros — 2026-10-04

El propietario aprobó la dirección Dynatech 3D v1 y autorizó expresamente publicar solo Cilindros con marca de agua de Dynatech. Entrega aislada desde `4daf297`; conserva la web pública de las demás categorías. Se mantienen rutas, datos comerciales, APIs, formularios, analítica, SEO y configuración de hosting. El encabezado oscuro se aplica exclusivamente a `/cilindros-neumaticos`. La prueba física en móvil continúa pendiente. Ver `docs/experiencia-3d/PUBLICACION-CILINDROS-V1.md` para validación.


### Acceso a Cilindros desde la portada — 2026-10-04

El propietario señaló que no encontraba la experiencia publicada desde la portada real. Se añade una entrada visible de Cilindros en 3D inmediatamente bajo el encabezado de inicio, y se identifica claramente el enlace en los menús desktop y móvil. Se conserva el hero comercial, WhatsApp, formularios, rutas y la experiencia 3D aprobada. No se incorpora ninguna escena nueva a otras categorías.

Validado antes de publicar: typecheck, lint (solo aviso previo), build; acceso desde la portada visible sin desplazar y enlaces de menú en 320, 390, 768, 1024 y 1440 px; llegada a Cilindros también sin JavaScript y con reduced-motion; 57 combinaciones comerciales y suite de analytics correctas. Evidencia en `docs/cilindros-premium/acceso-portada/local/verificacion.json`.


## WEB-030 · 30-oct-2026 · renovación comercial B2B local

Rama `web-b2b-20261030`, base origin/main `1a78844`, respaldo Git `backup/antes-b2b-20261030`. Sin publicación. Portada orientada a suministro bajo cotización y pedido; catálogo, rutas, APIs, WhatsApp y Umami conservados. Configuración de ubicación/servicios en `src/lib/operations.ts`, INACTIVA: dirección y horarios actuales siguen publicados en la vista previa. No se anunció mudanza. Cilindros conserva su diseño/modelo; corrección puntual del reposo de cámara a alta frecuencia.

Auditoría, checklist de mudanza, resultados y límites: `docs/b2b-20261030/AUDITORIA-Y-PLAN.md`, `RESULTADO.md` y `SUPABASE-LECTURA.md`. Supabase revisado solo en lectura mediante el plugin solicitado; sin claves ni cambios en producción.
