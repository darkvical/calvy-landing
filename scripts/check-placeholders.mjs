// Falla el build si el HTML generado contiene placeholders del diseño.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PROHIBIDOS = ['[N]', '[Cliente', '[correo]', '[Distrito]', '[Razón social]', 'RUC [', '[número]', '[POR DEFINIR'];
const dir = 'dist';

function html(d) {
  return readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : [];
  });
}

const errores = [];
for (const archivo of html(dir)) {
  const contenido = readFileSync(archivo, 'utf8');
  for (const p of PROHIBIDOS) if (contenido.includes(p)) errores.push(`${archivo}: contiene "${p}"`);
}

if (errores.length) {
  console.error('Placeholders encontrados:\n' + errores.join('\n'));
  process.exit(1);
}
console.log('Sin placeholders ✓');
