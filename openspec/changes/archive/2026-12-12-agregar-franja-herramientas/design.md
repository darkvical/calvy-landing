## Context

calvy.pe es un sitio Astro estático servido por un Worker de Cloudflare. Su contenido sale de `src/data/sitio.ts`.

Hoy el pie enlaza a Planeo mediante la constante `PLANEO`. Calvy tiene dos PWA abiertas y gratuitas:
- `planeo.calvy.pe`: Planeo, una app para equipos.
- `finanzas.calvy.pe`: Luquitas, una app de finanzas personales.

Las dos ya tienen manifest con nombre, descripción e íconos de 192 y 512 px.

## Goals / Non-Goals

**Goals:**
- Mostrar las apps como vitrina en una franja discreta entre Nosotros y Cotizar.
- Que agregar una app sea solo sumar una entrada en `APPS` y su ícono.
- No afectar la conversión, el rendimiento (Lighthouse 100) ni la accesibilidad AA.

**Non-Goals:**
- No se crea la página `/herramientas`, no se agrega enlace en el menú y no se ofrece desarrollo de software como servicio.
- No se cambian el formulario ni los tipos de cotización.
- No se miden los clics en esta fase. Solo se dejan marcados con `data-evento`.

## Decisions

### 1. Datos: `APPS` reemplaza a `PLANEO`
Cada app se define como `{ id, nombre, descripcion, url, icono }` en `sitio.ts`.
- La franja y el pie recorren la misma lista, así que no hay datos duplicados.
- `icono` es un import de imagen, igual que las ilustraciones.
- Alternativa descartada: leer los manifests en el build. Agrega una dependencia de red en el build y no aporta nada para dos apps.

### 2. Íconos copiados al repo
Se descargan una sola vez los PNG de 192 px (`pwa-192x192.png` de Planeo y `icon-192.png` de Luquitas) y se guardan en `src/assets/apps/`.
- En la página se muestran a 56–64 px, con `width`/`height` explícitos y `loading="lazy"`.
- Astro los optimiza con su pipeline de imágenes: los convierte a WebP con el tamaño adecuado.
- Alternativa descartada: hotlink a cada dominio. Se descarta por privacidad (el visitante se conectaría a otro host sin hacer clic), por disponibilidad y por la regla de no cargar recursos de terceros.

### 3. Componente `Herramientas.astro`
Reutiliza `Eyebrow` y las clases `.titulo`, `.contenedor` y `.seccion`.
- La sección va en blanco, como Nosotros, y las tarjetas en crema con `--r-m`. Así se distingue de Nosotros (blanco, sin tarjetas) y de Cotizar (fondo crema).
- La grilla es CSS `grid` con `repeat(auto-fit, minmax(260px, 1fr))`. Se apila sola en móvil y admite 3 columnas.
- Para el aviso de "pestaña nueva" se usa texto `sr-only` dentro del enlace, en lugar de `aria-label`, para no pisar el texto visible.

### 4. Pie
El bloque "Productos de Calvy" recorre `APPS` y muestra un enlace "<Nombre> →" por app. Se quita la línea de descripción que había bajo Planeo, porque la franja ya la tiene.

## Risks / Trade-offs

- [Distrae de la cotización] → Va después de Nosotros, sin enlace en el menú, con tono menor y Cotizar inmediatamente después.
- [Luquitas es para personas y el sitio es B2B] → Se acepta como vitrina. El texto "Gratis y abiertas" la explica sin justificarla.
- [Los íconos copiados quedan desactualizados si las apps cambian su ícono] → Se reemplaza el archivo cuando pase. Es un caso raro.
- [Una app se cae y el enlace lleva a un error] → Fuera del alcance de este sitio. Si una app deja de estar disponible, se saca de `APPS`.

## Migration Plan

1. Implementar, compilar y verificar en local a 360, 390 y 1440 px.
2. Hacer push a `main`. Workers Builds despliega y se verifica en calvy.pe.
3. **Rollback:** revertir el commit. No hay cambios de infraestructura.
