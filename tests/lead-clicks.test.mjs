import assert from "node:assert/strict";
import fs from "node:fs";
import { leadClickMethod } from "../src/lib/lead-clicks.ts";

const base = "https://www.dynatech.com.do/mecanizado";
const ids = { whatsappDigits: "18092844336", callDigits: "18098542800", email: "dynatechventas01@outlook.com" };

const whatsapp = [
  "https://wa.me/18092844336",
  "https://wa.me/18092844336?text=Hola%20Dynatech",
  "https://api.whatsapp.com/send?phone=18092844336",
  "https://api.whatsapp.com/send/?phone=%2B1%20809%20284%204336&text=privado",
  "https://web.whatsapp.com/send?phone=18092844336",
  "tel:+18092844336",
  "tel:+1 (809) 284-4336",
  "/cotizacion",
  "/cotizacion?svc=neumatico-reparar&item=Cilindro",
  "/cotizacion/correo",
  "https://www.dynatech.com.do/cotizacion?from=/mecanizado",
];

const email = [
  "mailto:dynatechventas01@outlook.com",
  "mailto:DynatechVentas01@outlook.com?subject=Cotizaci%C3%B3n&body=Hola",
  "/correo",
  "/correo?item=Cilindro%20neum%C3%A1tico",
  "https://mail.google.com/mail/?view=cm&fs=1&to=dynatechventas01@outlook.com&su=Cotizaci%C3%B3n&body=secreto",
  "https://outlook.live.com/mail/0/deeplink/compose?to=dynatechventas01@outlook.com&subject=Cotizaci%C3%B3n&body=secreto",
];

const phone = [
  "tel:+18098542800",
  "tel:+1 (809) 854-2800",
];

const ignore = [
  "tel:+18090000000",
  "mailto:otra@example.com",
  "mailto:cliente@planta.com",
  "https://mail.google.com/mail/?view=cm&to=otra@example.com",
  "/contacto",
  "/contacto#formulario",
  "/servicios",
  "https://www.dynatech.com.do/neumatica",
  "https://example.com/?phone=18092844336",
];

for (const href of whatsapp) assert.equal(leadClickMethod(href, base, ids), "whatsapp", href);
for (const href of phone) assert.equal(leadClickMethod(href, base, ids), "phone", href);
for (const href of email) assert.equal(leadClickMethod(href, base, ids), "email", href);
for (const href of ignore) assert.equal(leadClickMethod(href, base, ids), null, href);
assert.equal(leadClickMethod("https://wa.me/18098542800", base, ids), "whatsapp");

const pages = {
  "src/app/cilindros-neumaticos/page.tsx": {
    title: "Cilindro neumático y botellas. Cotiza por WhatsApp",
    description: "Fabricamos, reparamos y reconstruimos cilindros y botellas neumáticas en Santo Domingo. Cotiza por WhatsApp con plano, muestra o las medidas.",
  },
  "src/app/mecanizado/page.tsx": {
    title: "Taller industrial en Santo Domingo. Cotiza por WhatsApp",
    description: "Taller industrial en Santo Domingo con torno y fresadora. Mecanizamos piezas bajo plano o muestra. Cotiza por WhatsApp y te confirmamos alcance y plazo.",
  },
};

for (const [file, copy] of Object.entries(pages)) {
  const source = fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  assert.ok(source.includes(copy.title), file);
  assert.ok(source.includes(copy.description), file);
  assert.ok([...copy.title].length >= 50 && [...copy.title].length <= 60, `${[...copy.title].length} ${copy.title}`);
  assert.ok([...copy.description].length >= 140 && [...copy.description].length <= 155, `${[...copy.description].length} ${copy.description}`);
  assert.equal(/CNC|sin inventario|prueba de funcionamiento/i.test(`${copy.title} ${copy.description}`), false);
}

console.log("OK: generate_lead method para WhatsApp, llamadas, /cotizacion, mailto y correo");
