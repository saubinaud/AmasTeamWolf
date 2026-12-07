import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Hand, Heart } from 'lucide-react';
import { Confeti } from './Efectos';

/**
 * El gancho del medio: una caja de regalo que se mueve sola hasta que la tocan.
 * Al abrirla sale la noticia de este año: cada familia compra el regalo de su hijo.
 */
export function RegaloSorpresa() {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
      <button
        type="button"
        onClick={() => setAbierto(true)}
        disabled={abierto}
        aria-label={abierto ? 'Regalo abierto' : 'Abrir el regalo'}
        className="group relative h-56 w-56 outline-none sm:h-64 sm:w-64"
      >
        {/* brillo */}
        <div className="absolute inset-6 rounded-full bg-[#F47B20]/30 blur-3xl transition-opacity group-hover:opacity-100" />

        <motion.div
          className="absolute inset-x-6 bottom-4 top-20"
          animate={abierto ? { rotate: 0 } : { rotate: [0, -4, 4, -3, 3, 0] }}
          transition={abierto ? { duration: 0.2 } : { duration: 0.9, repeat: Infinity, repeatDelay: 1.6 }}
        >
          {/* caja */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FF8A2E] to-[#D9600F] shadow-[0_24px_60px_-12px_rgba(244,123,32,0.6)]" />
          <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-white/90" />
          {/* tapa */}
          <motion.div
            className="absolute -inset-x-3 -top-10 h-12 origin-bottom-left"
            animate={abierto ? { y: -90, x: 40, rotate: 28, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#FFA04D] to-[#F47B20] shadow-lg" />
            <div className="absolute inset-y-0 left-1/2 w-7 -translate-x-1/2 bg-white" />
            {/* lazo */}
            <div className="absolute -top-7 left-1/2 flex -translate-x-1/2 gap-1">
              <span className="block h-9 w-12 -rotate-12 rounded-full border-[7px] border-white" />
              <span className="block h-9 w-12 rotate-12 rounded-full border-[7px] border-white" />
            </div>
          </motion.div>
        </motion.div>

        {abierto && <Confeti />}
      </button>

      <AnimatePresence mode="wait">
        {!abierto ? (
          <motion.p
            key="toca"
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-white/80"
          >
            <Hand className="h-4 w-4 text-[#FCA929]" /> Tócalo: hay una novedad adentro
          </motion.p>
        ) : (
          <motion.div
            key="novedad"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FCA929]">La novedad de este año</p>
            <h3 className="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-4xl">
              El regalo lo eliges <span className="text-[#F47B20]">tú</span>
            </h3>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              Cada familia compra el regalo de su hijo o hija. Así recibe algo que de verdad le gusta, y nadie se queda sin el suyo.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/50">
              <Heart className="h-4 w-4 text-[#F47B20]" /> Nadie lo conoce mejor que ustedes
            </p>
            <div>
              <button type="button" onClick={() => document.getElementById('lista')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-black uppercase tracking-wide text-[#1A1412] transition hover:bg-[#FBF3E6] active:scale-[0.98]">
                Confirmar su asistencia <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
