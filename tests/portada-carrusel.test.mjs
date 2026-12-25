// Portada: un H1 aprobado, líneas reales, cotización en 1 paso y sin frases retiradas.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const home = await readFile(new URL("../src/app/(es)/page.tsx", import.meta.url), "utf8");
const hero = await readFile(new URL("../src/components/home/HomeCorporate.tsx", import.meta.url), "utf8");
const quote = await readFile(new URL("../src/components/home/QuoteRapida.tsx", import.meta.url), "utf8");
const carousel = await readFile(new URL("../src/components/home/CategoryCarousel.tsx", import.meta.url), "utf8");

assert.ok(home.includes('const TITLE = "Proveedor industrial en Santo Domingo: cilindros neumáticos · Dynatech"'));
assert.ok(home.includes("ENVIO_PAIS"));
assert.ok(home.includes("ENVIO_FAQ"));
assert.ok(home.includes("HomeCorporate"));
assert.equal((hero.match(/<h1[\s>]/g) ?? []).length, 1);
assert.match(hero, /Cilindros neumáticos y <em>suministros industriales<\/em> en Santo Domingo/);
assert.match(hero, /Fabricamos y reparamos cilindros neumáticos e hidráulicos\. Cotiza rápido por foto o código\./);
assert.ok(home.includes("whatsappCylinderService()"));
assert.ok(home.includes('CorreoButton item="Cilindro neumático"'));
assert.match(quote, /Foto de la placa/);
assert.match(quote, /Toma una foto de la placa del equipo/);
assert.match(quote, /Escribe el código o la referencia/);
assert.match(quote, /WhatsApp 809-284-4336/);
assert.match(quote, /https:\/\/wa\.me\/\$\{CONTACT\.whatsapp\}/);
assert.match(quote, /Cotizar por WhatsApp/);
assert.match(quote, /cotizaciones|CONTACT\.email/);

for (const href of ["/neumatica", "/control-electrico", "/sensores", "/instrumentacion", "/resistencias-electricas", "/cilindros-neumaticos"]) {
  assert.ok(hero.includes(`href="${href}"`), href);
}

const banned = /sin inventario|prueba de funcionamiento|CNC|gabinete|iso-32|antes-cilindro|despues-cilindro|809-854-2800/i;
assert.equal(banned.test(home), false);
assert.equal(banned.test(hero), false);
assert.equal(banned.test(quote), false);
assert.equal(banned.test(carousel), false);

// El carrusel sigue en /en.
assert.match(carousel, /Proveedor industrial en República Dominicana/);
assert.match(carousel, /prefers-reduced-motion/);

console.log("OK: portada corporativa con un H1, líneas reales y cotización en 1 paso");
