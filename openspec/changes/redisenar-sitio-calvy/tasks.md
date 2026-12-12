## 1. Base del proyecto

- [x] 1.1 Eliminar la landing antigua (`index.html`, `css/`, `js/`, `assets/images/`) y crear el proyecto Astro estático (`package.json`, `astro.config.mjs` con `site: 'https://calvy.pe'`, `tsconfig.json`, `.gitignore` con `node_modules` y `dist`, `.nvmrc` con 24)
- [x] 1.2 Agregar `@astrojs/sitemap` y configurar `npm run dev` / `build` / `preview`
- [x] 1.3 Copiar los recursos: SVG de logo a `src/assets/logo/`, ilustraciones SVG a `src/assets/ilustraciones/`, favicon, manifest y `og-image.png` a `public/`
- [x] 1.4 Autoalojar Space Grotesk 700 e Inter 400/500/600/700 (subconjunto latino, woff2) en `public/fonts/` con `@font-face` y `font-display: swap`
- [x] 1.5 Crear `src/styles/global.css` con los tokens de color, tipografía, radios, espaciados, foco visible y reset
- [x] 1.6 Crear `src/data/sitio.ts` con contacto (`51980026335`, `contacto@calvy.pe`), `waLink(mensaje)`, servicios, galería, pasos y textos de Nosotros

## 2. Layout y componentes compartidos

- [x] 2.1 `Base.astro`: `<head>` con title, descripción, canónica, OG/Twitter, favicon, `theme-color`, precarga de fuentes, beacon de Cloudflare Web Analytics y slot para JSON-LD; `lang="es"`
- [x] 2.2 `Forma.astro` (cuarto, círculo, cuadrado y media luna, con color y tamaño) y `Franja.astro` (4 colores)
- [x] 2.3 `BotonWhatsApp.astro` (variantes grande, enlace y flotante; `data-evento`, `target="_blank"` y `rel="noopener"`)
- [x] 2.4 `Header.astro`: logo, navegación por anclas y "Cotizar" en escritorio; menú hamburguesa con `<details>` en móvil, que se cierra al elegir un enlace
- [x] 2.5 `Footer.astro`: logo en negativo, frase, contacto, Planeo, año automático y enlace a Privacidad (sin redes, RUC ni reclamaciones)
- [x] 2.6 `WhatsAppFlotante.astro`: visible solo por debajo de 768 px, fijo abajo a la derecha

## 3. Secciones de la portada

- [x] 3.1 `Hero.astro`: eyebrow con Lima, H1, subtítulo, CTA de WhatsApp y "Ver trabajos", collage de 3 ilustraciones con formas decorativas, sin línea de cifras
- [x] 3.2 `Servicios.astro`: tarjetas Merch (5 líneas) y BTL (4 líneas) con miniaturas y CTA precargados, más la franja de 4 transversales (Logística: "Entregamos en Lima; envíos a provincias a coordinar")
- [x] 3.3 `Galeria.astro`: "Lo que podemos hacer por ti", 6 tarjetas con etiqueta (BTL en texto marino), descripción y "Cotizar esto →"; filtro Todos/Merch/BTL con script inline, `aria-pressed` y fallback sin JS
- [x] 3.4 `Proceso.astro`: fondo marino y 5 pasos con números dentro de las formas (el número del paso 4 en marino), sin plazos
- [x] 3.5 `Nosotros.astro`: ilustración del equipo, "Somos Calvy" y dos párrafos cualitativos sin cifras
- [x] 3.6 Armar `pages/index.astro` con todas las secciones en orden y el JSON-LD `LocalBusiness`

## 4. Cotización

- [x] 4.1 `Cotizar.astro`: textos, botón de WhatsApp, mailto y formulario con los 7 campos, honeypot `website`, `required` en los obligatorios y el aviso de privacidad
- [x] 4.2 Script progresivo del formulario: validación accesible, envío con `fetch`, estado "Enviando…", error en línea con alternativas y redirección a `/gracias`
- [x] 4.3 `functions/api/cotizar.ts`: parseo de form-data o JSON, honeypot, validación y longitudes, envío con Resend (`from` web@calvy.pe, `to` contacto@calvy.pe, `reply_to` si hay correo), respuesta JSON o 303 según el tipo de petición
- [x] 4.4 Mostrar el mensaje de error de `/?error=1` en `#cotizar` cuando se envía sin JS
- [x] 4.5 `pages/gracias.astro` con `noindex`, mensaje de confirmación, WhatsApp y vuelta al inicio

## 5. Páginas legales y SEO

- [x] 5.1 `pages/privacidad.astro` conforme a la Ley 29733 (responsable "Calvy", datos, finalidad, encargados Resend y Cloudflare, conservación, derechos ARCO por `contacto@calvy.pe` y fecha de actualización)
- [x] 5.2 `pages/404.astro` con la marca, enlace al inicio y WhatsApp
- [x] 5.3 `public/robots.txt` con el sitemap; excluir `/gracias` y 404 del sitemap
- [x] 5.4 Verificar que el build no contiene placeholders (`[N]`, `[Cliente`, `[correo]`, `RUC [`) con un script `npm run check:placeholders`

## 6. Verificación local

- [x] 6.1 `npm run build` sin errores y revisión visual con `npm run preview` a 390 px y 1440 px, comparando con el diseño
- [x] 6.2 Probar la Pages Function localmente con `wrangler pages dev dist` (envío correcto, faltan campos, honeypot y clave ausente)
- [x] 6.3 Lighthouse móvil: Performance ≥ 90 y Accessibility ≥ 95; corregir lo que falte
- [x] 6.4 Recorrido con teclado y comprobación de los contrastes señalados (BTL y paso 4)

## 7. Despliegue (con el usuario)

- [x] 6.5 Migrar de Pages Function a Worker con archivos estáticos (`wrangler.jsonc`, `worker/index.ts`) y repetir las pruebas locales con `wrangler dev`
- [x] 7.1 Crear el Worker `calvy-landing` desde el repo (build `npm run build`, deploy `npx wrangler deploy`, variable `NODE_VERSION=24`) y revisar el preview `*.workers.dev`
- [x] 7.2 Verificar `calvy.pe` en Resend (registros TXT/DKIM, sin tocar MX) y cargar el secreto `RESEND_API_KEY` en el Worker
- [x] 7.3 Enviar una solicitud de prueba desde el preview y confirmar que llega a `contacto@calvy.pe`
- [x] 7.4 Activar Cloudflare Web Analytics para el sitio (con dominio propio en Cloudflare se inyecta solo; `PUBLIC_CF_BEACON_TOKEN` si se prefiere el token manual)
- [x] 7.5 Agregar los dominios `calvy.pe` y `www.calvy.pe` (redirección a la raíz) como Custom domains del Worker y confirmar que los MX siguen intactos y el correo llega
- [ ] 7.6 Revisión del sitio desplegado con el usuario y anotación de los ajustes para un change posterior
