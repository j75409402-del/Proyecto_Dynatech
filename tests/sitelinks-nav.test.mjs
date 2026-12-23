// Barra y portada: cilindros, neumática, sensores, instrumentación, control, resistencias, mecanizado. /catalogo redirige.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

const links = await source("src/lib/line-links.ts");
const english = await source("src/lib/i18n/nav-en.ts");
const navbar = await source("src/components/layout/Navbar.tsx");
const home = await source("src/app/(es)/page.tsx");
const sitemap = await source("src/app/sitemap.ts");
const redirects = await source("next.config.mjs");
const mecanizado = await source("src/lib/servicios.ts");

function assertOrder(sourceText, pieces) {
  let cursor = 0;
  for (const piece of pieces) {
    const at = sourceText.indexOf(piece, cursor);
    assert.ok(at > cursor, piece);
    cursor = at;
  }
}

const primary = links.slice(links.indexOf("export const PRIMARY_LINES = ["), links.indexOf("] as const;"));
assertOrder(primary, [
  'href: "/cilindros-neumaticos"',
  'href: "/neumatica", label: "Neumática"',
  'href: "/sensores", label: "Sensores"',
  'href: "/instrumentacion", label: "Instrumentación"',
  'label: "Control eléctrico"',
  'label: "Resistencias eléctricas"',
  'href: "/mecanizado", label: "Mecanizado de piezas"',
]);
assert.equal(primary.includes("/valvulas-neumaticas"), false);
assert.equal(primary.includes("/sellos-y-componentes"), false);
assert.equal(primary.includes('label: "Sensores"'), true);

const secondary = links.slice(links.indexOf("export const SECONDARY_NAV = ["), links.indexOf("export const TALLER_LINE_LINKS"));
assert.equal(secondary.includes("/instrumentacion"), false);
assert.equal(secondary.includes("/valvulas-neumaticas"), false);
assert.equal(secondary.includes("/sellos-y-componentes"), false);
assert.equal(secondary.includes("/mecanizado"), false);
assert.equal(secondary.includes("Taller industrial"), false);

const primaryEn = english.slice(english.indexOf("export const PRIMARY_LINES_EN = ["), english.indexOf("] as const;"));
assertOrder(primaryEn, [
  'href: "/en/pneumatic-cylinders"',
  'href: "/en/pneumatics", label: "Pneumatics"',
  'href: "/en/sensors", label: "Sensors"',
  'href: "/en/instrumentation", label: "Instrumentation"',
  'label: "Electrical control"',
  'label: "Electric heating elements"',
  'href: "/en/industrial-machine-shop", label: "Parts machining"',
]);
assert.equal(primaryEn.includes("/en/pneumatic-valves"), false);
assert.equal(primaryEn.includes("/en/seals-and-components"), false);

const secondaryEn = english.slice(english.indexOf("export const SECONDARY_NAV_EN = ["), english.indexOf("] as const;", english.indexOf("export const SECONDARY_NAV_EN")));
assert.equal(secondaryEn.includes("/en/instrumentation"), false);
assert.equal(secondaryEn.includes("/en/pneumatic-valves"), false);
assert.equal(secondaryEn.includes("/en/seals-and-components"), false);
assert.equal(secondaryEn.includes("/en/industrial-machine-shop"), false);
assert.ok(navbar.includes("PRIMARY_LINES"));
assert.ok(home.includes("PRIMARY_LINES"));
assert.equal(navbar.includes("Catálogo completo"), false);
assert.equal(navbar.includes("Mecanizado de piezas"), false);
assert.equal(home.includes('href="/catalogo"'), false);
assert.equal(sitemap.includes('"/catalogo"'), false);
assert.ok(redirects.includes('{ source: "/catalogo", destination: "/", statusCode: 301 }'));
assert.ok(mecanizado.includes('h1: "Taller industrial"'));
assert.equal(mecanizado.includes('h1: "Mecanizado de piezas"'), false);

console.log("OK: neumática en la barra, después de cilindros; /catalogo redirige");
