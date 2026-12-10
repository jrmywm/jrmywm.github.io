import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

interface Packet {
  id: number;
  region: 0 | 1 | 2 | 3;
  allowed: boolean;
}

type UpdateMode = 'stop' | 'shadow';

const REGION_Y: Record<0 | 1 | 2 | 3, number> = {
  0: 66,
  1: 106,
  2: 146,
  3: 186,
};

const ALLOWED_REGIONS = new Set<number>([0, 2]);

export function FirewallFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<UpdateMode>('shadow');
  const [packets, setPackets] = useState<Packet[]>([]);
  const [counts, setCounts] = useState({ allowed: 0, denied: 0, stalls: 0 });
  const [shadowPulseId, setShadowPulseId] = useState(0);
  const [updatingState, setUpdatingState] = useState<'idle' | 'stalled' | 'swapping'>('idle');
  const [denyFlash, setDenyFlash] = useState(false);

  const nextId = useRef(1);
  const modeRef = useRef<UpdateMode>(mode);
  const stalledRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'shadow') {
      stalledRef.current = false;
      setUpdatingState('idle');
    }
  }, [mode]);

  const triggerUpdate = useCallback(() => {
    setShadowPulseId((p) => p + 1);
    if (modeRef.current === 'stop') {
      stalledRef.current = true;
      setUpdatingState('stalled');
      setCounts((c) => ({ ...c, stalls: c.stalls + 1 }));
      window.setTimeout(() => {
        stalledRef.current = false;
        setUpdatingState('idle');
      }, 1750);
    } else {
      setUpdatingState('swapping');
      window.setTimeout(() => {
        setUpdatingState('idle');
      }, 950);
    }
  }, []);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const spawnInterval = window.setInterval(() => {
      if (stalledRef.current) return;

      const region = Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3;
      const allowed = ALLOWED_REGIONS.has(region);
      const id = nextId.current++;

      setPackets((prev) => [...prev.slice(-7), { id, region, allowed }]);

      window.setTimeout(() => {
        setCounts((c) => ({
          ...c,
          allowed: c.allowed + (allowed ? 1 : 0),
          denied: c.denied + (allowed ? 0 : 1),
        }));
        if (!allowed) {
          setDenyFlash(true);
          window.setTimeout(() => setDenyFlash(false), 320);
        }
      }, 650);
    }, 820);

    const pulseInterval = window.setInterval(() => {
      triggerUpdate();
    }, 6400);

    return () => {
      window.clearInterval(spawnInterval);
      window.clearInterval(pulseInterval);
    };
  }, [inView, prefersReducedMotion, triggerUpdate]);

  const staticPackets: Packet[] = [
    { id: 101, region: 0, allowed: true },
    { id: 102, region: 1, allowed: false },
    { id: 103, region: 2, allowed: true },
  ];

  const activePackets = prefersReducedMotion ? staticPackets : packets;

  return (
    <div ref={containerRef} className="card-elevated rounded-xl border border-line bg-surface p-4 sm:p-5">
      {/* Interactive Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
        <div
          role="tablist"
          aria-label="SoCShield permission update mode"
          className="inline-flex rounded-lg border border-line bg-bg p-0.5"
        >
          {(
            [
              { id: 'stop', label: 'Stop-and-program (SHADOW=0)' },
              { id: 'shadow', label: 'Shadow bank (SHADOW=1)' },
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
                className={`relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="socshieldModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md border border-line bg-surface shadow-2xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={triggerUpdate}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 py-1 text-[11px] font-medium text-fg transition-colors hover:border-accent/45"
        >
          <RefreshCw className="h-3 w-3 text-accent" />
          <span>Trigger update</span>
        </button>
      </div>

      {/* Live Counters Strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[11px] text-muted">
          {mode === 'stop'
            ? 'Reconfiguration pauses DMA traffic until programming completes.'
            : 'Inactive shadow bank updates alongside live traffic, then swaps atomically.'}
        </span>
        <div className="flex items-center gap-3.5 font-mono text-[11px]">
          <span className="text-ok">allowed: {prefersReducedMotion ? 12 : counts.allowed}</span>
          <span className="text-danger">denied: {prefersReducedMotion ? 7 : counts.denied}</span>
          <span className={counts.stalls > 0 ? 'text-warn' : 'text-muted'}>
            stalls: {prefersReducedMotion ? (mode === 'stop' ? 2 : 0) : counts.stalls}
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 560 225"
        className="mt-2 w-full select-none"
        role="img"
        aria-label="SoCShield architecture showing PicoRV32 CPU, untrusted DMA peripheral, firewall, and 4 SRAM regions"
      >
        {/* PicoRV32 CPU box */}
        <rect
          x="18"
          y="14"
          width="148"
          height="46"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-line"
        />
        <text x="92" y="34" textAnchor="middle" fill="currentColor" className="text-[11px] font-semibold text-fg">
          PicoRV32 CPU
        </text>
        <text x="92" y="49" textAnchor="middle" fill="currentColor" className="font-mono text-[9.5px] text-muted">
          RV32I trusted config
        </text>

        {/* CPU -> Firewall config dashed link */}
        <path
          d="M 166 37 L 278 37 L 278 72"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          className="text-muted/60"
        />
        <text x="224" y="29" textAnchor="middle" fill="currentColor" className="font-mono text-[9px] text-muted">
          {mode === 'stop' ? 'reconfigure (stop)' : 'shadow-bank write'}
        </text>

        {/* Animated config pulse */}
        {!prefersReducedMotion && shadowPulseId > 0 && (
          <motion.circle
            key={`pulse-${shadowPulseId}`}
            r="4"
            fill="currentColor"
            className={mode === 'stop' ? 'text-warn' : 'text-accent'}
            initial={{ cx: 166, cy: 37, opacity: 1 }}
            animate={{ cx: [166, 278, 278], cy: [37, 37, 74], opacity: [0.9, 1, 0] }}
            transition={{ duration: 0.85, times: [0, 0.75, 1], ease: 'linear' }}
          />
        )}

        {/* DMA Peripheral box */}
        <rect
          x="18"
          y="96"
          width="148"
          height="64"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className={updatingState === 'stalled' ? 'text-warn/70' : 'text-line'}
        />
        <text x="92" y="124" textAnchor="middle" fill="currentColor" className="text-[11px] font-semibold text-fg">
          DMA peripheral
        </text>
        <text x="92" y="140" textAnchor="middle" fill="currentColor" className="font-mono text-[9.5px] text-muted">
          {updatingState === 'stalled' ? 'PAUSED (backpressure)' : '(untrusted requester)'}
        </text>

        {/* Bus DMA -> Firewall */}
        <line
          x1="166"
          y1="128"
          x2="228"
          y2="128"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeDasharray={updatingState === 'stalled' ? '3 3' : undefined}
          className={updatingState === 'stalled' ? 'text-warn' : 'text-muted/60'}
        />

        {/* Firewall box */}
        <rect
          x="228"
          y="74"
          width="102"
          height="108"
          rx="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className={
            updatingState === 'stalled'
              ? 'text-warn'
              : denyFlash
                ? 'text-danger'
                : updatingState === 'swapping'
                  ? 'text-ok'
                  : 'text-accent/70'
          }
        />
        <text x="279" y="96" textAnchor="middle" fill="currentColor" className="text-[12px] font-semibold text-fg">
          Firewall
        </text>
        <text x="279" y="110" textAnchor="middle" fill="currentColor" className="font-mono text-[9.5px] text-muted">
          4-region check
        </text>
        {/* Clear channel through the firewall (y 128): requests are checked here. */}
        <line x1="230" y1="128" x2="328" y2="128" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" className="text-muted/40" />

        {/* Inner Shadow Bank Indicator */}
        {mode === 'shadow' && (
          <g>
            <rect
              x="240"
              y="142"
              width="78"
              height="24"
              rx="4"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeDasharray="2 2"
              className={updatingState === 'swapping' ? 'text-ok' : 'text-accent/45'}
            />
            <text
              x="279"
              y="157"
              textAnchor="middle"
              fill="currentColor"
              className={`font-mono text-[8.5px] ${
                updatingState === 'swapping' ? 'text-ok' : 'text-muted'
              }`}
            >
              {updatingState === 'swapping' ? 'bank swap!' : 'shadow bank'}
            </text>
          </g>
        )}

        {/* Stall label */}
        {updatingState === 'stalled' && (
          <text
            x="279"
            y="158"
            textAnchor="middle"
            fill="currentColor"
            className="font-mono text-[9.5px] font-semibold text-warn"
          >
            STALL: RECONFIG
          </text>
        )}

        {/* Brief DENY flash */}
        <AnimatePresence>
          {denyFlash && (
            <motion.text
              x="279"
              y="178"
              textAnchor="middle"
              fill="currentColor"
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-mono text-[9.5px] font-semibold text-danger"
            >
              DENY
            </motion.text>
          )}
        </AnimatePresence>

        {/* Bus lines Firewall -> SRAM regions */}
        {([0, 1, 2, 3] as const).map((r) => {
          const y = REGION_Y[r];
          const allowed = ALLOWED_REGIONS.has(r);
          return (
            <g key={`sram-${r}`}>
              <line
                x1="330"
                y1="128"
                x2="394"
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray={allowed ? undefined : '3 3'}
                className={allowed ? 'text-muted/50' : 'text-muted/25'}
              />
              <rect
                x="394"
                y={y - 14}
                width="148"
                height="28"
                rx="6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
                className={allowed ? 'text-ok/45' : 'text-danger/35'}
              />
              <text
                x="406"
                y={y + 3.5}
                fill="currentColor"
                className="font-mono text-[10.5px] font-medium text-fg"
              >
                SRAM R{r}
              </text>
              <text
                x="530"
                y={y + 3.5}
                textAnchor="end"
                fill="currentColor"
                className={`font-mono text-[9.5px] ${allowed ? 'text-ok' : 'text-danger'}`}
              >
                {allowed ? 'allowed' : 'denied'}
              </text>
            </g>
          );
        })}

        {/* Animated request packets */}
        {prefersReducedMotion
          ? activePackets.map((pkt) => (
              <circle
                key={pkt.id}
                cx={pkt.allowed ? 412 : 210}
                cy={pkt.allowed ? REGION_Y[pkt.region] : 128}
                r="4.5"
                fill="currentColor"
                className={pkt.allowed ? 'text-ok' : 'text-danger'}
              />
            ))
          : activePackets.map((pkt) => {
              // Every request looks the same until it is checked in the firewall's clear
              // channel (y 128, between the labels and the shadow-bank box). Allowed requests
              // continue to the SRAM box edge; denied ones never reach memory and return to
              // the requester as an error response.
              // Every keyframe array has the same length as its `times` array. Dots appear and
              // vanish by radius: framer-motion hands opacity to the Web Animations API, and
              // on these SVG circles the finished value did not stick.
              const targetY = REGION_Y[pkt.region];
              const request = (
                <motion.circle
                  key={`req-${pkt.id}`}
                  initial={{ cx: 166, cy: 128, r: 4.5 }}
                  animate={{ cx: [166, 279, 279], cy: [128, 128, 128], r: [4.5, 4.5, 0] }}
                  transition={{
                    duration: pkt.allowed ? 1.5 : 1.6,
                    times: [0, 0.4, 0.41],
                    ease: 'linear',
                  }}
                  fill="currentColor"
                  className="text-muted"
                />
              );
              const outcome = pkt.allowed ? (
                <motion.circle
                  key={`ok-${pkt.id}`}
                  initial={{ cx: 279, cy: 128, r: 0 }}
                  animate={{
                    cx: [279, 279, 279, 330, 390, 390],
                    cy: [128, 128, 128, 128, targetY, targetY],
                    r: [0, 0, 4.5, 4.5, 4.5, 0],
                  }}
                  transition={{ duration: 1.5, times: [0, 0.41, 0.42, 0.62, 0.93, 1], ease: 'linear' }}
                  fill="currentColor"
                  className="text-ok"
                />
              ) : (
                <motion.circle
                  key={`err-${pkt.id}`}
                  initial={{ cx: 279, cy: 128, r: 0 }}
                  animate={{
                    cx: [279, 279, 279, 175, 166],
                    cy: [128, 128, 128, 128, 128],
                    r: [0, 0, 4.5, 4.5, 0],
                  }}
                  transition={{ duration: 1.6, times: [0, 0.41, 0.42, 0.92, 1], ease: 'linear' }}
                  fill="currentColor"
                  className="text-danger"
                />
              );
              // One keyed fragment per packet. A bare array would be keyed by its index,
              // so dropping the oldest packet would remount and restart every animation.
              return (
                <Fragment key={pkt.id}>
                  {request}
                  {outcome}
                </Fragment>
              );
            })}
      </svg>

      <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
        <span>Illustrative animation. Denied requests never reach SRAM; the DMA gets an error response.</span>
        <span className="font-mono text-[10px]">
          {mode === 'stop' ? 'SHADOW=0' : 'SHADOW=1'}
        </span>
      </div>
    </div>
  );
}
