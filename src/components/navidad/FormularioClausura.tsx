import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Gift, Loader2, Mail, MessageCircle, QrCode, Search, Share2, UserPlus, X } from 'lucide-react';
import { API_BASE } from '../../config/api';
import { enlaceWhatsApp } from '../../config/contacto';
import { ASISTE, CAMPOS, CLAUSURA, NO_ASISTE, confirmadosAqui, enTitulo, guardarConfirmado, primerNombre, type Confirmado } from './datos';
import { Confeti } from './Efectos';

type Estado = 'cargando' | 'listo' | 'enviando' | 'enviado' | 'sin-formulario';

/** Lo que devuelve el API con el DNI del apoderado: hijos inscritos y contacto a medias (nunca completo). */
interface Familia { ref: string; hijos: string[]; telefono: string | null; correo: string | null }

const input =
  'w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-base text-white placeholder:text-white/30 outline-none transition focus:border-[#F47B20]/70 focus:bg-white/[0.07] focus:ring-4 focus:ring-[#F47B20]/15';

/** La etiqueta colgante del regalo: se escribe sola con el nombre del alumno mientras lo tipean. */
function Etiqueta({ nombre }: { nombre: string }) {
  const n = primerNombre(nombre);
  return (
    <div className="relative mx-auto w-full max-w-[19rem] select-none" aria-hidden>
      {/* hilo */}
      <svg className="absolute -top-14 left-10 h-16 w-24 text-white/40" viewBox="0 0 96 64" fill="none">
        <path d="M2 2 C 30 10, 40 50, 30 62" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      </svg>
      <motion.div
        animate={{ rotate: [-3, 2, -3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '2.6rem 1rem' }}
        className="relative rounded-[1.4rem] bg-[#FBF3E6] p-6 pl-8 text-[#1A1412] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
      >
        <span className="absolute left-6 top-5 h-4 w-4 rounded-full border-[3px] border-[#1A1412]/25 bg-[#0B0807]" />
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#1A1412]/45">Para</p>
        {/* Sin animación por letra: con AnimatePresence cada tecla encolaba una salida y la etiqueta se quedaba
            con un nombre a medias («SEBA» con «Sebastien» escrito). El tamaño baja con nombres largos. */}
        <p
          className={`mt-1 break-words font-black uppercase leading-none tracking-tight transition-colors ${
            n.length > 11 ? 'text-2xl' : n.length > 8 ? 'text-3xl' : 'text-4xl'
          } ${n ? 'text-[#F47B20]' : 'text-[#1A1412]/20'}`}
        >
          {n || 'Tu lobo'}
        </p>
        <div className="my-4 h-px bg-[#1A1412]/10" />
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1A1412]/45">De</p>
        <p className="mt-1 text-lg font-bold">Su familia</p>
        <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#1A1412]/55">
          <Gift className="h-4 w-4 text-[#F47B20]" /> Gran Clausura Navideña 2026
        </p>
      </motion.div>
    </div>
  );
}

