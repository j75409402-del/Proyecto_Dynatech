// SEO/AEO de las líneas (18-dic-2026). Frases de Search Console en el HTML fuente,
// señal de cotización y la redirección de reparación que no se convierte en página nueva.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { access } from "node:fs/promises";

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

const banned = /CNC|gabinetes eléctricos|sin inventario|prueba de funcionamiento/i;

const pages = {
  "src/app/(es)/cilindros-neumaticos/page.tsx": ["botellas neumáticas", "cilindro de aire", "WhatsApp o correo", "Santo Domingo"],
  "src/app/(es)/neumatica/page.tsx": ["electroválvulas", "unidades FRL", "conexiones y mangueras", "WhatsApp o correo"],
  "src/app/(es)/valvulas-neumaticas/page.tsx": ["Electroválvulas", "válvulas neumáticas", "WhatsApp o correo"],
  "src/app/(es)/sellos-y-componentes/page.tsx": ["Sellos para cilindros", "WhatsApp o correo"],
  "src/app/(es)/sensores/page.tsx": ["inductivos, capacitivos y fotoeléctricos", "finales de carrera", "proximidad", "WhatsApp o correo"],
  "src/app/(es)/control-electrico/page.tsx": ["contactor con relé térmico", "breakers industriales y tipo DIN", "WhatsApp o correo"],
  "src/app/(es)/breakers/page.tsx": ["Breakers industriales", "breaker tipo DIN", "WhatsApp o correo"],
  "src/app/(es)/resistencias-electricas/page.tsx": ["bandas de calor", "se mandan a fabricar", "WhatsApp o"],
  "src/app/(es)/instrumentacion/page.tsx": ["instrumentación industrial en Santo Domingo", "WhatsApp o correo"],
  "src/app/(es)/cilindros-hidraulicos/page.tsx": ["cilindros hidráulicos", "Santo Domingo", "WhatsApp o correo"],
  "src/app/(es)/mecanizado/page.tsx": ["Torno y fresadora en Santo Domingo", "WhatsApp o correo"],
  "src/app/(es)/servicios/page.tsx": ["Reparación y reconstrucción de cilindros neumáticos en Santo Domingo", "Reparación y reconstrucción de cilindros neumáticos", "Santo Domingo, República Dominicana", "WhatsApp o correo"],
};

for (const [file, phrases] of Object.entries(pages)) {
  const text = await source(file);
  for (const phrase of phrases) assert.ok(text.includes(phrase), `${file} no incluye «${phrase}»`);
  assert.equal(banned.test(text), false, file);
}

const shop = await source("src/lib/servicios.ts");
assert.ok(shop.includes("Torno y fresadora en Santo Domingo"));
assert.equal(/fresadora CNC|torno CNC|centro de mecanizado/i.test(shop), false);

const config = await source("next.config.mjs");
assert.match(config, /source:\s*"\/reparacion-cilindros-neumaticos",\s*destination:\s*"\/servicios"/);

let repairPage = false;
try {
  await access(new URL("../src/app/reparacion-cilindros-neumaticos/page.tsx", import.meta.url));
  repairPage = true;
} catch { /* la URL sigue siendo la redirección */ }
assert.equal(repairPage, false, "no crear /reparacion-cilindros-neumaticos: ya redirige a /servicios");

const sitemap = await source("src/app/sitemap.ts");
assert.equal(sitemap.includes("/reparacion-cilindros-neumaticos"), false);
assert.match(sitemap, /const UPDATED = new Date\("2026-12-17"\)/);

const valvulas = await source("src/app/(es)/valvulas-neumaticas/page.tsx");
assert.match(valvulas, /const title = "Válvulas neumáticas y electroválvulas en Santo Domingo · Dynatech"/);

const sensores = await source("src/lib/soluciones.ts");
assert.match(sensores, /Sensores industriales inductivos, capacitivos y fotoeléctricos en Santo Domingo\./);

const homeTitle = "Proveedor industrial en Santo Domingo: cilindros neumáticos · Dynatech";
const aplicacionesTitle = "Aplicaciones industriales en Santo Domingo · Dynatech";
const nosotrosTitle = "Dynatech, proveedor industrial en Santo Domingo";
const home = await source("src/app/(es)/page.tsx");
assert.ok(home.includes(`const TITLE = "${homeTitle}"`));
assert.ok(homeTitle.length <= 70, String(homeTitle.length));

const aplicaciones = await source("src/app/(es)/aplicaciones/page.tsx");
assert.ok(aplicaciones.includes(`const title = "${aplicacionesTitle}"`));
assert.ok(aplicacionesTitle.length <= 65, String(aplicacionesTitle.length));

const nosotros = await source("src/app/(es)/nosotros/page.tsx");
assert.ok(nosotros.includes(`const title = "${nosotrosTitle}"`));
assert.ok(nosotrosTitle.length <= 65, String(nosotrosTitle.length));

const cilindros = await source("src/app/(es)/cilindros-neumaticos/page.tsx");
assert.match(cilindros, /title=\{seoTitle\}/);
assert.match(cilindros, /<Link href="\/servicios">reparación de cilindros neumáticos<\/Link>/);
assert.match(home, /<Link href="\/servicios">reparación de cilindros neumáticos<\/Link>/);
const sellos = await source("src/app/(es)/sellos-y-componentes/page.tsx");
assert.match(sellos, /<Link href="\/servicios"[^>]*>reparación de cilindros neumáticos<\/Link>/);

console.log("OK: frases de búsqueda en las líneas, sin página nueva de reparación");
