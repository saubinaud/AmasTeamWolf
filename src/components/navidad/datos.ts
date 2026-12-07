/**
 * Gran Clausura Navideña 2026: una sola fuente para la landing (/navidad).
 * Las respuestas van al formulario "clausura-navidena" de Space ▸ Formularios
 * (script: 6-plataforma/eventos/crear-formulario-clausura-navidena.sql).
 * La fecha y la hora todavía no están: se avisan por WhatsApp. Cuando estén, se ponen aquí.
 */
export const CLAUSURA = {
  ruta: '/navidad',
  url: 'https://teamwolfxjma.com/navidad',
  slugFormulario: 'clausura-navidena',
  fecha: null as string | null, // p. ej. 'Sábado 19 de diciembre'
  hora: null as string | null, // p. ej. '4:00 p. m.'
  loboRegalo: '/media/navidad/lobo-regalo.webp',
  loboPatada: '/media/navidad/lobo-patada.webp',
  og: '/media/navidad/og-clausura.jpg',
};

/** Etiquetas de los campos en Space: el API recibe las respuestas por id de bloque y aquí se buscan por etiqueta. */
export const CAMPOS = {
  alumno: 'Nombre del alumno o alumna',
  whatsapp: 'WhatsApp del apoderado',
  correo: 'Correo del apoderado',
  asistencia: '¿Asistirá a la clausura?',
} as const;

/** Las opciones exactas del select de Space (si se cambian allá, se cambian aquí). */
export const ASISTE = 'Sí, asistirá y nosotros compramos su regalo';
export const NO_ASISTE = 'No podrá asistir';

/** Los nombres que ya se pusieron en la lista desde este teléfono (para no confirmar dos veces y para los hermanos). */
const CLAVE = 'clausura-navidena-2026';
export interface Confirmado { nombre: string; asiste: boolean; entradaUrl?: string | null }
export function confirmadosAqui(): Confirmado[] {
  try { return JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch { return []; }
}
export function guardarConfirmado(c: Confirmado) {
  try { localStorage.setItem(CLAVE, JSON.stringify([...confirmadosAqui().filter((x) => x.nombre !== c.nombre), c])); } catch { /* sin almacenamiento */ }
}

/** El primer nombre, para hablarle al niño por su nombre ("Mateo ya está en la lista"). */
export const primerNombre = (s: string) => {
  const p = s.trim().split(/[\s,]+/)[0] || '';
  return p ? p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() : '';
};

/** "mateo torres" → "Mateo Torres" (como se guarda en la lista de este teléfono). */
export const enTitulo = (s: string) =>
  s.trim().replace(/\s+/g, ' ').toLowerCase().replace(/(^|[\s,-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
