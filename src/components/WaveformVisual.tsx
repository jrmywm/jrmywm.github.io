import { type MouseEvent, useCallback, useMemo, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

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

const CYCLE_W = 48;
const CYCLES = 10;
const PATTERN_W = CYCLE_W * CYCLES;
const LABEL_W = 92;
const VIEW_W = 460;
const VIEW_H = 228;

export function WaveformVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const hoveringRef = useRef(false);

  const probeXRaw = useMotionValue(LABEL_W + 120);
  const probeX = useSpring(probeXRaw, { stiffness: 450, damping: 38 });
  const scrollOffset = useMotionValue(0);
  const negScrollX = useTransform(scrollOffset, (v) => -v);

  const [probed, setProbed] = useState<{ cycle: number; clk: 0 | 1 }>({ cycle: 0, clk: 1 });
  const probedRef = useRef(probed);

  const { laneA, laneB, accVals, validBits } = useMemo(() => {
    const rng = mulberry32(202604);
    const a: string[] = [];
    const b: string[] = [];
    const acc: string[] = [];
    const v: boolean[] = [];

    let runningAcc = 0x01a4;
    for (let i = 0; i < CYCLES; i++) {
      const isValid = i !== 4 && i !== 9;
      v.push(isValid);
      if (isValid) {
        const va = Math.floor(rng() * 220) + 16;
        const vb = Math.floor(rng() * 220) + 16;
        a.push(`0x${va.toString(16).toUpperCase().padStart(2, '0')}`);
        b.push(`0x${vb.toString(16).toUpperCase().padStart(2, '0')}`);
        runningAcc = (runningAcc + ((va * vb) & 0xffff)) >>> 0;
      } else {
        a.push('0x00');
        b.push('0x00');
      }
      acc.push(`0x${runningAcc.toString(16).toUpperCase().padStart(8, '0')}`);
    }
    return { laneA: a, laneB: b, accVals: acc, validBits: v };
  }, []);

  const syncProbedSample = useCallback((cursorX: number, offset: number) => {
    const rel = cursorX - LABEL_W + offset;
    const patternPos = ((rel % PATTERN_W) + PATTERN_W) % PATTERN_W;
    const cycle = Math.floor(patternPos / CYCLE_W) % CYCLES;
    const clk: 0 | 1 = patternPos % CYCLE_W < CYCLE_W / 2 ? 1 : 0;

    if (probedRef.current.cycle !== cycle || probedRef.current.clk !== clk) {
      const next = { cycle, clk };
      probedRef.current = next;
      setProbed(next);
    }
  }, []);

  useAnimationFrame((_, delta) => {
    if (!prefersReducedMotion) {
      const nextOffset = (scrollOffset.get() + (delta * PATTERN_W) / 14000) % PATTERN_W;
      scrollOffset.set(nextOffset);
    }
    if (hoveringRef.current) {
      syncProbedSample(probeXRaw.get(), scrollOffset.get());
    }
  });

  const handleMouseEnter = () => {
    hoveringRef.current = true;
    setHovering(true);
    syncProbedSample(probeXRaw.get(), scrollOffset.get());
  };

  const handleMouseLeave = () => {
    hoveringRef.current = false;
    setHovering(false);
  };

  const handleMouseMove = (event: MouseEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = ((event.clientX - rect.left) / rect.width) * VIEW_W;
    const clamped = Math.max(LABEL_W + 4, Math.min(VIEW_W - 4, relX));
    probeXRaw.set(clamped);
    syncProbedSample(clamped, scrollOffset.get());
  };

  const renderBusRow = (
    values: string[],
    yTop: number,
    rowH: number,
    strokeClass: string,
    textClass: string,
  ) => {
    const yMid = yTop + rowH / 2;
    const yBot = yTop + rowH;
    const xSlope = 5;

    return values.map((val, i) => {
      const x0 = i * CYCLE_W;
      const x1 = x0 + CYCLE_W;
      const d = `M ${x0} ${yMid} L ${x0 + xSlope} ${yTop} L ${x1 - xSlope} ${yTop} L ${x1} ${yMid} L ${x1 - xSlope} ${yBot} L ${x0 + xSlope} ${yBot} Z`;
      return (
        <g key={`${yTop}-${i}`}>
          <path d={d} fill="none" stroke="currentColor" strokeWidth="1.2" className={strokeClass} />
          <text
            x={x0 + CYCLE_W / 2}
            y={yMid + 3}
            textAnchor="middle"
            className={`font-mono text-[7.5px] ${textClass}`}
            fill="currentColor"
          >
            {val}
          </text>
        </g>
      );
    });
  };

  const renderDigitalRow = (bits: boolean[], yTop: number, rowH: number, strokeClass: string) => {
    const yBot = yTop + rowH;
    let d = '';
    bits.forEach((bit, i) => {
      const x0 = i * CYCLE_W;
      const x1 = x0 + CYCLE_W;
      const y = bit ? yTop : yBot;
      if (i === 0) {
        d += `M ${x0} ${y} L ${x1} ${y}`;
      } else {
        const prevY = bits[i - 1] ? yTop : yBot;
        if (prevY !== y) {
          d += ` L ${x0} ${y}`;
        }
        d += ` L ${x1} ${y}`;
      }
    });
    return <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" className={strokeClass} />;
  };

  const renderClockPath = (yTop: number, rowH: number) => {
    const yBot = yTop + rowH;
    const half = CYCLE_W / 2;
    let d = `M 0 ${yBot}`;
    for (let i = 0; i < CYCLES; i++) {
      const x0 = i * CYCLE_W;
      d += ` L ${x0} ${yTop} L ${x0 + half} ${yTop} L ${x0 + half} ${yBot} L ${x0 + CYCLE_W} ${yBot}`;
    }
    return <path d={d} fill="none" stroke="currentColor" strokeWidth="1.2" className="text-muted/70" />;
  };

  const signalRows = [
    { name: 'clk', y: 24, midY: 33 },
    { name: 'valid', y: 62, midY: 71 },
    { name: 'lane_a[7:0]', y: 100, midY: 110 },
    { name: 'lane_b[7:0]', y: 138, midY: 148 },
    { name: 'acc[31:0]', y: 176, midY: 186 },
  ];

  const renderCycleBlock = (offsetX: number) => (
    <g transform={`translate(${offsetX}, 0)`}>
      {Array.from({ length: CYCLES }).map((_, i) => (
        <line
          key={`grid-${i}`}
          x1={i * CYCLE_W}
          y1={14}
          x2={i * CYCLE_W}
          y2={208}
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="2 4"
          className="text-line"
        />
      ))}
      {renderClockPath(24, 18)}
      {renderDigitalRow(validBits, 62, 18, 'text-ok')}
      {renderBusRow(laneA, 100, 20, 'text-accent/70', 'fill-fg')}
      {renderBusRow(laneB, 138, 20, 'text-accent/70', 'fill-fg')}
      {renderBusRow(accVals, 176, 20, 'text-muted/70', 'fill-muted')}
    </g>
  );

  const isProbedValid = validBits[probed.cycle];

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="w-full cursor-crosshair select-none overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        role="img"
        aria-label="Stylised digital timing diagram for the FlexMAC two-lane INT8 datapath"
      >
        <defs>
          <clipPath id="wave-clip">
            <rect x={LABEL_W} y={10} width={VIEW_W - LABEL_W} height={VIEW_H - 18} />
          </clipPath>
        </defs>

        {signalRows.map((row) => (
          <line
            key={`h-${row.name}`}
            x1={0}
            y1={row.y + 28}
            x2={VIEW_W}
            y2={row.y + 28}
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-line"
          />
        ))}

        <g clipPath="url(#wave-clip)">
          <motion.g style={{ x: negScrollX }}>
            {renderCycleBlock(LABEL_W)}
            {renderCycleBlock(LABEL_W + PATTERN_W)}
          </motion.g>

          {hovering && (
            <g>
              <motion.line
                x1={probeX}
                x2={probeX}
                y1={12}
                y2={212}
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="3 3"
                className="text-accent"
              />
              {signalRows.map((row) => (
                <motion.circle
                  key={`dot-${row.name}`}
                  cx={probeX}
                  cy={row.midY}
                  r="2.6"
                  fill="currentColor"
                  className={
                    row.name === 'valid'
                      ? isProbedValid
                        ? 'text-ok'
                        : 'text-muted'
                      : 'text-accent'
                  }
                />
              ))}
            </g>
          )}
        </g>

        <rect x={0} y={0} width={LABEL_W} height={VIEW_H} className="fill-surface" />
        <line
          x1={LABEL_W}
          y1={10}
          x2={LABEL_W}
          y2={212}
          stroke="currentColor"
          strokeWidth="1"
          className="text-line"
        />

        {signalRows.map((row) => (
          <text
            key={row.name}
            x={8}
            y={row.y + 13}
            fill="currentColor"
            className="font-mono text-[10px] text-muted"
          >
            {row.name}
          </text>
        ))}
      </svg>

      {/* Fixed-height footer to avoid layout shift between idle and probe readout */}
      <div className="mt-2.5 flex min-h-[20px] flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
        {hovering ? (
          <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[10.5px]">
            <span>
              clk=<span className="text-fg">{probed.clk}</span>
            </span>
            <span>
              valid=
              <span className={isProbedValid ? 'text-ok' : 'text-muted'}>
                {isProbedValid ? '1' : '0'}
              </span>
            </span>
            <span>
              a=<span className="text-fg">{laneA[probed.cycle]}</span>
            </span>
            <span>
              b=<span className="text-fg">{laneB[probed.cycle]}</span>
            </span>
            <span>
              acc=<span className="text-accent">{accVals[probed.cycle]}</span>
            </span>
          </div>
        ) : (
          <>
            <span>FlexMAC two-lane INT8 datapath (stylised)</span>
            <span className="font-mono">Hover to probe</span>
          </>
        )}
      </div>
    </div>
  );
}
