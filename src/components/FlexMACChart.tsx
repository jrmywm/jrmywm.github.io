import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { FLEXMAC } from '../data/portfolio';
import { EASE_OUT_EXPO } from './MotionPrimitives';

type MetricMode = 'area' | 'latency';

function AnimatedNumber({
  value,
  decimals,
  suffix,
}: {
  value: number;
  decimals: number;
  suffix: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const motionVal = useMotionValue(prefersReducedMotion ? value : 0);
  const [display, setDisplay] = useState(
    prefersReducedMotion ? value.toLocaleString(undefined, { maximumFractionDigits: decimals }) : '0',
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplay(
        value.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }),
      );
      return;
    }

    const controls = animate(motionVal, value, {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        setDisplay(
          latest.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }),
        );
      },
    });
    return () => controls.stop();
  }, [value, decimals, prefersReducedMotion, motionVal]);

  return (
    <span className="font-mono text-xs text-fg">
      {display} {suffix}
    </span>
  );
}

export function FlexMACChart() {
  const [mode, setMode] = useState<MetricMode>('area');
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();

  const maxVal =
    mode === 'area'
      ? Math.max(...FLEXMAC.designs.map((d) => d.areaUm2))
      : Math.max(...FLEXMAC.designs.map((d) => d.latencyUs));

  return (
    <div ref={containerRef} className="rounded-xl border border-line bg-surface p-5">
      {/* Header & Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <div className="text-xs font-medium text-fg">SKY130 HD Comparison (359 images)</div>
          <div className="text-[11px] text-muted">
            {mode === 'area' ? 'Mapped standard-cell area (µm²)' : 'Mean latency at own setup period (µs)'}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="FlexMAC metric toggle"
          className="inline-flex rounded-lg border border-line bg-bg p-0.5"
        >
          {(
            [
              { id: 'area', label: 'Cell area' },
              { id: 'latency', label: 'Latency' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="flexmacTogglePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md border border-line bg-surface shadow-2xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Bars */}
      <div className="mt-5 space-y-4">
        {FLEXMAC.designs.map((design, idx) => {
          const val = mode === 'area' ? design.areaUm2 : design.latencyUs;
          const pct = (val / maxVal) * 100;

          return (
            <div key={design.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-fg">{design.label}</span>
                  {design.best && (
                    <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                      best
                    </span>
                  )}
                </div>

                {inView || prefersReducedMotion ? (
                  <AnimatedNumber
                    value={val}
                    decimals={mode === 'area' ? 0 : 2}
                    suffix={mode === 'area' ? 'µm²' : 'µs'}
                  />
                ) : (
                  <span className="font-mono text-xs text-muted">0</span>
                )}
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg">
                <motion.div
                  key={`${design.id}-${mode}`}
                  initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                  animate={inView || prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{ width: `${pct}%`, transformOrigin: 'left' }}
                  className={`h-full rounded-full ${
                    design.best ? 'bg-accent' : 'bg-muted/35'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Follow-up & Caveat */}
      <div className="mt-5 space-y-1 border-t border-line pt-4 text-xs">
        <div className="font-medium text-fg">{FLEXMAC.followup}</div>
        <div className="text-muted">{FLEXMAC.caveat}</div>
      </div>
    </div>
  );
}
