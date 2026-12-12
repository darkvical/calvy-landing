/**
 * Worker de calvy.pe. Los archivos estáticos (dist/) los sirve Cloudflare directo;
 * este código solo atiende POST /api/cotizar: recibe el formulario y lo envía con Resend.
 * Secreto requerido: RESEND_API_KEY (Settings → Variables and Secrets del Worker).
 */
interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  COTIZAR_DESTINO?: string;
  COTIZAR_REMITENTE?: string;
}

const DESTINO = 'contacto@calvy.pe';
const REMITENTE = 'Calvy web <web@calvy.pe>';
const OBLIGATORIOS = ['nombre', 'empresa', 'contacto', 'tipo'] as const;
const OPCIONALES = ['cantidad', 'fecha', 'mensaje'] as const;
const TIPOS = ['Merch', 'BTL', 'Ambos'];
const MAX = 200;
const MAX_MENSAJE = 2000;
const CORREO_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Datos = Record<(typeof OBLIGATORIOS)[number] | (typeof OPCIONALES)[number], string>;

function quiereJson(req: Request): boolean {
  return (req.headers.get('Accept') ?? '').includes('application/json');
}

function responder(req: Request, ok: boolean, status = 200, error?: string): Response {
  if (quiereJson(req)) {
    return Response.json(ok ? { ok: true } : { ok: false, error }, { status });
  }
  const destino = ok ? '/gracias' : '/?error=1#cotizar';
  return new Response(null, { status: 303, headers: { Location: destino } });
}

function escapar(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

async function leer(req: Request): Promise<Record<string, string>> {
  const tipo = req.headers.get('Content-Type') ?? '';
  if (tipo.includes('application/json')) {
    const body = (await req.json()) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(body).map(([k, v]) => [k, typeof v === 'string' ? v : '']));
  }
  const form = await req.formData();
  const out: Record<string, string> = {};
  form.forEach((v, k) => {
    if (typeof v === 'string') out[k] = v;
  });
  return out;
}

function validar(c: Record<string, string>): { datos?: Datos; error?: string } {
  const datos = {} as Datos;
  for (const k of OBLIGATORIOS) {
    const v = (c[k] ?? '').trim();
    if (!v) return { error: `Falta el campo ${k}` };
    if (v.length > MAX) return { error: `El campo ${k} es demasiado largo` };
    datos[k] = v;
  }
  if (!TIPOS.includes(datos.tipo)) return { error: 'Tipo no válido' };
  for (const k of OPCIONALES) {
    const v = (c[k] ?? '').trim();
    if (v.length > (k === 'mensaje' ? MAX_MENSAJE : MAX)) return { error: `El campo ${k} es demasiado largo` };
    datos[k] = v;
  }
  return { datos };
}

async function cotizar(request: Request, env: Env): Promise<Response> {
  let campos: Record<string, string>;
  try {
    campos = await leer(request);
  } catch {
    return responder(request, false, 400, 'Solicitud no válida');
  }

  // Honeypot: los bots llenan el campo oculto. Respondemos como si todo fuera bien.
  if ((campos.website ?? '').trim()) return responder(request, true);

  const { datos, error } = validar(campos);
  if (!datos) return responder(request, false, 400, error);

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY no está configurada');
    return responder(request, false, 500, 'Envío no disponible');
  }

  const filas: [string, string][] = [
    ['Nombre', datos.nombre],
    ['Empresa', datos.empresa],
    ['Correo o teléfono', datos.contacto],
    ['Qué necesita', datos.tipo],
    ['Cantidad aproximada', datos.cantidad || '—'],
    ['Fecha requerida', datos.fecha || '—'],
    ['Mensaje', datos.mensaje || '—'],
  ];
  const text = filas.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html =
    '<h2 style="font-family:sans-serif">Nueva solicitud de cotización desde calvy.pe</h2>' +
    '<table style="font-family:sans-serif;border-collapse:collapse">' +
    filas
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;padding:6px 12px 6px 0;vertical-align:top">${escapar(k)}</th>` +
          `<td style="padding:6px 0;white-space:pre-wrap">${escapar(v)}</td></tr>`,
      )
      .join('') +
    '</table>';

  const correo: Record<string, unknown> = {
    from: env.COTIZAR_REMITENTE || REMITENTE,
    to: [env.COTIZAR_DESTINO || DESTINO],
    subject: `Cotización web: ${datos.tipo} · ${datos.empresa}`.replace(/[\r\n]+/g, ' '),
    text,
    html,
  };
  if (CORREO_RE.test(datos.contacto)) correo.reply_to = datos.contacto;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(correo),
    });
    if (!r.ok) {
      console.error('Resend respondió', r.status, await r.text());
      return responder(request, false, 502, 'No se pudo enviar');
    }
  } catch (e) {
    console.error('Error llamando a Resend', e);
    return responder(request, false, 502, 'No se pudo enviar');
  }

  return responder(request, true);
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    // www.calvy.pe → calvy.pe (redirección permanente, conserva ruta y query).
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.toString(), 301);
    }
    const { pathname } = url;
    if (pathname === '/api/cotizar') {
      if (request.method !== 'POST') {
        return new Response('Método no permitido', { status: 405, headers: { Allow: 'POST' } });
      }
      return cotizar(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
