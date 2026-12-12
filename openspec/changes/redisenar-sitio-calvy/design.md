## Context

- **Hoy:** el repo tiene una landing estática (`index.html` con Tailwind Play CDN, `css/styles.css`, `js/main.js`). Su contenido es de plantilla y no se puede publicar (ver la sección 12 del brief).
- **Diseño de referencia:** `doc/Calvy · logo y sitio calvy.pe.html` es un archivo empaquetado con 7 tableros. Los que importan son "Portada calvy.pe · escritorio" (1440 px) y "Portada · móvil". El HTML de la portada usa estilos en línea, y sus textos y estructura son la fuente de verdad salvo por las adaptaciones de este change. Para leerlo hay que desempaquetarlo: el manifiesto `__bundler/manifest` trae páginas en base64 comprimidas con gzip y, dentro de cada página, otro manifiesto con sus recursos.
- **Recursos listos:** `doc/calvy-logo-web/` (SVG, favicon, manifest, OG, `head-snippet.html`) y `doc/calvy-ilustraciones/` (12 ilustraciones en svg, webp y png).
- **Restricciones:** hosting gratis (Cloudflare Pages, con el DNS ya en Cloudflare), sin consumir las VM de OCI, menos de 2 s en 4G, contraste WCAG AA y correo de Google Workspace sobre `calvy.pe` (los MX no se tocan).
- **Interesado:** el dueño del negocio. Va a revisar el sitio desplegado y pedirá ajustes después, así que prima lo simple.

## Goals / Non-Goals

**Goals:**
- Publicar en `calvy.pe` una portada fiel al diseño, sin datos inventados, que convierta a WhatsApp o al formulario.
- Que cambiar textos, ilustraciones por fotos o datos de contacto sea editar un solo lugar.
- Dejar la base lista para la fase 2 (páginas por servicio) sin construirla.

**Non-Goals:**
- Páginas por servicio, `/trabajos/[caso]` o `/productos`.
- Testimonios, logos de clientes, redes sociales, libro de reclamaciones y cifras.
- CMS, blog, i18n o modo oscuro.
- Rediseñar el logo (ya está cerrado).

## Decisions

### 1. Astro con salida estática, sin adaptador SSR
Se usa `output: 'static'`, y el build genera HTML y CSS planos en `dist/`.
- **Por qué:** cuesta lo mismo que HTML plano (cero) y da componentes para no repetir tarjetas, líneas de servicio y CTA de WhatsApp. También deja la fase 2 en "copiar una página", y optimiza imágenes y fuentes.
- **Alternativa:** HTML y CSS a mano. Se descarta porque el diseño repite el mismo bloque decenas de veces y la fase 2 obligaría a duplicar el header y el pie.
- **Alternativa:** Next o SvelteKit. Se descartan por ser demasiado para un sitio sin interactividad.

### 2. CSS propio con custom properties, sin Tailwind
Habrá un `src/styles/global.css` con tokens (`--marino`, `--coral`, `--amarillo`, `--verde`, `--crema`, `--texto-2: #475569`, `--borde: #E5E7EB`, radios 12/20/24 y píldoras de 999px) y estilos con alcance por componente (`<style>` de Astro).
- **Por qué:** el diseño ya está en CSS literal. Pasarlo a clases es casi mecánico y no agrega dependencias.
- **Alternativa:** Tailwind compilado. Se descarta porque agrega configuración y no aporta para una sola página.

### 3. Estructura de componentes
```
src/
  data/sitio.ts          ← contacto, textos de servicios, galería, pasos (una sola fuente)
  layouts/Base.astro     ← <head> (SEO, OG, favicon, JSON-LD, analítica), header, pie
  components/
    Header.astro  (menú hamburguesa en móvil, <details> sin JS)
    Hero.astro  Servicios.astro  Galeria.astro  Proceso.astro
    Nosotros.astro  Cotizar.astro  Footer.astro
    Forma.astro  (las 4 formas del isotipo: cuarto, círculo, cuadrado, media luna)
    BotonWhatsApp.astro (props: mensaje, variante) · WhatsAppFlotante.astro (solo móvil)
    Franja.astro (franja de 4 colores)
  pages/index.astro  pages/privacidad.astro  pages/gracias.astro  pages/404.astro
functions/api/cotizar.ts ← Pages Function
public/                  ← favicon.*, site.webmanifest, og-image.png, robots.txt
src/assets/ilustraciones/*.webp, src/assets/logo/*.svg
```
Las ilustraciones se renderizan con `<Image>` de Astro y llevan un `alt` descriptivo. Cambiarlas por fotos reales es reemplazar el archivo o la ruta en `sitio.ts`.

