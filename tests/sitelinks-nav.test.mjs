// Barra, portada y sitemap: las cuatro líneas, en ese orden. /catalogo redirige.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

const links = await source("src/lib/line-links.ts");
const navbar = await source("src/components/layout/Navbar.tsx");
const home = await source("src/app/page.tsx");
const sitemap = await source("src/app/sitemap.ts");
const redirects = await source("next.config.mjs");
const mecanizado = await source("src/lib/servicios.ts");

const order = [
  'href: "/cilindros-neumaticos"',
  'label: "Sensores"',
  'label: "Control eléctrico"',
  'label: "Resistencias eléctricas"',
];
let cursor = 0;
for (const piece of order) {
  const at = links.indexOf(piece, cursor);
  assert.ok(at > cursor, piece);
  cursor = at;
}
assert.ok(navbar.includes("PRIMARY_LINES"));
assert.ok(home.includes("PRIMARY_LINES"));
assert.equal(navbar.includes("Catálogo completo"), false);
assert.equal(navbar.includes("Mecanizado de piezas"), false);
assert.equal(home.includes('href="/catalogo"'), false);
assert.equal(sitemap.includes('"/catalogo"'), false);
assert.ok(redirects.includes('{ source: "/catalogo", destination: "/", statusCode: 301 }'));
assert.ok(mecanizado.includes('h1: "Taller industrial"'));
assert.equal(mecanizado.includes('h1: "Mecanizado de piezas"'), false);

console.log("OK: cuatro líneas en la barra y la portada; /catalogo redirige");
