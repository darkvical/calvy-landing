# calvy.pe

Sitio comercial de Calvy (merchandising corporativo y BTL en Lima). Astro con salida estática, publicado en Cloudflare Pages.

## Desarrollo

```bash
nvm use            # Node 24 (Astro 7 requiere ≥ 22.23)
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ y verifica que no queden placeholders
npm run pages:dev  # sirve dist/ con la función del formulario (http://localhost:8788)
```

Para probar el envío real del formulario en local, copia `.dev.vars.example` a `.dev.vars` y pon tu clave de Resend.

## Dónde se edita cada cosa

- Textos, servicios, galería, pasos, contacto y WhatsApp: `src/data/sitio.ts`.
- Ilustraciones: `src/assets/ilustraciones/`. Para usar fotos reales, cambia el import en `sitio.ts`.
- Secciones: `src/components/`. Páginas: `src/pages/`.
- Formulario: `functions/api/cotizar.ts`, que envía con Resend a `contacto@calvy.pe`.

## Despliegue en Cloudflare Pages

1. Crea el proyecto en Pages conectado a este repositorio: build `npm run build`, salida `dist`, variable `NODE_VERSION=24`.
2. En Settings → Variables and Secrets, agrega el secreto `RESEND_API_KEY`.
3. En Resend, verifica el dominio `calvy.pe`. Eso agrega registros TXT de SPF y DKIM; **no toques los MX**.
4. Activa Web Analytics desde el panel del proyecto.
5. En Custom domains, agrega `calvy.pe` y `www.calvy.pe`. Pages solo crea los registros de la raíz y `www`; confirma que los MX de Google Workspace siguen intactos.
