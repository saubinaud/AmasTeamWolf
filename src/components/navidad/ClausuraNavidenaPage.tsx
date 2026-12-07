import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CalendarClock, Check, Gift, MapPin, PartyPopper } from 'lucide-react';
import { HeaderMain } from '../HeaderMain';
import { FooterMain } from '../FooterMain';
import { useLayoutContext } from '../../layouts/MainLayout';
import { DIRECCION, DISTRITO } from '../../config/contacto';
import { CLAUSURA } from './datos';
import { Nieve } from './Efectos';
import { RegaloSorpresa } from './RegaloSorpresa';
import { FormularioClausura } from './FormularioClausura';

const irALista = () => document.getElementById('lista')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const aparecer = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.6 } };

const PASOS = [
  { n: '01', I: Check, t: 'Confirma', d: 'Su nombre y tu WhatsApp. Te toma un minuto.' },
  { n: '02', I: Gift, t: 'Elige su regalo', d: 'Lo que más le gusta. Nadie lo conoce mejor que tú.' },
  { n: '03', I: PartyPopper, t: 'A celebrar', d: 'Te avisamos por WhatsApp la fecha, la hora y los detalles.' },
];

/** Barra fija en el celular hasta que el formulario está a la vista. */
function BarraMovil({ oculta }: { oculta: boolean }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/85 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${oculta ? 'translate-y-full' : ''}`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center gap-3">
        <img src={CLAUSURA.loboRegalo} alt="" className="h-11 w-auto" />
        <p className="min-w-0 flex-1 text-sm font-semibold leading-tight text-white">¿Ya está en la lista del lobo?</p>
        <button onClick={irALista}
          className="rounded-xl bg-gradient-to-r from-[#F47B20] to-[#FCA929] px-4 py-3 text-sm font-bold text-white active:scale-95">
          Confirmar
        </button>
      </div>
    </div>
  );
}

export function ClausuraNavidenaPage() {
  const { onNavigate, onOpenMatricula, onCartClick, cartItemsCount } = useLayoutContext();
  const listaRef = useRef<HTMLElement>(null);
  const [listaVisible, setListaVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const el = listaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setListaVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0B0706] text-white">
      {/* luz cálida de fondo */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-48 right-[-10rem] h-[40rem] w-[40rem] rounded-full bg-[#F47B20]/25 blur-[120px]" />
        <div className="absolute bottom-[-14rem] left-[-12rem] h-[34rem] w-[34rem] rounded-full bg-[#B91C1C]/20 blur-[120px]" />
      </div>
      <Nieve />

      <div className="relative z-10">
        <HeaderMain onNavigate={onNavigate} onOpenMatricula={onOpenMatricula} onCartClick={onCartClick}
          cartItemsCount={cartItemsCount} currentPage="navidad" />

        {/* HERO */}
        <section className="container mx-auto px-4 pt-28 pb-10 sm:pt-32 lg:pt-36 lg:pb-20">
          <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="text-center lg:text-left">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#F47B20]/35 bg-[#F47B20]/10 px-4 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FCA929]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FCA929]">Gran Clausura Navideña 2026</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
                className="mt-6 text-[2.9rem] font-black uppercase leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
                ¿Tu lobo ya está<br />en <span className="relative inline-block text-[#F47B20]">la lista?
                  <svg className="absolute -bottom-2 left-0 w-full text-[#F47B20]/60" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                    <path d="M2 9 C 50 2, 120 2, 198 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/70 lg:mx-0">
                Cerramos el año con una gran celebración para todos nuestros alumnos. Confirma su asistencia en un minuto.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
                className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <button onClick={irALista}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#F47B20] to-[#FCA929] px-7 py-4 text-base font-black uppercase tracking-wide text-white shadow-[0_20px_50px_-12px_rgba(244,123,32,0.8)] transition hover:brightness-105 active:scale-[0.98]">
                  Ponerlo en la lista <ArrowDown className="h-5 w-5" />
                </button>
                <span className="inline-flex items-center gap-2 text-sm text-white/55">
                  <CalendarClock className="h-4 w-4 text-[#FCA929]" />
                  {CLAUSURA.fecha ? `${CLAUSURA.fecha}${CLAUSURA.hora ? ` · ${CLAUSURA.hora}` : ''}` : 'Fecha y hora: te avisamos por WhatsApp'}
                </span>
              </motion.div>
            </div>

            {/* el lobo con su regalo */}
            <div className="relative mx-auto w-[17rem] sm:w-[21rem] lg:w-[26rem]">
              <div className="absolute inset-[12%] rounded-full bg-gradient-to-b from-[#F47B20]/50 to-[#B91C1C]/30 blur-3xl" />
              <div className="absolute inset-x-[8%] bottom-[2%] h-6 rounded-[50%] bg-black/60 blur-md" />
              <motion.img
                src={CLAUSURA.loboRegalo}
                alt="El lobo de Team Wolf con gorro navideño y un regalo"
                width={676} height={1100}
                className="relative w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
                initial={{ opacity: 0, y: 30, rotate: -4 }}
                animate={{ opacity: 1, y: [0, -12, 0], rotate: 0 }}
                transition={{ opacity: { duration: 0.6 }, rotate: { duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 } }}
              />
            </div>
          </div>
        </section>

        {/* EL REGALO SORPRESA */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <motion.div {...aparecer}>
            <RegaloSorpresa />
          </motion.div>
        </section>

        {/* ASÍ FUNCIONA */}
        <section className="container mx-auto px-4 py-12 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <motion.img {...aparecer} src={CLAUSURA.loboPatada} alt="El lobo de Team Wolf dando una patada con gorro navideño"
              width={720} height={799} loading="lazy"
              className="mx-auto w-56 drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)] sm:w-72 lg:w-full lg:max-w-sm" />
            <div>
              <motion.h2 {...aparecer} className="text-center text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl lg:text-left">
                Así de <span className="text-[#F47B20]">fácil</span>
              </motion.h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {PASOS.map(({ n, I, t, d }, i) => (
                  <motion.article key={n} {...aparecer} transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                    <span className="absolute -right-2 -top-4 text-7xl font-black text-white/[0.05]">{n}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F47B20] text-white"><I className="h-5 w-5" /></span>
                    <h3 className="mt-5 text-xl font-black uppercase tracking-tight">{t}</h3>
                    <p className="mt-2 text-white/60">{d}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LA LISTA (formulario) */}
        <section id="lista" ref={listaRef} className="container mx-auto scroll-mt-24 px-4 pt-16 pb-28 md:py-24">
          <motion.div {...aparecer} className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FCA929]">La lista del lobo</p>
            <h2 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl">
              Pon su nombre <span className="text-[#F47B20]">aquí</span>
            </h2>
            <p className="mt-4 text-white/60 sm:text-lg">Mira cómo queda su etiqueta mientras escribes.</p>
          </motion.div>
          <div className="mx-auto max-w-5xl">
            <FormularioClausura />
          </div>
          <p className="mt-14 flex items-center justify-center gap-2 text-sm text-white/45">
            <MapPin className="h-4 w-4 text-[#F47B20]" /> {DIRECCION}, {DISTRITO}
          </p>
        </section>

        <FooterMain onNavigate={onNavigate} onOpenMatricula={onOpenMatricula} accion="ninguna" />
      </div>

      <BarraMovil oculta={listaVisible} />
    </div>
  );
}

export default ClausuraNavidenaPage;
