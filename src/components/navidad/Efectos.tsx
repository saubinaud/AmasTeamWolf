import { useMemo } from 'react';
import { motion } from 'framer-motion';

/** Nieve suave en todo el fondo (solo CSS; se apaga con "reducir movimiento"). */
export function Nieve({ copos = 46 }: { copos?: number }) {
  const lista = useMemo(
    () =>
      Array.from({ length: copos }, (_, i) => ({
        i,
        x: Math.random() * 100,
        tam: 2 + Math.random() * 4,
        dur: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        deriva: (Math.random() - 0.5) * 80,
        op: 0.25 + Math.random() * 0.55,
      })),
    [copos],
  );
  return (
    <div className="nieve pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <style>{`
        @keyframes caer { from { transform: translate3d(0,-10vh,0); } to { transform: translate3d(var(--d),110vh,0); } }
        .nieve span { position: absolute; top: 0; border-radius: 9999px; background: #fff; animation: caer linear infinite; will-change: transform; }
        @media (prefers-reduced-motion: reduce) { .nieve { display: none; } }
      `}</style>
      {lista.map((c) => (
        <span
          key={c.i}
          style={{
            left: `${c.x}%`, width: c.tam, height: c.tam, opacity: c.op,
            animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`,
            ['--d' as string]: `${c.deriva}px`,
            filter: c.tam > 4.5 ? 'blur(1px)' : undefined,
          }}
        />
      ))}
    </div>
  );
}

const COLORES = ['#F47B20', '#FCA929', '#FFFFFF', '#E23B2E', '#FFE08A'];

/** Una lluvia corta de confeti desde el centro de su contenedor (se monta, explota y queda quieta). */
export function Confeti({ piezas = 36 }: { piezas?: number }) {
  const lista = useMemo(
    () =>
      Array.from({ length: piezas }, (_, i) => {
        const ang = (Math.PI * 2 * i) / piezas + Math.random() * 0.4;
        const dist = 110 + Math.random() * 160;
        return {
          i,
          x: Math.cos(ang) * dist,
          y: Math.sin(ang) * dist - 60,
          rot: Math.random() * 540 - 270,
          color: COLORES[i % COLORES.length],
          w: 6 + Math.random() * 6,
          h: 10 + Math.random() * 8,
        };
      }),
    [piezas],
  );
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" aria-hidden>
      {lista.map((p) => (
        <motion.span
          key={p.i}
          className="absolute rounded-[2px]"
          style={{ width: p.w, height: p.h, background: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 140], opacity: [1, 1, 0], rotate: p.rot, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut', times: [0, 0.45, 1] }}
        />
      ))}
    </div>
  );
}