### 4. Datos de contacto y enlaces de WhatsApp centralizados
`sitio.ts` exporta `WHATSAPP = '51980026335'`, `CORREO = 'contacto@calvy.pe'` y una función `waLink(mensaje)` que devuelve `https://wa.me/51980026335?text=<encodeURIComponent(mensaje)>`. Mensajes:
- General: "Hola, quiero cotizar con Calvy"
- Merch: "Hola, quiero cotizar merch corporativo"
- BTL: "Hola, quiero cotizar una activación BTL"
- Cada ítem de la galería: "Hola, quiero cotizar <ítem>"

### 5. Galería en lugar de casos
Hay 6 tarjetas (kits de bienvenida, activación en centro comercial, regalos de fin de año, stand para feria, polos y casacas bordados, sampling en punto de venta). Cada una tiene ilustración, etiqueta Merch/BTL, título, una línea de qué incluye y "Cotizar esto →". El filtro Todos/Merch/BTL usa un script inline mínimo (menos de 1 KB) que alterna `hidden` y `aria-pressed`. Sin JS se ven todas.

### 6. Formulario: Pages Function más Resend
- El `<form method="post" action="/api/cotizar">` funciona sin JS: si todo va bien, la función responde con un 303 a `/gracias`, y si hay un error, con un 303 a `/?error=1#cotizar`. Con JS se intercepta, se envía con `fetch`, los errores se muestran en línea y, si el envío sale bien, se navega a `/gracias`.
- La función valida los campos obligatorios (nombre, empresa, contacto, tipo) y las longitudes máximas. También descarta envíos con el campo trampa `website` lleno (honeypot, sin captcha). Después llama a `POST https://api.resend.com/emails` con `from: "Calvy web <web@calvy.pe>"`, `to: contacto@calvy.pe` y `reply_to` igual al correo del cliente si lo dio.
- El secreto `RESEND_API_KEY` vive en las variables de Cloudflare Pages, nunca en el repo.
- **Alternativa:** Formspree u otro servicio similar. Se descarta porque Resend ya está configurado y así no hay terceros con los datos.

### 7. Ajustes de accesibilidad sobre el diseño
- El badge "BTL" y el número del paso 4 pasan a texto marino sobre verde: 4,6:1 en lugar de 3,3:1 con blanco.
- El coral y el amarillo se usan solo en formas y fondos, nunca para texto sobre blanco.
- Áreas táctiles de al menos 44 px (el diseño ya las respeta), foco visible, `lang="es"`, un solo `h1` y labels en todos los campos.

### 8. Fuentes autoalojadas
Space Grotesk 700 e Inter (400, 500, 600 y 700) con el subconjunto latino, en woff2, con `font-display: swap` y precarga de las dos que se usan en la primera pantalla. Así se evita el viaje a Google Fonts.

### 9. Analítica
Se usa Cloudflare Web Analytics (beacon, sin cookies, sin banner): visitas, origen y dispositivos. Como no tiene eventos personalizados:
- Envíos del formulario: tras un envío correcto se navega a `/gracias`, una página `noindex` cuyas visitas son las conversiones.
- Clics de WhatsApp: no se miden en la fase 1. Los enlaces llevan `data-evento="whatsapp-<origen>"` para conectar GA4 después sin tocar el HTML.
- **Alternativa:** redirigir por una Pages Function (`/ir/whatsapp`) que cuente los clics. Se descarta para la fase 1 porque agrega un salto y complejidad.

