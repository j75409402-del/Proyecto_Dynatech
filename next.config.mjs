/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // Next 16 solo acepta las calidades listadas (por defecto [75]). 85: fotos de hero (17-nov-2026).
    qualities: [75, 85],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // Varios layouts raíz ((es) y /en): el 404 de URLs desconocidas vive en global-not-found.tsx.
    globalNotFound: true,
  },
  async redirects() {
    // El catálogo de SKUs (/productos, /categorias) se retiró el 30-sep-2026; desde el
    // 1-oct-2026 las líneas viven en páginas propias (/neumatica, /sensores, etc.). Todas las URLs viejas (incluidas las 151 redirecciones históricas, que vivían
    // bajo esos dos prefijos) caen en estas reglas. El orden importa: primero lo específico.
    const cilindros = "/cilindros-neumaticos";
    const sellos = "/sellos-y-componentes";
    return [
      { source: "/reparacion-cilindros-neumaticos", destination: "/servicios", permanent: true },
      { source: "/faq", destination: "/servicios#preguntas-frecuentes", permanent: true },
      { source: "/carrito", destination: "/cotizacion", permanent: true },
      // 4-oct-2026 (AP-004): la cotización principal es WhatsApp. El formulario por correo queda
      // como código legado (QuoteForm, /api/cotizacion, /api/upload-adjunto) hasta confirmar 30 días sin uso.
      // Temporal (307) a propósito: revertir = borrar esta línea.
      { source: "/cotizacion/correo", destination: "/cotizacion", permanent: false },
      { source: "/mapa-del-sitio", destination: "/", permanent: true },
      // 12-nov-2026: el dueño retiró los gabinetes eléctricos. 301 para no dejar un 404 indexado.
      { source: "/gabinetes-electricos", destination: "/control-electrico", statusCode: 301 },
      // 14-dic-2026: /catalogo es el tablero de familias, no el catálogo de SKUs. Google lo
      // mostraba como sitelink «Catálogo». Las familias siguen en cada línea y en la portada.
      { source: "/catalogo", destination: "/", statusCode: 301 },
      { source: "/en/catalog", destination: "/en", statusCode: 301 },

      { source: "/categorias/:slug(cil.*)", destination: cilindros, permanent: true },
      { source: "/productos/:slug(cil.*)", destination: cilindros, permanent: true },

      { source: "/categorias/:slug(kit.*)", destination: sellos, permanent: true },
      { source: "/productos/:slug(kit.*)", destination: sellos, permanent: true },
      { source: "/categorias/:slug(accesorios-neumaticos.*)", destination: sellos, permanent: true },
      { source: "/productos/:slug(accesorios-neumaticos.*)", destination: sellos, permanent: true },

      // Líneas industriales (1-oct-2026): las URLs viejas de cada línea van a su página nueva.
      { source: "/categorias/:slug(neumatica|valvula.*|fitting.*|unidades-frl.*|manguera.*|conexiones-rapidas|racor.*|conector-neumatico.*|conectores-neumaticos.*|manifold.*|amortiguador.*|actuador.*|generador.*|bobina.*|silenciador.*|tapon.*)", destination: "/neumatica", permanent: true },
      { source: "/productos/:slug(neumatica|valvula.*|fitting.*|unidades-frl.*|manguera.*|conexiones-rapidas|racor.*|conector-neumatico.*|conectores-neumaticos.*|manifold.*|amortiguador.*|actuador.*|generador.*|bobina.*|silenciador.*|tapon.*)", destination: "/neumatica", permanent: true },
      { source: "/categorias/:slug(electrica|controles-electricos|control-electrico|rele.*|breaker.*|contactor.*|pulsador.*|temporizador.*|contador.*|luces-piloto.*|controladores-temperatura.*|conectores-industriales.*|arrancador.*|unidades-termicas.*|finales-de-carrera.*|fusible.*|bases-para-fusibles.*|accesorios-para-fusibles)", destination: "/control-electrico", permanent: true },
      { source: "/productos/:slug(electrica|controles-electricos|control-electrico|rele.*|breaker.*|contactor.*|pulsador.*|temporizador.*|contador.*|luces-piloto.*|controladores-temperatura.*|conectores-industriales.*|arrancador.*|unidades-termicas.*|finales-de-carrera.*|fusible.*|bases-para-fusibles.*|accesorios-para-fusibles)", destination: "/control-electrico", permanent: true },
      { source: "/categorias/:slug(sensor.*|fotocelda.*|modulos-amplificadores.*|amplificador.*|accesorios-sensores.*)", destination: "/sensores", permanent: true },
      { source: "/productos/:slug(sensor.*|fotocelda.*|modulos-amplificadores.*|amplificador.*|accesorios-sensores.*)", destination: "/sensores", permanent: true },
      { source: "/categorias/:slug(instrumentacion|interruptor.*|temperatura.*|termometro.*|flujo|transmisor.*|manometro.*|presion)", destination: "/instrumentacion", permanent: true },
      { source: "/productos/:slug(instrumentacion|interruptor.*|temperatura.*|termometro.*|flujo|transmisor.*|manometro.*|presion)", destination: "/instrumentacion", permanent: true },
      { source: "/categorias/:slug(resistencia.*|termocupla.*|alambre.*|materiales)", destination: "/resistencias-electricas", permanent: true },
      { source: "/productos/:slug(resistencia.*|termocupla.*|alambre.*|materiales)", destination: "/resistencias-electricas", permanent: true },

      // Cualquier otra URL del catálogo general.
      { source: "/productos/:path*", destination: "/", permanent: true },
      { source: "/categorias/:path*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' https://cloud.umami.is https://va.vercel-scripts.com https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.supabase.co https://images.unsplash.com https://www.google-analytics.com https://www.googletagmanager.com",
      "font-src 'self'",
      "connect-src 'self' https://*.supabase.co https://cloud.umami.is https://va.vercel-scripts.com https://vitals.vercel-insights.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
