# DESIGN.md — Layout y Design Tokens de Dynatech

Guía obligatoria para cualquier cambio visual en `dynatech.com.do`.
Sitio B2B industrial, bajo cotización, en español de República Dominicana.
La identidad aprobada manda: fondo blanco, rejilla sutil, azul marino `#0F172A`, rojo del logo `#C70C1B`, IBM Plex, fotos reales del taller.

Los valores de esta guía salen de `src/app/globals.css` y `tailwind.config.ts`. Si un token y el CSS discrepan, se corrige el CSS o se actualiza este archivo en el mismo cambio. No se inventa una paleta nueva.

## 1. Qué se adopta de cada guía

El enfoque principal es **Apple HIG + Material Design 3** para layout responsive y jerarquía visual, más la **escala base 4 px** y el **orden técnico B2B** de Fluent 2 y Carbon.

### Apple Human Interface Guidelines — Layout
Fuente: https://developer.apple.com/design/human-interface-guidelines/layout

- Ordenar el contenido por importancia: lo esencial arriba y al inicio del sentido de lectura.
- Alinear elementos para que se puedan escanear; la alineación comunica relación.
- Agrupar lo relacionado con espacio, no con adornos.
- Divulgación progresiva: no mostrar de entrada todo el detalle ni repetir la misma acción.
- Adaptar el layout al espacio disponible (compacto / regular), no a un modelo de teléfono concreto.
- Márgenes laterales de 16 px en ancho compacto.
- Área táctil mínima recomendada: **44 × 44 pt**.

### Material Design 3 — Layout
Fuentes: https://m3.material.io/foundations/layout/canonical-examples/overview y https://m3.material.io/foundations/layout/breakpoints

- Diseñar por breakpoints, no por un dispositivo.
- Compacto (&lt; 600 dp): un solo panel, márgenes de 16 dp.
- Medio (600–839) y expandido (840–1199): márgenes de 24 dp; dos paneles solo si el contenido no es denso.
- Grande (1200–1599): el tablero de Dynatech (filtros + grilla) puede usar dos paneles.
- Al cruzar un breakpoint, decidir qué se revela, se apila, se redimensiona o se reordena.
- Feed / grilla de tarjetas para las familias de cada línea; panel de apoyo para filtros en escritorio.

### Microsoft Fluent 2 — Layout
Fuente: https://fluent2.microsoft.design/layout

- Unidad base de **4 px**.
- La proximidad agrupa; más espacio baja la relación percibida.
- El espacio en blanco crea jerarquía y deja descansar la vista en páginas técnicas.
- Grilla de columnas, gutters y márgenes; alinear bordes izquierdos del header, la barra de líneas y el contenido.
- En responsive: reordenar, redimensionar, reflujo y divulgación progresiva.
- Área táctil web/iOS: 44 × 44.

### IBM Carbon — Spacing
Fuente: https://carbondesignsystem.com/building-blocks/foundations/spacing/overview

- Escala en múltiplos de 2, 4 y 8, adecuada para información técnica B2B.
- El espacio entre bloques de página salta de escalón en cada breakpoint; el token no cambia solo.
- Una sección puede ser densa; la página entera no debe verse saturada.
- Preferir tokens de la escala. Un valor fuera de escala es excepción, no costumbre.

### Atlassian Design System — Spacing
Fuente: https://atlassian.design/foundations/spacing

- Base 8 px, con medios pasos de 4 px.
- El mismo ritmo de espacio en todas las páginas: header, hero, tarjetas, cierre.
- Agrupar por similitud y por proximidad.
- Jerarquía con tamaño y aire, no con el mismo peso visual en todo.
- Ajuste óptico menor permitido si un logo o una foto desbalancean la fila.

### Ant Design — Layout
Fuente: https://ant.design/docs/spec/layout/