### 10. Despliegue
Cloudflare Pages conectado al repositorio de GitHub: comando `npm run build`, salida `dist/`, Node 24 (Astro 7 exige Node 22.23 o superior). `wrangler.toml` fija el directorio de salida y la fecha de compatibilidad. Los previews por rama sirven para revisar antes de producción. Dominio personalizado `calvy.pe` y `www.calvy.pe` (redirección a la raíz).

### 11. Ajustes hechos durante la implementación
- **Ilustraciones en SVG, no WebP:** los SVG pesan entre 1 y 4 KB, son nítidos en cualquier pantalla y no necesitan procesamiento.
- **Inter variable:** un solo archivo woff2 (48 KB) cubre los pesos 400 a 700.
- **CSS incrustado** (`inlineStylesheets: 'always'`) para no bloquear el renderizado. Lighthouse móvil local: 100 en las cuatro categorías.
- **Analítica:** el beacon se activa desde el panel de Cloudflare. `PUBLIC_CF_BEACON_TOKEN` es opcional.

### 12. Workers con archivos estáticos en lugar de Pages
El panel de Cloudflare ya lleva la importación desde GitHub a Workers, que es la opción recomendada para proyectos nuevos. El sitio sigue siendo estático: `wrangler.jsonc` publica `dist/` como assets (con `404-page` y `auto-trailing-slash`) y el Worker `worker/index.ts` atiende `/api/cotizar` y redirige `www.calvy.pe` a `calvy.pe` con 301. Por eso corre antes que los assets (`run_worker_first: true`), lo que entra holgado en el plan gratuito (100 000 peticiones al día). La lógica del formulario no cambió. Sigue en el plan gratuito. Donde este documento dice "Pages Function" o "panel de Pages", hoy aplica al Worker `calvy-landing`.

## Risks / Trade-offs

- [Sin cifras ni casos reales, la portada convence menos] → El diseño prioriza mostrar el proceso ("muestra antes de producir") y quita fricción a WhatsApp. Las cifras y fotos se agregan en un change posterior sin tocar la estructura.
- [Las ilustraciones transmiten "agencia genérica" frente a las fotos reales] → Los espacios quedan listos para reemplazarse. Pedir fotos sigue pendiente.
- [Resend: dominio sin verificar o clave mal configurada, y se pierden solicitudes] → La función devuelve un error claro y el formulario muestra el WhatsApp y el correo como alternativa. Antes de apuntar el dominio se prueba en el preview.
- [Spam en el formulario] → Honeypot y validación del lado del servidor. Si crece, se agrega Cloudflare Turnstile (gratis).
- [Cambio de DNS que rompa el correo] → Solo se crean o modifican los registros de la raíz y `www` que pide Pages, y antes se verifica que los MX y los registros SPF/DKIM sigan intactos.
- [Sin medición exacta de clics en WhatsApp] → Se acepta por simplicidad y se revisa después de ver el tráfico.
- [Privacidad sin razón social ni RUC] → La página identifica a "Calvy" y `contacto@calvy.pe`, y se completa cuando exista la razón social. Hay un riesgo legal menor que se acepta para la fase 1.

## Migration Plan

1. Crear el proyecto Astro en la raíz del repo y eliminar los archivos de la landing antigua en el mismo commit (quedan en el historial de git).
2. Conectar Cloudflare Pages, configurar `RESEND_API_KEY` y revisar el preview (`*.pages.dev`).
3. Verificar `calvy.pe` en Resend (registros DKIM/SPF que agregan registros TXT, sin tocar los MX).
4. Agregar el dominio personalizado en Pages y comprobar que el correo sigue llegando.
5. **Rollback:** quitar el dominio personalizado de Pages, o hacer rollback a un despliegue anterior desde el panel. El correo no se ve afectado.

## Open Questions

- Razón social y RUC: se agregan al pie y a la privacidad cuando estén.
- Cobertura definitiva (solo Lima o todo el Perú): por ahora "Lima, con envíos a provincias a coordinar".
- ¿Hace falta GA4 para medir los clics de WhatsApp como conversión? Se decide después de ver el sitio en producción.
- ¿`planeo.calvy.pe` está listo para recibir tráfico público? Si no, el enlace del pie se quita.
