import assert from 'node:assert/strict';
import { writeFile, mkdir } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'file:///C:/Users/senm1/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');

const base = process.env.TEST_BASE_URL || 'http://localhost:3198';
const browser = await chromium.launch({ ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : { channel: 'msedge' }), headless: true });
const page = await browser.newPage();
// Las verificaciones locales no deben contaminar la analítica del negocio.
await page.route('https://cloud.umami.is/**', route => route.abort());
const errors = [];
const checks = [];
page.on('pageerror', e => errors.push(e.message));
await mkdir('docs/seo-verificacion', { recursive: true });
try {
  const sitemap = await (await page.request.get(`${base}/sitemap.xml`)).text();
  const routes = [...sitemap.matchAll(/<loc>https:\/\/www\.dynatech\.com\.do([^<]*)<\/loc>/g)].map(m => m[1] || '/');
  assert.equal(routes.length, 18); // sin /garantias ni /devoluciones (noindex); sin /gabinetes-electricos ni /catalogo (301)
  assert.equal(sitemap.toLowerCase().includes('gabinete'), false);
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: 'load' });
      assert.equal(response.status(), 200, route);
      const result = await page.evaluate(() => ({
        h1: document.querySelectorAll('h1').length,
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        overflow: document.documentElement.scrollWidth > innerWidth,
        schemas: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)),
        offersCabinets: /gabinete/i.test(document.documentElement.innerHTML),
      }));
      assert.equal(result.offersCabinets, false, route);
      assert.equal(result.h1, 1, route);
      assert.ok(result.title && result.description, route);
      assert.equal(result.canonical, `https://www.dynatech.com.do${route}`, route);
      assert.equal(result.overflow, false, `${width} ${route}`);
      assert.ok(result.schemas.some(s => s['@type'] === 'LocalBusiness' && s['@id'].endsWith('#business')));
      checks.push({ route, width, status: response.status(), title: result.title, overflow: result.overflow });
      if (width === 390 && ['/cilindros-hidraulicos', '/mecanizado', '/', '/servicios'].includes(route)) {
        await page.evaluate(async () => {
          // Oct-2026: la portada es más larga; con saltos de 750 px/50 ms la última imagen diferida
          // (lazy) aún no había empezado a cargar. Un desplazamiento más realista evita esa carrera.
          for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
            window.scrollTo(0, y);
            await new Promise(resolve => setTimeout(resolve, 120));
          }
          // Lo que se comprueba es que ninguna imagen esté rota: se fuerza la carga de las diferidas.
          await Promise.all([...document.images].map(image => { image.loading = 'eager'; return image.complete && image.naturalWidth ? null : new Promise(r => { image.addEventListener('load', r, { once: true }); image.addEventListener('error', r, { once: true }); setTimeout(r, 8000); }); }));
          window.scrollTo(0, 0);
        });
        assert.equal(await page.evaluate(() => [...document.images].filter(image => !image.naturalWidth).length), 0, `Imágenes ${route}`);
        await page.screenshot({ path: `docs/seo-verificacion/${route === '/' ? 'inicio' : route.slice(1)}-390.png`, fullPage: true });
      }
    }
  }
  const gabinetes = await page.request.get(base + '/gabinetes-electricos', { maxRedirects: 0 });
  assert.equal(gabinetes.status(), 301);
  assert.equal(new URL(gabinetes.headers().location, base).pathname, '/control-electrico');
  for (const [path, expected] of [['/reparacion-cilindros-neumaticos', '/servicios'], ['/categorias/neumatica', '/neumatica'], ['/categorias/sensores-autonics', '/sensores'], ['/carrito', '/cotizacion']]) {
    const response = await page.request.get(base + path, { maxRedirects: 0 });
    assert.equal(response.status(), 308);
    assert.equal(response.headers().location, expected);
  }
  assert.equal((await page.request.get(base + '/no-existe')).status(), 404);
  const admin = await page.request.get(base + '/admin', { maxRedirects: 0 });
  const adminStatus = admin.status();
  // Sin variables locales de Supabase esta ruta devuelve 500: registrar la limitación.
  if (adminStatus === 307) assert.ok(admin.headers().location.includes('/admin/login'));
  const login = await page.request.get(base + '/admin/login');
  assert.ok((await login.text()).includes('noindex'));

  await page.goto(base + '/cilindros-hidraulicos');
  await page.evaluate(() => document.addEventListener('click', e => { if (e.target.closest('a')) e.preventDefault(); }));
  await page.locator('main').getByRole('link', { name: 'Cotizar por WhatsApp', exact: true }).first().click();
  const events = await page.evaluate(() => window.dataLayer);
  assert.equal(events.filter(e => e.event === 'quote_whatsapp_click').length, 1);
  assert.equal(events[0].page_path, '/cilindros-hidraulicos');
  assert.equal(events[0].source_page, '/cilindros-hidraulicos');
  assert.equal(events[0].product, 'cilindro_hidraulico');
  assert.equal(events[0].service, 'hidraulico');
  assert.ok(!JSON.stringify(events).includes('text='));

  await page.goto(base + '/contacto');
  await page.evaluate(() => document.addEventListener('click', e => { if (e.target.closest('a')) e.preventDefault(); }));
  // Un solo número público para llamar y para WhatsApp.
  const tels = await page.locator('a[href^="tel:"]').evaluateAll(as => as.map(a => a.getAttribute('href')));
  assert.ok(tels.length >= 1 && tels.every(href => href === 'tel:+18092844336'), tels.join(','));
  const was = await page.locator('a[href*="wa.me/"]').evaluateAll(as => as.map(a => a.getAttribute('href')));
  assert.ok(was.length >= 1 && was.every(href => href.startsWith('https://wa.me/18092844336')), was.join(','));
  const html = await page.content();
  for (const needle of ['854' + '-2800', '854' + '2800', '1809854' + '2800', 'solo ' + 'mensajes', 'messages ' + 'only']) {
    assert.equal(html.includes(needle), false, needle);
  }
  assert.ok(await page.getByRole('link', { name: 'Teléfono y WhatsApp: +1 (809) 284-4336' }).first().isVisible());
  assert.ok(await page.locator('main').getByRole('link', { name: '+1 (809) 284-4336', exact: true }).isVisible());
  await page.locator('main a[href^="tel:"]').first().click();
  await page.locator('main').getByRole('link', { name: 'cotizaciones.dynatech@outlook.com' }).click();
  assert.deepEqual(await page.evaluate(() => window.dataLayer.map(e => e.event)), ['phone_click', 'email_click']);
  // AP-004: sin formulario de cotización compitiendo con WhatsApp.
  await page.goto(base + '/mecanizado');
  assert.equal(await page.getByRole('link', { name: 'Cotizar por correo', exact: true }).count(), 0);
  const correo = await page.request.get(base + '/cotizacion/correo', { maxRedirects: 0 });
  assert.equal(correo.status(), 307);
  assert.equal(correo.headers().location, '/cotizacion');

  await page.goto(base + '/contacto');
  await page.locator('#name').fill('Contacto de prueba');
  await page.locator('#email').fill('prueba@example.com');
  await page.locator('#message').fill('Consulta industrial de prueba sin envío real.');
  await page.route('**/api/contacto', route => route.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true}' }));
  await page.waitForTimeout(3100);
  await page.getByRole('button', { name: /Enviar/ }).click();
  await page.getByText('Mensaje enviado', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => window.dataLayer.filter(e => e.event === 'generate_lead' && e.channel === 'contact_form').length), 1);

  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(base + '/');
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  const mobileNav = page.getByRole('navigation', { name: 'Menú móvil', exact: true });
  assert.ok(await mobileNav.getByRole('link', { name: 'Fabricación y reparación de cilindros neumáticos e hidráulicos', exact: true }).isVisible());
  assert.ok(await mobileNav.getByRole('link', { name: 'Neumática', exact: true }).isVisible());
  assert.equal(await mobileNav.getByRole('link', { name: 'Neumática', exact: true }).getAttribute('href'), '/neumatica');
  assert.ok(await mobileNav.getByRole('link', { name: 'Sensores', exact: true }).isVisible());
  assert.equal(await mobileNav.getByRole('link', { name: 'Sensores', exact: true }).getAttribute('href'), '/sensores');
  assert.ok(await mobileNav.getByRole('link', { name: 'Control eléctrico', exact: true }).isVisible());
  assert.ok(await mobileNav.getByRole('link', { name: 'Resistencias eléctricas', exact: true }).isVisible());
  assert.ok(await mobileNav.getByRole('link', { name: 'Mecanizado de piezas', exact: true }).isVisible());
  assert.equal(await mobileNav.getByRole('link', { name: 'Mecanizado de piezas', exact: true }).getAttribute('href'), '/mecanizado');
  assert.equal(await mobileNav.getByRole('link', { name: 'Válvulas neumáticas', exact: true }).count(), 0);
  assert.equal(await mobileNav.getByRole('link', { name: 'Sellos y componentes', exact: true }).count(), 0);
  assert.equal(await mobileNav.getByRole('link', { name: 'Taller industrial', exact: true }).count(), 0);
  assert.equal(await mobileNav.getByRole('link', { name: 'Catálogo completo', exact: true }).count(), 0);
  assert.equal(await mobileNav.getByRole('link', { name: 'Cotizar por WhatsApp', exact: true }).count(), 0);
  assert.ok(await mobileNav.getByRole('link', { name: 'Teléfono y WhatsApp: +1 (809) 284-4336' }).isVisible());
  assert.equal(await mobileNav.locator('a[href="tel:+18092844336"]').count(), 1);
  assert.equal(await mobileNav.locator('a[href="https://wa.me/18092844336"]').count(), 1);
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJS.newPage();
  await staticPage.goto(base + '/mecanizado');
  assert.ok(await staticPage.getByRole('heading', { level: 1 }).isVisible());
  assert.ok(await staticPage.locator('main').getByRole('link', { name: 'Cotizar por WhatsApp', exact: true }).first().isVisible());
  await noJS.close();
  assert.deepEqual(errors, []);
  await writeFile('docs/seo-verificacion/resultados.json', JSON.stringify({ checks, errors, admin: { status: adminStatus, verified: adminStatus === 307, note: adminStatus === 307 ? 'Redirección sin sesión' : 'NO VERIFICADO: faltan variables locales de Supabase' }, additional: ['redirecciones', '404', 'login noindex', 'clic WhatsApp sin datos personales', 'formulario por correo retirado del flujo (307)', 'conversión de contacto con API simulada', 'menú móvil', 'contenido sin JavaScript'] }, null, 2));
  console.log(JSON.stringify({ pagesAndViewports: checks.length, errors, result: 'OK' }));
} finally { await browser.close(); }
