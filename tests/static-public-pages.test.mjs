// Las páginas públicas tienen que poder prerenderizarse. Leer headers() en el
// layout las vuelve dinámicas y, en Cloudflare Workers Free, el SSR supera el
// límite de CPU (error 1102).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

const guarded = [
  "src/components/layout/SiteDocument.tsx",
  "src/components/layout/Footer.tsx",
  "src/app/(es)/layout.tsx",
  "src/app/en/layout.tsx",
  "src/app/(es)/not-found.tsx",
  "src/app/en/not-found.tsx",
];

for (const file of guarded) {
  const text = await source(file);
  assert.equal(text.includes("next/headers"), false, `${file} no debe importar next/headers`);
  assert.equal(/await headers\(/.test(text), false, `${file} no debe llamar headers()`);
}

const spanish = await source("src/app/(es)/layout.tsx");
const english = await source("src/app/en/layout.tsx");
assert.ok(spanish.includes('locale="es"'));
assert.ok(english.includes('locale="en"'));

const document = await source("src/components/layout/SiteDocument.tsx");
assert.ok(document.includes('lang={english ? "en" : "es-DO"}'));

console.log("OK: layouts públicos sin headers(); el idioma sale de cada árbol de rutas");
