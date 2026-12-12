## Why

La landing actual de `calvy.pe` no se puede publicar. Tiene contenido de plantilla: logos de Samsung, Adidas y otras marcas que no son clientes, "15+ años", contacto ficticio, fotos de stock y textos de agencia genérica. Además usa el Tailwind Play CDN, que no es apto para producción e incumple la meta de cargar en menos de 2 s en móvil.

Ya existen el logo nuevo (C4 geométrico), las ilustraciones y un diseño completo de portada (`doc/Calvy · logo y sitio calvy.pe.html`) alineado con `BRIEF-MARCA-Y-SITIO.md`. Falta llevarlo a un sitio real que genere solicitudes de cotización.

## What Changes

- **BREAKING:** se reemplaza por completo la landing actual (`index.html`, `css/styles.css`, `js/main.js`, `js/tailwind.config.js`, `assets/images/*`) por un proyecto Astro con salida estática.
- Portada de una sola página según el diseño: header, hero, servicios (Merch y BTL), galería "Lo que podemos hacer por ti", proceso en 5 pasos, nosotros, cotizar y pie. Las formas del isotipo se usan como sistema visual.
- Adaptaciones al diseño, porque todavía no hay datos reales:
  - Sin cifras: se quitan la prueba del hero, las promesas de horas de respuesta y todos los `[N]`.
  - "Trabajos" pasa de casos inventados a una galería de capacidades con ilustraciones, sin cliente ni resultado, y mantiene el filtro Todos/Merch/BTL.
  - Se elimina la sección de rubros de clientes.
  - Nosotros lleva un texto cualitativo.
- Contacto real: `contacto@calvy.pe` y WhatsApp `+51 980 026 335`, con mensajes precargados por servicio.
- Formulario de cotización que envía un correo a `contacto@calvy.pe` mediante una Cloudflare Pages Function y Resend.
- Página `/privacidad` conforme a la Ley 29733.
- SEO local (Lima), JSON-LD `LocalBusiness`, Open Graph, favicon del kit nuevo y Cloudflare Web Analytics con eventos de WhatsApp y del formulario.
- Planeo aparece solo como enlace discreto en el pie.
- Fuera de alcance: páginas por servicio (fase 2), testimonios, redes sociales, libro de reclamaciones, fotos reales, razón social y RUC (se agregan cuando existan).

## Capabilities

### New Capabilities
- `portada-comercial`: contenido, secciones, navegación y comportamiento responsive de la portada de `calvy.pe`, incluido el sistema visual de marca y la accesibilidad AA.
- `solicitud-cotizacion`: canales para pedir cotización (enlaces de WhatsApp precargados y formulario con envío por correo), validación y estados de respuesta.
- `paginas-legales`: página de política de privacidad y su enlace desde el pie y el formulario.
- `seo-y-medicion`: metadatos, datos estructurados, imagen para compartir, favicon y analítica de conversiones.

### Modified Capabilities
<!-- No hay specs existentes. -->

## Impact

- **Código:** se elimina todo el sitio estático actual y se crea un proyecto Astro (`package.json`, `astro.config.mjs`, `src/`, `public/`, `functions/`).
- **Dependencias:** Node 20+, Astro. Sin framework de UI ni Tailwind.
- **Infraestructura:** Cloudflare Pages (plan gratuito) con compilación en cada push y una Pages Function para `/api/cotizar`. Hay que configurar el secreto `RESEND_API_KEY` y verificar `calvy.pe` en Resend.
- **DNS:** solo los registros A/CNAME de la raíz de `calvy.pe`. Los MX de Google Workspace no se tocan.
- **Recursos:** se usan `doc/calvy-logo-web/` y `doc/calvy-ilustraciones/`.
