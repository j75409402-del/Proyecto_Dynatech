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
  "src/app/cilindros-neumaticos/page.tsx": ["botellas neumáticas", "cilindro de aire", "WhatsApp o correo", "Santo Domingo"],
  "src/app/neumatica/page.tsx": ["electroválvulas", "unidades FRL", "conexiones y mangueras", "WhatsApp o correo"],
  "src/app/valvulas-neumaticas/page.tsx": ["Electroválvulas", "válvulas neumáticas", "WhatsApp o correo"],
  "src/app/sellos-y-componentes/page.tsx": ["Sellos para cilindros", "WhatsApp o correo"],
  "src/app/sensores/page.tsx": ["inductivos, capacitivos y fotoeléctricos", "finales de carrera", "proximidad", "WhatsApp o correo"],
  "src/app/control-electrico/page.tsx": ["contactor con relé térmico", "breakers industriales y tipo DIN", "WhatsApp o correo"],
  "src/app/breakers/page.tsx": ["Breakers industriales", "breaker tipo DIN", "WhatsApp o correo"],
  "src/app/resistencias-electricas/page.tsx": ["bandas de calor", "se mandan a fabricar", "WhatsApp o"],
  "src/app/instrumentacion/page.tsx": ["instrumentación industrial en Santo Domingo", "WhatsApp o correo"],
  "src/app/cilindros-hidraulicos/page.tsx": ["cilindros hidráulicos", "Santo Domingo", "WhatsApp o correo"],
  "src/app/mecanizado/page.tsx": ["Torno y fresadora en Santo Domingo", "WhatsApp o correo"],
  "src/app/servicios/page.tsx": ["Reparación de cilindros neumáticos en Santo Domingo", "WhatsApp o correo"],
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

console.log("OK: frases de búsqueda en las líneas, sin página nueva de reparación");