/** La lista del lobo: el nombre entra con su check y confeti. */
function Lista({ ultimo, todos, onOtro, correo }: { ultimo: Confirmado; todos: Confirmado[]; onOtro: () => void; correo: string }) {
  const n = primerNombre(ultimo.nombre);
  const compartir = `Familia 🐺 Ya confirmé a ${n} para la Gran Clausura Navideña de Team Wolf. Confirmen aquí, es un minuto: ${CLAUSURA.url}`;
  return (
    <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="relative text-center" aria-live="polite">
      {ultimo.asiste && <Confeti piezas={44} />}
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${ultimo.asiste ? 'bg-[#F47B20]' : 'bg-white/10'}`}>
        {ultimo.asiste ? <Check className="h-8 w-8 text-white" strokeWidth={3} /> : <X className="h-7 w-7 text-white/70" />}
      </div>
      {ultimo.asiste ? (
        <>
          <h3 className="mt-5 text-3xl font-black uppercase leading-[0.95] tracking-tight">
            ¡{n} ya está en <span className="text-[#F47B20]">la lista!</span>
          </h3>
          <p className="mx-auto mt-3 max-w-sm text-white/65">
            Les escribiremos por WhatsApp con la fecha, la hora y los detalles del regalo.
          </p>
          {ultimo.entradaUrl && (
            <div className="mx-auto mt-5 max-w-sm rounded-2xl border border-[#F47B20]/30 bg-[#F47B20]/10 p-4 text-left">
              <p className="flex items-start gap-2 text-sm text-white/80">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA929]" />
                <span>Le enviamos su entrada con QR a <b className="text-white">{correo}</b>. La muestran al llegar.</span>
              </p>
              <a href={ultimo.entradaUrl} target="_blank" rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#FCA929] hover:text-white">
                <QrCode className="h-4 w-4" /> Ver su entrada
              </a>
            </div>
          )}
        </>
      ) : (
        <>
          <h3 className="mt-5 text-2xl font-black uppercase tracking-tight">Gracias por avisarnos</h3>
          <p className="mx-auto mt-3 max-w-sm text-white/65">Vamos a extrañar a {n}. Si cambian de planes, lo confirman aquí mismo.</p>
        </>
      )}

      <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">Desde este teléfono</p>
        <ul className="mt-2 space-y-2">
          {todos.map((c) => (
            <li key={c.nombre} className="flex items-center justify-between gap-3 text-sm">
              <span className="truncate font-semibold text-white">{c.nombre}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${c.asiste ? 'bg-[#F47B20]/15 text-[#FCA929]' : 'bg-white/10 text-white/60'}`}>
                {c.asiste ? 'Va' : 'No va'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3">
        <button type="button" onClick={onOtro}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 font-semibold text-white transition hover:border-[#F47B20]/60 active:scale-[0.98]">
          <UserPlus className="h-4 w-4" /> Confirmar a un hermano
        </button>
        {ultimo.asiste && (
          <a href={`https://wa.me/?text=${encodeURIComponent(compartir)}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-semibold text-[#06260F] transition hover:brightness-105 active:scale-[0.98]">
            <Share2 className="h-4 w-4" /> Pasar la voz a otra familia
          </a>
        )}
      </div>
    </motion.div>
  );
}

/** El formulario: envía al de Space (clausura-navidena), así las respuestas se ven y se exportan allá. */
export function FormularioClausura() {
  const [estado, setEstado] = useState<Estado>('cargando');
  const [ids, setIds] = useState<Record<string, number>>({});
  const [alumno, setAlumno] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [correo, setCorreo] = useState('');
  const [asiste, setAsiste] = useState<boolean | null>(null);
  const [dni, setDni] = useState('');
  const [familia, setFamilia] = useState<Familia | null>(null);
  const [buscando, setBuscando] = useState(false);
  const [sinFamilia, setSinFamilia] = useState(false);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [errorEnvio, setErrorEnvio] = useState('');
  const [todos, setTodos] = useState<Confirmado[]>(confirmadosAqui);
  const [ultimo, setUltimo] = useState<Confirmado | null>(null);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`${API_BASE}/formularios/${CLAUSURA.slugFormulario}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        const mapa: Record<string, number> = {};
        for (const b of json?.data?.bloques ?? []) if (b.label) mapa[b.label] = b.id;
        if (!vivo) return;
        if (!mapa[CAMPOS.alumno] || !mapa[CAMPOS.whatsapp] || !mapa[CAMPOS.asistencia] || !mapa[CAMPOS.correo]) return setEstado('sin-formulario');
        setIds(mapa);
        setEstado('listo');
      })
      .catch(() => vivo && setEstado('sin-formulario'));
    return () => { vivo = false; };
  }, []);

  const buscarFamilia = async () => {
    if (dni.replace(/\W/g, '').length < 8) { setErrores((x) => ({ ...x, dni: 'Escribe los 8 dígitos del DNI' })); return; }
    setBuscando(true); setSinFamilia(false); setErrores((x) => ({ ...x, dni: '' }));
    try {
      const r = await fetch(`${API_BASE}/formularios/${CLAUSURA.slugFormulario}/familia`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dni }),
      });
      const json = await r.json().catch(() => null);
      if (json?.data?.encontrada) {
        const f: Familia = json.data;
        setFamilia(f);
        const pendientes = f.hijos.filter((h) => !todos.some((c) => c.nombre === enTitulo(h)));
        setAlumno(enTitulo((pendientes[0] ?? f.hijos[0]) || ''));
      } else setSinFamilia(true);
    } catch { setSinFamilia(true); }
    setBuscando(false);
  };

  const olvidarFamilia = () => { setFamilia(null); setDni(''); setAlumno(''); setWhatsapp(''); setCorreo(''); };

  const validar = () => {
    const e: Record<string, string> = {};
    if (alumno.trim().length < 2) e.alumno = 'Escribe el nombre del alumno';
    const telGuardado = !!familia?.telefono && !whatsapp.trim();
    const correoGuardado = !!familia?.correo && !correo.trim();
    if (!telGuardado && whatsapp.replace(/\D/g, '').length < 9) e.whatsapp = 'Escribe un número de 9 dígitos';
    if (!correoGuardado && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) e.correo = correo.trim() ? 'Revisa el correo' : 'Escribe un correo: ahí le llega su entrada';
    if (asiste === null) e.asiste = 'Elige una opción';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validar()) return;
    setEstado('enviando');
    setErrorEnvio('');
    const datos = {
      [String(ids[CAMPOS.alumno])]: alumno.trim(),
      [String(ids[CAMPOS.whatsapp])]: whatsapp.trim(),
      [String(ids[CAMPOS.correo])]: correo.trim(),
      [String(ids[CAMPOS.asistencia])]: asiste ? ASISTE : NO_ASISTE,
    };
    try {
      const r = await fetch(`${API_BASE}/formularios/${CLAUSURA.slugFormulario}/responder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ datos, ...(familia ? { familia: { ref: familia.ref } } : {}) }),
      });
      const json = await r.json().catch(() => null);
      if (!r.ok || !json?.success) throw new Error(json?.message || json?.error);
      const c = { nombre: enTitulo(alumno), asiste: !!asiste, entradaUrl: json.data?.entrada?.url ?? null };
      guardarConfirmado(c);
      setTodos(confirmadosAqui());
      setUltimo(c);
      setEstado('enviado');
      requestAnimationFrame(() => caja.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    } catch (err) {
      setErrorEnvio(err instanceof Error && err.message ? err.message : 'No se pudo enviar. Inténtalo otra vez.');
      setEstado('listo');
    }
  };

  const otro = () => {
    const siguiente = familia?.hijos.find((h) => !confirmadosAqui().some((c) => c.nombre === enTitulo(h)));
    setAlumno(siguiente ? enTitulo(siguiente) : ''); setAsiste(null); setUltimo(null); setErrores({}); setEstado('listo');
  };

  return (
    <div ref={caja} className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <div className="pt-12 lg:pt-0">
        <Etiqueta nombre={estado === 'enviado' && ultimo ? ultimo.nombre : alumno} />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute -inset-px rounded-[28px] bg-gradient-to-b from-[#F47B20]/60 via-white/10 to-white/5" />
        <div className="relative rounded-[27px] bg-[#0E0A08] p-6 sm:p-8">
          {estado === 'enviado' && ultimo ? (
            <Lista ultimo={ultimo} todos={todos} onOtro={otro} correo={correo.trim() || familia?.correo || ''} />
          ) : estado === 'sin-formulario' ? (
            <div className="py-6 text-center">
              <p className="text-white/80">El formulario no está disponible en este momento.</p>
              <a href={enlaceWhatsApp('Hola, quiero confirmar la asistencia de mi hijo a la Gran Clausura Navideña')}
                target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-[#06260F]">
                <MessageCircle className="h-4 w-4" /> Confirmar por WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={enviar} noValidate className="space-y-6">
              {todos.length > 0 && (
                <p className="rounded-xl bg-[#F47B20]/10 px-4 py-3 text-sm text-[#FCA929]">
                  Ya confirmaste a {todos.map((c) => primerNombre(c.nombre)).join(', ')} desde este teléfono. Puedes sumar a otro hermano.
                </p>
              )}
              {familia ? (
                <div className="rounded-2xl border border-[#F47B20]/30 bg-[#F47B20]/10 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-bold text-white">
                      <Check className="h-4 w-4 text-[#FCA929]" strokeWidth={3} /> Encontramos a su familia
                    </p>
                    <button type="button" onClick={olvidarFamilia} className="text-xs text-white/50 underline-offset-2 hover:text-white hover:underline">No soy yo</button>
                  </div>
                  {familia.hijos.length > 1 && <p className="mt-2 text-xs text-white/60">Toca a quién confirmas:</p>}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {familia.hijos.map((h) => {
                      const nombre = enTitulo(h);
                      const elegido = alumno === nombre;
                      const listo = todos.some((c) => c.nombre === nombre);
                      return (
                        <button key={h} type="button" onClick={() => { setAlumno(nombre); setErrores((x) => ({ ...x, alumno: '' })); }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition active:scale-95 ${
                            elegido ? 'border-[#F47B20] bg-[#F47B20] text-white' : 'border-white/15 bg-white/[0.04] text-white/80 hover:border-white/30'}`}>
                          {listo && <Check className="h-3.5 w-3.5" strokeWidth={3} />} {nombre}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <label htmlFor="dni" className="block text-sm font-bold text-white">¿Ya es alumno? Completa todo con tu DNI</label>
                  <p className="mt-1 text-xs text-white/50">El DNI del apoderado. Traemos sus datos de la academia.</p>
                  <div className="mt-3 flex gap-2">
                    <input id="dni" className={`${input} py-3`} value={dni} inputMode="numeric" autoComplete="off" placeholder="DNI del apoderado" maxLength={12}
                      onChange={(e) => { setDni(e.target.value); setSinFamilia(false); setErrores((x) => ({ ...x, dni: '' })); }}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); void buscarFamilia(); } }} />
                    <button type="button" onClick={() => void buscarFamilia()} disabled={buscando}
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 font-bold text-[#1A1412] transition hover:bg-[#FBF3E6] active:scale-95 disabled:opacity-60">
                      {buscando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Buscar
                    </button>
                  </div>
                  {errores.dni && <p className="mt-1.5 text-sm text-red-400">{errores.dni}</p>}
                  {sinFamilia && <p className="mt-2 text-sm text-white/60">No encontramos ese DNI entre los alumnos inscritos. Completa los datos abajo.</p>}
                </div>
              )}
              <div>
                <label htmlFor="alumno" className="mb-2 block text-sm font-semibold text-white/85">Nombre del alumno o alumna</label>
                <input id="alumno" className={input} value={alumno} autoComplete="off" placeholder="Ej. Mateo Torres"
                  onChange={(e) => { setAlumno(e.target.value); setErrores((x) => ({ ...x, alumno: '' })); }} />
                {errores.alumno && <p className="mt-1.5 text-sm text-red-400">{errores.alumno}</p>}
              </div>
              <div>
                <label htmlFor="wsp" className="mb-2 block text-sm font-semibold text-white/85">WhatsApp del apoderado</label>
                <input id="wsp" className={input} value={whatsapp} inputMode="tel" autoComplete="tel" placeholder={familia?.telefono ? `${familia.telefono} (el que tenemos)` : '9XX XXX XXX'}
                  onChange={(e) => { setWhatsapp(e.target.value); setErrores((x) => ({ ...x, whatsapp: '' })); }} />
                {errores.whatsapp && <p className="mt-1.5 text-sm text-red-400">{errores.whatsapp}</p>}
                {familia?.telefono && !errores.whatsapp && <p className="mt-1.5 text-xs text-white/45">Déjalo vacío para usar el que tenemos. Si escribes otro, lo actualizamos en su ficha.</p>}
              </div>
              <div>
                <label htmlFor="correo" className="mb-2 block text-sm font-semibold text-white/85">Correo del apoderado</label>
                <input id="correo" type="email" className={input} value={correo} inputMode="email" autoComplete="email" placeholder={familia?.correo ? `${familia.correo} (el que tenemos)` : 'Ahí le llega su entrada'}
                  onChange={(e) => { setCorreo(e.target.value); setErrores((x) => ({ ...x, correo: '' })); }} />
                {errores.correo && <p className="mt-1.5 text-sm text-red-400">{errores.correo}</p>}
                {familia?.correo && !errores.correo && <p className="mt-1.5 text-xs text-white/45">Déjalo vacío para usar el que tenemos. Si escribes otro, lo actualizamos en su ficha.</p>}
              </div>
              <fieldset>
                <legend className="mb-2 block text-sm font-semibold text-white/85">¿Asistirá a la clausura?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { v: true, t: '¡Sí, va!', s: 'Y nosotros compramos su regalo', I: Gift },
                    { v: false, t: 'Esta vez no', s: 'No podrá asistir', I: X },
                  ].map(({ v, t, s, I }) => {
                    const activo = asiste === v;
                    return (
                      <button key={t} type="button" aria-pressed={activo}
                        onClick={() => { setAsiste(v); setErrores((x) => ({ ...x, asiste: '' })); }}
                        className={`flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition active:scale-[0.98] ${
                          activo
                            ? v ? 'border-[#F47B20] bg-[#F47B20]/15' : 'border-white/40 bg-white/10'
                            : 'border-white/10 bg-white/[0.03] hover:border-white/25'}`}>
                        <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${activo && v ? 'bg-[#F47B20] text-white' : 'bg-white/10 text-white/70'}`}>
                          <I className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block font-bold text-white">{t}</span>
                          <span className="block text-sm text-white/55">{s}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errores.asiste && <p className="mt-1.5 text-sm text-red-400">{errores.asiste}</p>}
              </fieldset>

              {errorEnvio && <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">{errorEnvio}</p>}

              <button type="submit" disabled={estado !== 'listo'}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#FCA929] px-6 py-4 text-base font-black uppercase tracking-wide text-white shadow-[0_18px_40px_-12px_rgba(244,123,32,0.7)] transition hover:brightness-105 active:scale-[0.99] disabled:opacity-60">
                {estado === 'enviando' || estado === 'cargando' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" strokeWidth={3} />}
                {estado === 'cargando' ? 'Cargando…' : 'Ponerlo en la lista'}
              </button>
              <p className="text-center text-xs text-white/40">Solo los usamos para enviarle su entrada y avisarles los detalles de la clausura.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
