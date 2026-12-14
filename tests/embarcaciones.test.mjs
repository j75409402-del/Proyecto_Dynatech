// Sección de embarcaciones en /cilindros-neumaticos: texto del dueño, mismo puente de WhatsApp.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../src/app/cilindros-neumaticos/page.tsx", import.meta.url), "utf8");
const constants = await readFile(new URL("../src/lib/constants.ts", import.meta.url), "utf8");

const title = "Fabricación y reparación de cilindros neumáticos e hidráulicos";
const description =
  "Fabricación y reparación de cilindros neumáticos en Santo Domingo. Los hidráulicos se reparan y fabrican en el mismo taller, como complemento. Plano, muestra o medidas. Cotiza por WhatsApp.";
const heading = "Reparación de cilindros neumáticos para embarcaciones";
const paragraph =
  "En Dynatech reparamos y reconstruimos cilindros neumáticos de botes y embarcaciones en nuestro taller de Santo Domingo. Evaluamos cada cilindro y reemplazamos sellos y componentes desgastados para que vuelva a funcionar correctamente. Si la pieza no se puede recuperar, fabricamos una nueva con las mismas especificaciones. Envíenos una foto o las medidas del cilindro por WhatsApp y le confirmamos el alcance y el plazo.";

assert.ok(source.includes("const title = LINEA_CILINDROS"), "el title de la página cambió");
assert.ok(constants.includes(title), "la frase de cilindros no está en constants");
assert.ok(source.includes(description), "la meta description cambió");
assert.equal(source.split(heading).length - 1, 1, "el H2 debe aparecer una sola vez");
assert.ok(source.includes(`<h2 id="reparacion-embarcaciones" className="ta-h2">${heading}</h2>`));
assert.equal(source.split(paragraph).length - 1, 1, "el párrafo vive en una sola constante");
assert.ok(source.includes(`a: EMBARCACIONES`), "la FAQ debe usar el mismo párrafo");
assert.ok(source.includes('whatsappService("neumatico-reparar", "Cilindro neumático de embarcación")'));
assert.ok(source.includes(">Cotizar por WhatsApp<span"));

const section = source.slice(source.indexOf('<section className="ta-sec is-tint" id="embarcaciones"'), source.indexOf('id="interior-cilindro"'));
assert.ok(section.startsWith('<section className="ta-sec is-tint" id="embarcaciones"'));
assert.ok(section.includes(heading));
assert.ok(section.includes("{EMBARCACIONES}"));
assert.equal(/CNC|sin inventario|prueba de funcionamiento|gabinete|\$|precio/i.test(section), false);

console.log("OK: sección de embarcaciones con el texto aprobado y el puente de WhatsApp");
