## 1. Datos e íconos

- [x] 1.1 Descargar `pwa-192x192.png` de planeo.calvy.pe y `icon-192.png` de finanzas.calvy.pe a `src/assets/apps/` (`planeo.png`, `luquitas.png`) y revisar que sean PNG de 192×192
- [x] 1.2 En `src/data/sitio.ts`, reemplazar `PLANEO` por `APPS` (`id`, `nombre`, `descripcion`, `url`, `icono`) con Planeo y Luquitas, en ese orden

## 2. Sección Herramientas propias

- [x] 2.1 Crear `src/components/Herramientas.astro` con `id="herramientas"`, el eyebrow, el título h2 y la bajada del spec, y fondo blanco
- [x] 2.2 Tarjeta por app: ícono con `<Image>` (112 px mostrado a 56 px, `loading="lazy"`, `alt=""`), nombre como h3, descripción y enlace "Abrir ↗" con `target="_blank"`, `rel="noopener"`, `data-evento="app-<id>"` y texto `sr-only` "(se abre en una pestaña nueva)"
- [x] 2.3 Grilla `repeat(auto-fit, minmax(260px, 1fr))` de hasta 3 columnas, apilada en móvil
- [x] 2.4 Insertar la sección en `src/pages/index.astro` entre Nosotros y Cotizar, sin enlace en el header

## 3. Pie

- [x] 3.1 En `Footer.astro`, recorrer `APPS` en el bloque "Productos de Calvy" con un enlace "<Nombre> →" por app y quitar la descripción de Planeo

## 4. Verificación y despliegue

- [x] 4.1 `npm run build` sin errores ni placeholders y sin referencias a `PLANEO`
- [x] 4.2 Revisar a 360, 390 y 1440 px que no haya desborde, el orden Nosotros → Herramientas → Cotizar, y que no haya peticiones a los dominios de las apps al cargar
- [x] 4.3 Lighthouse móvil: mantener 100 en Performance, Accessibility, Best Practices y SEO (mínimo 95)
- [x] 4.4 Push a `main` y verificar la sección y el pie en calvy.pe