- Lienzo de referencia: **1440 px** de ancho (también se verifica 1024 y 390).
- Layout arriba–abajo: márgenes laterales mínimos; el contenido central escala hasta `max-w-7xl` (80 rem).
- Unidad de grilla 8 px; en vistas con datos (familias de línea) la grilla se mantiene limpia y alineada.
- Definir con claridad qué zona es fluida y qué zona es fija (filtros 230 px + grilla).

## 2. Design Tokens

### Color
| Token | Valor | Uso |
|---|---|---|
| `signal` | `#C70C1B` | Rojo del logo oficial, CTA principal, acentos |
| `signal-hover` | `#A30A16` | Hover del rojo |
| `signal-soft` | `#FEE7EB` | Fondo suave de acento |
| `navy` | `#0F172A` | Barra superior, tarjetas oscuras, texto de la portada corporativa |
| `surface` | `#0B0D10` | Texto principal / cierre oscuro |
| `ink` | `#14171B` | Texto de UI (`--ink`) |
| `steel` | `#5C656E` | Texto secundario (`--steel`) |
| `paper` | `#F4F5F6` / `#F8FAFC` | Fondos alternos |
| `line` | `#D8DBDE` / `#E2E8F0` | Divisores |
| `carbon` | `#FFFFFF` | Fondo de página |
| `whatsapp` | `#16A34A` | Solo el botón de envío por WhatsApp ya existente |

El rojo vigente desde el 17-nov-2026 es `#C70C1B`.

### Tipografía
| Token | Valor |
|---|---|
| Familia texto | IBM Plex Sans (`--font-sans`) |
| Familia display | IBM Plex Sans (`--font-display`) |
| Familia datos / eyebrow | IBM Plex Mono (`--font-mono`) |
| Cuerpo | 15–16 px, line-height ~1.5 |
| Eyebrow | 12 px, tracking amplio, mayúsculas |
| H1 portada | `clamp(2rem, 4.4vw, 3.55rem)` |
| H1 de línea / taller | `clamp(1.65rem, 2.5vw, 2.25rem)` en cilindros; hero de línea según `PageHero` |

### Espaciado (base 4 px / 8 px)
| Token | px | Uso típico |
|---|---|---|
| `space-1` | 4 | Separación mínima interna |
| `space-2` | 8 | Gap de chips, icono + texto |
| `space-3` | 12 | Gap de tarjetas en móvil, padding de control |
| `space-4` | 16 | Margen lateral móvil, padding de tarjeta |
| `space-5` | 20 | |
| `space-6` | 24 | Margen tablet, gap de sección compacta |
| `space-8` | 32 | Gap de grilla de escritorio, padding de contenedor `lg` |
| `space-10` | 40 | |
| `space-12` | 48 | |
| `space-16` | 64 | Separación amplia de sección |

### Radios
| Token | Valor | Uso |
|---|---|---|
| Industrial | 0–4 px | Botones `btn-*`, tarjetas `card`, taller `.ta-*` |
| Portada corporativa | 8–16 px | Solo el sistema `.hc-*` ya aprobado |
| No mezclar | — | Una página no introduce radios nuevos fuera de su sistema |

