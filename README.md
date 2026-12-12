# calvy.pe

Sitio comercial de Calvy (merchandising corporativo y BTL en Lima). Astro con salida estática, publicado en Cloudflare Workers (archivos estáticos más un Worker para el formulario).

## Desarrollo

```bash
nvm use            # Node 24 (Astro 7 requiere ≥ 22.23)
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ y verifica que no queden placeholders
npm run worker:dev # sirve dist/ con el Worker del formulario (http://localhost:8787)
```

Para probar el envío real del formulario en local, copia `.dev.vars.example` a `.dev.vars` y pon tu clave de Resend.

## Dónde se edita cada cosa

- Textos, servicios, galería, pasos, contacto y WhatsApp: `src/data/sitio.ts`.
- Ilustraciones: `src/assets/ilustraciones/`. Para usar fotos reales, cambia el import en `sitio.ts`.
- Secciones: `src/components/`. Páginas: `src/pages/`.
- Formulario: `worker/index.ts` (atiende `POST /api/cotizar`), que envía con Resend a `contacto@calvy.pe`. La configuración está en `wrangler.jsonc`.

## Despliegue en Cloudflare Workers

1. En Workers & Pages → Create application → Import a repository, elige este repositorio. Nombre `calvy-landing` (debe coincidir con `name` en `wrangler.jsonc`), build `npm run build`, deploy `npx wrangler deploy`, variable de build `NODE_VERSION=24`. Cada push a `main` despliega.
2. En Settings → Variables and Secrets del Worker, agrega el secreto `RESEND_API_KEY`.
3. En Resend, verifica el dominio `calvy.pe`. Eso agrega registros TXT de SPF y DKIM; **no toques los MX**.
4. Activa Web Analytics para el sitio en el panel de Cloudflare.
5. En Settings → Domains & Routes, agrega `calvy.pe` y `www.calvy.pe` como Custom domains. Solo se crean los registros de la raíz y `www`; confirma que los MX de Google Workspace siguen intactos.
