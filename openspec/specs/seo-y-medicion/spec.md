# seo-y-medicion Specification

## Purpose
TBD - created by archiving change redisenar-sitio-calvy. Update Purpose after archive.
## Requirements
### Requirement: Metadatos por página
Cada página SHALL tener `<title>`, meta descripción y URL canónica propios. La portada SHALL usar el título "Calvy · Merchandising corporativo y BTL en Lima" y la descripción "Diseñamos, producimos y entregamos regalos corporativos, kits de bienvenida y activaciones de marca para empresas en Lima."

#### Scenario: Canónica en la portada
- **WHEN** se inspecciona el `<head>` de `/`
- **THEN** existe `<link rel="canonical" href="https://calvy.pe/">`

### Requirement: Vista previa al compartir
Las páginas SHALL incluir las etiquetas Open Graph y Twitter de `doc/calvy-logo-web/head-snippet.html`, con `og:image` apuntando a `https://calvy.pe/og-image.png` (1200×630).

#### Scenario: Compartir por WhatsApp
- **WHEN** alguien pega `https://calvy.pe` en WhatsApp
- **THEN** se muestra la imagen OG con el título y la descripción de Calvy

### Requirement: Favicon e iconos
El sitio SHALL servir desde la raíz `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, los iconos 192 y 512 px, el icono maskable y `site.webmanifest` del kit de logo, con `theme-color` `#1B2441`.

#### Scenario: Favicon en la pestaña
- **WHEN** se abre el sitio en un navegador
- **THEN** la pestaña muestra el isotipo de Calvy

### Requirement: Datos estructurados
La portada SHALL incluir JSON-LD `LocalBusiness` con nombre "Calvy", URL, logo, correo `contacto@calvy.pe`, teléfono `+51980026335`, `areaServed` "Lima, Perú" y la dirección limitada a localidad y país.

#### Scenario: JSON-LD válido
- **WHEN** la portada se valida en la Prueba de resultados enriquecidos de Google
- **THEN** se detecta un `LocalBusiness` sin errores

### Requirement: Rastreo
El sitio SHALL publicar `robots.txt` que permita el rastreo y apunte a `sitemap-index.xml`, y un sitemap con `/` y `/privacidad`.

#### Scenario: Sitemap sin páginas de servicio
- **WHEN** se abre el sitemap
- **THEN** lista la portada y la privacidad, y no incluye `/gracias` ni la 404

### Requirement: Analítica sin cookies
Todas las páginas SHALL cargar Cloudflare Web Analytics. MUST NOT usar cookies de seguimiento ni mostrar un banner de cookies. Los envíos correctos del formulario SHALL medirse como visitas a `/gracias`.

#### Scenario: Conversión del formulario
- **WHEN** un visitante envía el formulario correctamente
- **THEN** Cloudflare Web Analytics registra una visita a `/gracias`