### Contenedor y márgenes
| Token | Valor |
|---|---|
| Contenedor | `.container-max` = `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| Margen compacto | 16 px (`px-4`) |
| Margen ≥ 640 px | 24 px (`sm:px-6`) |
| Margen ≥ 1024 px | 32 px (`lg:px-8`) |
| Ancho máximo | 80 rem (1280 px) centrado |

Todo bloque de página (logo, barra de líneas, H1, grilla, pie) comparte el borde izquierdo de `.container-max`. Una regla CSS no puede anular el padding horizontal del contenedor.

### Breakpoints de verificación
| Nombre | Ancho | Alto de prueba | Qué debe cumplirse |
|---|---|---|---|
| Móvil | 390 px | 844 px | Sin corte horizontal; táctil ≥ 44 px; título + CTA arriba del pliegue |
| Laptop | 1024 px | 768 px | Header compacto en filas limpias; barra de líneas alineada |
| Escritorio | 1440 px | 900 px | Contenedor centrado; menú y H1 en el mismo eje |

Breakpoints de código ya usados: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. El tablero de familias pasa a dos paneles desde 900 px.

### Header
| Pieza | Alto |
|---|---|
| Barra de utilidad (desde `md`) | ~40 px; una sola línea |
| Fila del logo | 72 px (64 px al hacer scroll) |
| Barra de líneas (desde `lg`) | ~48–54 px; una sola línea |
| Header completo en escritorio | ≤ 176 px |
| Header a 1024 px | compacto: utilidad + logo + líneas, sin crecer a ~228 px |

### Táctil
- Móvil: controles interactivos ≥ **44 × 44 px**.
- El icono puede ser menor; el área pulsable no.
- Chips de filtro, ítems de menú, CTA y enlaces de teléfono cumplen ese mínimo.

## 3. Reglas obligatorias de layout

1. **Alineación al contenedor.** Logo, “Inicio”, H1 y cuerpo empiezan en el mismo eje izquierdo de `.container-max`.
2. **Sin desbordamiento horizontal en móvil.** `overflow-x: hidden` en `html/body` no autoriza recortar tarjetas. Un hijo ancho no puede ensanchar la pista de una grilla: `min-width: 0` y `max-width: 100%` en columnas; el scroll horizontal, si hace falta, queda dentro de la barra de chips.
3. **Título + CTA principal arriba del pliegue** en `/`, `/cilindros-neumaticos`, `/servicios` y las páginas de línea. En móvil el H1 y “Cotizar por WhatsApp” van antes que la foto grande.
4. **Divulgación progresiva.** No apilar dos CTA de WhatsApp seguidos. En la portada móvil, “Nuestras líneas” se escanea pronto; el bloque de cotización rápida no repite el botón que ya está en el hero.
5. **Un contenedor, un ritmo.** Espaciado de la escala 4/8. No introducir márgenes sueltos que desalienen una página respecto de las demás.
6. **Grilla de datos.** En las 5 líneas, filtros y tarjetas caben en 390 px: dos columnas completas, CTA visible, chips desplazables solo en su barra.
7. **Header estable.** A 1024 px la barra superior y la barra de líneas no saltan a dos líneas.
8. **Verificación visual.** Antes de dar por cerrado un cambio de página o componente: 390 px, 1024 px y 1440 px. Revisar corte, alineación y pliegue.
9. **Identidad.** No restaurar catálogo de SKUs, no publicar precios, no añadir un segundo teléfono, no mencionar CNC, gabinetes eléctricos ni “prueba de funcionamiento”.
10. **Estático.** Las páginas públicas siguen prerenderizadas. No leer `headers()` en layouts públicos.

## 4. Componentes de referencia

| Pieza | Archivo | Notas de layout |
|---|---|---|
| Header | `src/components/layout/Navbar.tsx` | Utilidad + logo + `.line-nav` dentro de `.container-max` |
| Portada | `src/components/home/HomeCorporate.tsx` | Hero, líneas, cotización |
| Cotización rápida | `src/components/home/QuoteRapida.tsx` | En móvil no duplicar el CTA del hero |
| Cilindros | `src/components/taller/TallerA.tsx` | Copy y CTA antes de la foto en móvil |
| Familias | `src/components/catalog/CatalogBoard.tsx` | Chips contenidos; grilla `minmax(0, 1fr)` |
| Migas | `src/components/layout/Breadcrumbs.tsx` | En móvil pueden usar una etiqueta corta; el H1 no cambia |

## 5. Checklist antes de cerrar un cambio visual

- [ ] Leí este archivo y `AGENTS.md`.
- [ ] El cambio usa tokens y clases existentes.
- [ ] 390 / 1024 / 1440 revisados.
- [ ] Sin scroll horizontal de página.
- [ ] CTA principal visible sin cazar el scroll en las páginas prioritarias.
- [ ] `npx tsc --noEmit`, `npm run lint` y `npm run build` pasan.
