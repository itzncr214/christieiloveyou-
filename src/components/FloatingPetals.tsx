import { type CSSProperties, useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: string;
  size: number;
  color: string;
  dur: string;
  delay: string;
  driftX: string;
  driftRot: string;
}

const PETAL_COLORS = ['#f4b6c5', '#e4839f', '#fbd5df', '#fff1f4', '#cf5c7c'];

const AMBIENT_PETALS: Petal[] = Array.from({ length: 8 }, (_, idx) => ({
  id: idx + 1,
  left: `${8 + idx * 12}%`,
  size: 10 + (idx % 4) * 3,
  color: PETAL_COLORS[idx % PETAL_COLORS.length],
  dur: `${12 + (idx % 4) * 2.5}s`,
  delay: `${idx * 1.4}s`,
  driftX: `${idx % 2 === 0 ? 35 : -30}px`,
  driftRot: `${idx % 2 === 0 ? 220 : -200}deg`,
}));

const MOTES = Array.from({ length: 12 }, (_, idx) => ({
  id: idx,
  left: `${10 + ((idx * 23) % 82)}%`,
  top: `${18 + ((idx * 17) % 62)}%`,
  size: 3 + (idx % 3) * 2,
  dur: `${5.5 + (idx % 4) * 1.5}s`,
  delay: `${(idx * 0.65).toFixed(2)}s`,
  driftX: `${idx % 2 === 0 ? 18 : -16}px`,
}));

function buildBurst(key: number): Petal[] {
  return Array.from({ length: 24 }, (_, idx) => {
    const seed = (key * 37 + idx * 19) % 100;
    return {
      id: key * 100 + idx,
      left: `${(idx * 4.1 + (seed % 7)) % 96}%`,
      size: 11 + (seed % 10),
      color: PETAL_COLORS[idx % PETAL_COLORS.length],
      dur: `${5.5 + (seed % 3.5)}s`,
      delay: `${(idx * 0.11).toFixed(2)}s`,
      driftX: `${(idx % 2 === 0 ? 1 : -1) * (25 + (seed % 45))}px`,
      driftRot: `${(idx % 2 === 0 ? 1 : -1) * (170 + (seed % 180))}deg`,
    };
  });
}

export function FloatingPetals({ burstKey }: { burstKey: number }) {
  const [burstPetals, setBurstPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (burstKey === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setBurstPetals(buildBurst(burstKey));
    const timer = window.setTimeout(() => setBurstPetals([]), 9500);
    return () => window.clearTimeout(timer);
  }, [burstKey]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Warm sunlit floating motes */}
      {MOTES.map((m) => (
        <span
          key={m.id}
          className="animate-float-mote absolute rounded-full bg-white/80 blur-[0.5px]"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              '--mote-dur': m.dur,
              '--mote-delay': m.delay,
              '--mote-x': m.driftX,
            } as CSSProperties
          }
        />
      ))}

      {/* Gentle continuous ambient tulip petals */}
      {AMBIENT_PETALS.map((petal) => (
        <span
          key={`ambient-${petal.id}`}
          className="animate-petal-ambient absolute top-0 block"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.45}px`,
              backgroundColor: petal.color,
              borderRadius: '65% 35% 65% 35% / 75% 40% 60% 25%',
              '--drift-dur': petal.dur,
              '--drift-delay': petal.delay,
              '--drift-x': petal.driftX,
              '--drift-rot': petal.driftRot,
            } as CSSProperties
          }
        />
      ))}

      {/* Celebratory soft tulip petal burst */}
      {burstPetals.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-fall absolute top-0 block"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.45}px`,
              backgroundColor: petal.color,
              borderRadius: '65% 35% 65% 35% / 75% 40% 60% 25%',
              '--drift-dur': petal.dur,
              '--drift-delay': petal.delay,
              '--drift-x': petal.driftX,
              '--drift-rot': petal.driftRot,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
