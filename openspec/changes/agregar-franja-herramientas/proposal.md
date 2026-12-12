## Why

Calvy tiene dos apps web gratuitas y abiertas, Planeo y Luquitas. Hoy el sitio solo menciona Planeo, con un enlace en el pie, y Luquitas no aparece. Mostrarlas como "herramientas propias" deja ver que Calvy también resuelve necesidades puntuales con software. Son una vitrina: el objetivo del sitio sigue siendo la cotización de merch y BTL.

## What Changes

- Nueva sección "Herramientas propias" en la portada, ubicada después de Nosotros y antes de Cotizar.
  - Eyebrow "Herramientas propias", título "Resolvemos cosas pequeñas, también con software" y bajada "Apps simples que hicimos para necesidades puntuales. Gratis y abiertas.".
  - Una tarjeta por app con su ícono, su nombre, la descripción de su manifest y un enlace "Abrir ↗" que se abre en una pestaña nueva.
- Las apps se definen en una lista `APPS` en `src/data/sitio.ts`, que reemplaza a `PLANEO`. Agregar una app nueva solo requiere sumarla a esa lista.
- Los íconos de 192 px de cada app se copian al repositorio, para no cargarlos desde otros dominios.
- El pie muestra las dos apps en el bloque "Productos de Calvy".
- No cambian el menú, el formulario ni los tipos de cotización. No se crea la página `/herramientas`.

## Capabilities

### New Capabilities
- `herramientas-propias`: la sección de la portada que muestra las apps propias de Calvy, con su contenido, sus enlaces, su marcado para medición y su comportamiento en móvil.

### Modified Capabilities
- `portada-comercial`: cambia el orden de la portada, que incluye la nueva sección entre Nosotros y Cotizar. El bloque "Productos de Calvy" del pie pasa de enlazar solo Planeo a enlazar Planeo y Luquitas.

## Impact

- **Código:**
  - `src/data/sitio.ts`: `APPS` reemplaza a `PLANEO`.
  - Componente nuevo `src/components/Herramientas.astro`.
  - Cambios en `src/pages/index.astro` y `src/components/Footer.astro`.
  - Íconos nuevos en `src/assets/apps/`.
- **Sitios externos:** solo se enlaza a `planeo.calvy.pe` y `finanzas.calvy.pe`, sin cambios en esas apps.
- **Rendimiento:** dos PNG pequeños con carga diferida (lazy) debajo del primer pantallazo. No hay JavaScript nuevo.
- **Despliegue:** el push a `main` lo despliega Workers Builds, como hoy.
