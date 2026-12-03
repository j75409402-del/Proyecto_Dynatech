// Portada: un H1 con las claves, carrusel accesible y sin frases retiradas.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const home = await readFile(new URL("../src/app/page.tsx", import.meta.url), "utf8");
const carousel = await readFile(new URL("../src/components/home/CategoryCarousel.tsx", import.meta.url), "utf8");

assert.ok(home.includes('const TITLE = "Proveedor industrial en República Dominicana: cilindros neumáticos, control, sensores, instrumentación y resistencias · Dynatech"'));
assert.ok(home.includes("ENVIO_PAIS"));
assert.ok(home.includes("ENVIO_FAQ"));
assert.equal(home.includes("<h1"), false);
assert.ok(home.includes("whatsappCylinderService()"));
assert.ok(home.includes('CorreoButton item="Cilindro neumático"'));
assert.equal(/<h1[\s>]/.test(carousel.match(/<h1[\s\S]*?<\/h1>/g)?.join("\n") ?? ""), true);
assert.equal((carousel.match(/<h1[\s>]/g) ?? []).length, 1);
assert.match(carousel, /Proveedor industrial en República Dominicana/);
assert.match(carousel, /Cilindros neumáticos/);
assert.match(carousel, /prefers-reduced-motion/);
assert.match(carousel, /priority:\s*true/);
assert.match(carousel, /loading:\s*"lazy"/);
assert.match(carousel, /whatsappGeneral\(\)/);
assert.match(carousel, /aria-label="Anterior"/);
assert.match(carousel, /aria-label="Siguiente"/);
assert.match(carousel, /Pausar/);

for (const href of ["/neumatica", "/control-electrico", "/sensores", "/instrumentacion", "/resistencias-electricas", "/cilindros-neumaticos"]) {
  assert.ok(carousel.includes(`href: "${href}"`), href);
}

const banned = /sin inventario|prueba de funcionamiento|CNC|gabinete|iso-32|antes-cilindro|despues-cilindro/i;
assert.equal(banned.test(home), false);
assert.equal(banned.test(carousel), false);
assert.equal(carousel.includes("/banners/control-electrico.webp"), false);
assert.equal(carousel.includes("controles-electricos.jpg"), false);
assert.ok(carousel.includes("Válvulas, unidades FRL, mangueras y fittings."));
assert.ok(carousel.includes("Breakers, contactores, relés y protecciones."));
assert.ok(carousel.includes("Inductivos, capacitivos, fotoeléctricos y de presión."));
assert.ok(carousel.includes("Manómetros con y sin glicerina, termómetros y medidores."));
assert.equal(carousel.includes("ifm"), false);

console.log("OK: portada con un H1, carrusel de seis líneas y sin las fotos prohibidas");
