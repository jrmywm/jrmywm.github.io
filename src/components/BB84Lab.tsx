import { useEffect, useMemo, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { BB84 } from '../data/portfolio';
import { EASE_OUT_EXPO } from './MotionPrimitives';

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface QubitCell {
  id: number;
  sifted: boolean;
  error: boolean;
}

export function BB84Lab() {
  const prefersReducedMotion = useReducedMotion();
  const [eveProb, setEveProb] = useState(0);
  const [qubits, setQubits] = useState(128);
  const [seed, setSeed] = useState(42);

  const sim = useMemo(() => {
    const rng = mulberry32(seed + eveProb * 97 + qubits * 13);
    const p = eveProb / 100;

    let siftedCount = 0;
    let errorCount = 0;
    const preview: QubitCell[] = [];

    for (let i = 0; i < qubits; i++) {
      const aliceBit = rng() < 0.5 ? 0 : 1;
      const aliceBasis = rng() < 0.5 ? 0 : 1; // 0 = +, 1 = x

      let photonBit = aliceBit;
      let photonBasis = aliceBasis;

      if (rng() < p) {
        const eveBasis = rng() < 0.5 ? 0 : 1;
        const eveBit = eveBasis === photonBasis ? photonBit : rng() < 0.5 ? 0 : 1;
        photonBit = eveBit;
        photonBasis = eveBasis;
      }

      const bobBasis = rng() < 0.5 ? 0 : 1;
      const bobBit = bobBasis === photonBasis ? photonBit : rng() < 0.5 ? 0 : 1;

      const sifted = aliceBasis === bobBasis;
      const error = sifted && bobBit !== aliceBit;

      if (sifted) {
        siftedCount += 1;
        if (error) errorCount += 1;
      }

      if (i < 64) {
        preview.push({ id: i, sifted, error });
      }
    }

    const qber = siftedCount > 0 ? (errorCount / siftedCount) * 100 : 0;
    const expectedQber = 25 * p;

    return {
      siftedCount,
      errorCount,
      qber,
      expectedQber,
      aborted: qber > 11,
      preview,
    };
  }, [eveProb, qubits, seed]);

  const qberMotion = useMotionValue(prefersReducedMotion ? sim.qber : 0);
  const [qberDisplay, setQberDisplay] = useState(sim.qber.toFixed(1));

  useEffect(() => {
    if (prefersReducedMotion) {
      setQberDisplay(sim.qber.toFixed(1));
      return;
    }
    const controls = animate(qberMotion, sim.qber, {
      duration: 0.4,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setQberDisplay(latest.toFixed(1)),
    });
    return () => controls.stop();
  }, [sim.qber, prefersReducedMotion, qberMotion]);

  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      {/* Interactive Controls */}
      <div className="grid gap-5 border-b border-line pb-5 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bb84-eve" className="font-medium text-fg">
              Eve interception
            </label>
            <span className="font-mono text-accent">{eveProb}%</span>
          </div>
          <input
            id="bb84-eve"
            type="range"
            min={0}
            max={100}
            step={5}
            value={eveProb}
            onChange={(e) => setEveProb(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>

        <div className="sm:col-span-5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="bb84-qubits" className="font-medium text-fg">
              Qubits
            </label>
            <span className="font-mono text-fg">{qubits}</span>
          </div>
          <input
            id="bb84-qubits"
            type="range"
            min={32}
            max={512}
            step={32}
            value={qubits}
            onChange={(e) => setQubits(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>

        <div className="sm:col-span-2 sm:flex sm:justify-end">
          <button
            type="button"
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent/40 sm:w-auto"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Re-run</span>
          </button>
        </div>
      </div>

      {/* Measured Readout & Verdict */}
      <div className="mt-5 grid gap-4 sm:grid-cols-4 sm:items-center">
        <div>
          <div className="text-[11px] text-muted">Sifted key length</div>
          <div className="mt-0.5 font-mono text-lg font-medium text-fg">
            {sim.siftedCount} <span className="text-xs text-muted">/ {qubits}</span>
          </div>
        </div>

        <div>
          <div className="text-[11px] text-muted">Measured QBER</div>
          <div
            className={`mt-0.5 font-mono text-lg font-medium ${
              sim.aborted ? 'text-danger' : 'text-ok'
            }`}
          >
            {qberDisplay}%
          </div>
        </div>

        <div>
          <div className="text-[11px] text-muted">Expected QBER</div>
          <div className="mt-0.5 font-mono text-lg font-medium text-muted">
            ≈ {sim.expectedQber.toFixed(1)}%
          </div>
        </div>

        <div className="sm:flex sm:justify-end">
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
              sim.aborted
                ? 'border-danger/30 bg-danger/10 text-danger'
                : 'border-ok/30 bg-ok/10 text-ok'
            }`}
          >
            {sim.aborted ? 'Eavesdropper detected: abort' : 'Key accepted'}
          </span>
        </div>
      </div>

      {/* First 64 Qubits Grid */}
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
          <span>First 64 transmitted qubits</span>
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-muted/20" /> mismatch
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-fg/75" /> sifted
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-danger" /> error
            </span>
          </div>
        </div>

        <div className="grid grid-cols-16 gap-1">
          {sim.preview.map((cell, idx) => {
            const colorClass = cell.error
              ? 'bg-danger'
              : cell.sifted
                ? 'bg-fg/75'
                : 'bg-muted/20';

            return (
              <motion.div
                key={`${seed}-${eveProb}-${qubits}-${cell.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.2,
                  delay: prefersReducedMotion ? 0 : idx * 0.004,
                  ease: EASE_OUT_EXPO,
                }}
                title={
                  cell.error
                    ? `Qubit #${cell.id + 1}: sifted error`
                    : cell.sifted
                      ? `Qubit #${cell.id + 1}: sifted match`
                      : `Qubit #${cell.id + 1}: basis mismatch (discarded)`
                }
                className={`aspect-square rounded-[2px] ${colorClass}`}
              />
            );
          })}
        </div>
      </div>

      <p className="mt-4 border-t border-line pt-3 text-[11px] text-muted">
        {BB84.note}
      </p>
    </div>
  );
}
