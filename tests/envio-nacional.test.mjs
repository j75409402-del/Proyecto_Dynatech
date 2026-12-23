// Envíos a toda República Dominicana: texto confirmado, área servida y metadatos protegidos.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ENVIO_FAQ, ENVIO_PAIS } from "../src/lib/entrega.ts";

assert.equal(ENVIO_PAIS, "Enviamos a toda República Dominicana");
assert.deepEqual(ENVIO_FAQ, {
  q: "¿Hacen envíos fuera de Santo Domingo?",
  a: "Sí, enviamos a todo el país. Escríbanos por WhatsApp para coordinar.",
});
assert.equal(/gratis|transportista|courier|CNC|sin inventario|prueba de funcionamiento/i.test(`${ENVIO_PAIS} ${ENVIO_FAQ.q} ${ENVIO_FAQ.a}`), false);

async function source(path) {
  return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

const cilindros = await source("src/app/(es)/cilindros-neumaticos/page.tsx");
assert.ok(cilindros.includes('const title = LINEA_CILINDROS'));
assert.ok(cilindros.includes("Cilindros neumáticos, botellas neumáticas y cilindro de aire en Santo Domingo. Fabricación y reparación. Cotiza con código o foto por WhatsApp o correo."));
assert.ok(cilindros.includes("notes={[\"Aunque el original ya no se consiga\", ENVIO_PAIS]}"));
assert.ok(cilindros.includes("ENVIO_FAQ"));
assert.ok(cilindros.includes("areaServed: AREA_SERVED_RD"));

const mecanizado = await source("src/app/(es)/mecanizado/page.tsx");
assert.ok(mecanizado.includes('const title = "Torno y fresadora en Santo Domingo · Dynatech"'));
assert.ok(mecanizado.includes("Torno y fresadora en Santo Domingo. Mecanizamos piezas bajo plano o muestra. Cotiza con el plano o fotos por WhatsApp o correo."));

const seo = await source("src/lib/seo.ts");
assert.ok(seo.includes('name: "República Dominicana"'));
assert.ok(seo.includes('identifier: "DO"'));
assert.ok(seo.includes('"@type": "Country" as const'));

const constants = await source("src/lib/constants.ts");
assert.ok(constants.includes('streetAddress: "Av. Rómulo Betancourt 2158"'));
assert.ok(constants.includes('locality: "Santo Domingo"'));

const home = await source("src/app/(es)/page.tsx");
assert.ok(home.includes("ENVIO_PAIS"));
assert.ok(home.includes("ENVIO_FAQ"));
assert.ok(home.includes('const TITLE = "Proveedor industrial en Santo Domingo: cilindros neumáticos · Dynatech"'));

for (const file of [
  "src/components/layout/SiteDocument.tsx",
  "src/app/(es)/neumatica/page.tsx",
  "src/app/(es)/servicios/page.tsx",
  "src/app/(es)/breakers/page.tsx",
  "src/app/(es)/valvulas-neumaticas/page.tsx",
  "src/components/soluciones/SolucionPage.tsx",
  "src/components/IndustrialServicePage.tsx",
]) {
  const text = await source(file);
  assert.ok(text.includes("areaServed: AREA_SERVED_RD") || text.includes("AREA_SERVED_RD_EN : AREA_SERVED_RD"), file);
  assert.equal(text.includes('areaServed: "República Dominicana"'), false, file);
}

const neumatica = await source("src/app/(es)/neumatica/page.tsx");
assert.ok(neumatica.includes("streetAddress: CONTACT.streetAddress"));
assert.ok(neumatica.includes('addressCountry: "DO"'));
assert.ok(neumatica.includes("ENVIO_FAQ"));

assert.ok((await source("src/components/page/TrustStrip.tsx")).includes('className="home-trust-ship">{english ? ENVIO_PAIS_EN : ENVIO_PAIS}'));
assert.ok((await source("src/components/layout/Footer.tsx")).includes('{english ? "Shipping" : "Envíos"}'));
assert.ok((await source("src/components/layout/Footer.tsx")).includes("{CONTACT.address}"));
assert.ok((await source("src/app/(es)/contacto/page.tsx")).includes("ENVIO_PAIS"));
assert.ok((await source("src/app/(es)/contacto/page.tsx")).includes("{CONTACT.address}"));
assert.ok((await source("src/components/page/FaqBlock.tsx")).includes("ENVIO_FAQ"));

console.log("OK: envíos a toda República Dominicana, con la sede de Santo Domingo y sin tocar los metadatos protegidos");
