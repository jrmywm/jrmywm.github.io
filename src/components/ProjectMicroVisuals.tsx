import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/* -------------------------------------------------------------------------- */
/* 1. NetPro: Client <-> Bridge/TAP <-> Server + Passive Kafka/Monitor Branch */
/* -------------------------------------------------------------------------- */

export function NetProVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const active = inView && !prefersReducedMotion;

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox="0 0 360 155"
        className="w-full select-none"
        role="img"
        aria-label="NetPro passive network bridge copying traffic to Kafka and monitor"
      >
        {/* Top Forwarding Path: Client <-> Bridge/TAP <-> Server */}
        <line
          x1="88"
          y1="34"
          x2="136"
          y2="34"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-muted/50"
        />
        <line
          x1="224"
          y1="34"
          x2="272"
          y2="34"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-muted/50"
        />

        {/* Passive Copy Branch: Bridge -> Kafka -> Monitor */}
        <path
          d="M 180 50 L 180 96 L 210 96"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          className="text-accent/60"
        />
        <line
          x1="274"
          y1="96"
          x2="294"
          y2="96"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-accent/60"
        />

        {/* Nodes */}
        <rect
          x="14"
          y="18"
          width="74"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-line"
        />
        <text x="51" y="37.5" textAnchor="middle" fill="currentColor" className="font-mono text-[10px] text-fg">
          Client
        </text>

        <rect
          x="136"
          y="18"
          width="88"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-accent/55"
        />
        <text x="180" y="37.5" textAnchor="middle" fill="currentColor" className="font-mono text-[10px] text-fg">
          Bridge / TAP
        </text>

        <rect
          x="272"
          y="18"
          width="74"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-line"
        />
        <text x="309" y="37.5" textAnchor="middle" fill="currentColor" className="font-mono text-[10px] text-fg">
          Server
        </text>

        {/* Kafka + Monitor */}
        <rect
          x="210"
          y="80"
          width="64"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-line"
        />
        <text x="242" y="99.5" textAnchor="middle" fill="currentColor" className="font-mono text-[10px] text-fg">
          Kafka
        </text>

        <rect
          x="294"
          y="80"
          width="58"
          height="32"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-ok/45"
        />
        <text x="323" y="99.5" textAnchor="middle" fill="currentColor" className="font-mono text-[9.5px] text-fg">
          Monitor
        </text>

        <text x="172" y="77" textAnchor="end" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          packet copy
        </text>

        {/* Traffic & Passive Copy Packets */}
        {active ? (
          <>
            <motion.circle
              r="3.2"
              fill="currentColor"
              className="text-fg/80"
              animate={{ cx: [88, 180, 272], cy: [34, 34, 34], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              r="3.2"
              fill="currentColor"
              className="text-muted/80"
              animate={{ cx: [272, 180, 88], cy: [34, 34, 34], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 1.1, ease: 'linear' }}
            />
            <motion.circle
              r="3.5"
              fill="currentColor"
              className="text-accent"
              animate={{
                cx: [180, 180, 242, 318],
                cy: [34, 96, 96, 96],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 2.2, repeat: Infinity, delay: 0.55, ease: 'easeOut' }}
            />
          </>
        ) : (
          <>
            <circle cx="112" cy="34" r="3" fill="currentColor" className="text-fg/80" />
            <circle cx="180" cy="76" r="3.2" fill="currentColor" className="text-accent" />
            <circle cx="284" cy="96" r="3.2" fill="currentColor" className="text-ok" />
          </>
        )}

        <text x="14" y="142" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          Out-of-band inspection topology
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. pipeline-audit: SAST Scan Sweep over Real Rules                         */
/* -------------------------------------------------------------------------- */

const AUDIT_RULES = [
  { id: 'DOCKER-R001', sev: 'High', desc: 'Missing non-root USER', y: 18, danger: false },
  { id: 'DOCKER-R002', sev: 'Critical', desc: 'Hardcoded secret in ENV', y: 44, danger: true },
  { id: 'GHA-R001', sev: 'Medium', desc: 'Unpinned action ref', y: 70, danger: false },
  { id: 'GHA-R004', sev: 'High', desc: 'Untrusted event interpolation', y: 96, danger: false },
];

export function PipelineAuditVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [activeRow, setActiveRow] = useState(1);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % AUDIT_RULES.length);
    }, 1100);
    return () => window.clearInterval(timer);
  }, [inView, prefersReducedMotion]);

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox="0 0 360 155"
        className="w-full select-none"
        role="img"
        aria-label="pipeline-audit static analysis scan across Dockerfile and GitHub Actions rules"
      >
        {AUDIT_RULES.map((rule, idx) => {
          const isLit = idx === activeRow;
          return (
            <g key={rule.id}>
              <rect
                x="12"
                y={rule.y}
                width="336"
                height="21"
                rx="4"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="0.9"
                className={
                  isLit
                    ? 'fill-accent/8 text-accent/45'
                    : 'fill-transparent text-line'
                }
              />
              <text
                x="22"
                y={rule.y + 13.5}
                fill="currentColor"
                className="font-mono text-[9px] font-medium text-fg"
              >
                {rule.id}
              </text>
              <text
                x="104"
                y={rule.y + 13.5}
                fill="currentColor"
                className="text-[9.5px] text-muted"
              >
                {rule.desc}
              </text>
              <text
                x="338"
                y={rule.y + 13.5}
                textAnchor="end"
                fill="currentColor"
                className={`font-mono text-[8.5px] ${
                  rule.danger ? 'text-danger' : isLit ? 'text-accent' : 'text-muted'
                }`}
              >
                {rule.sev}
              </text>
            </g>
          );
        })}

        {/* Animated Scan Beam */}
        {inView && !prefersReducedMotion && (
          <motion.rect
            x="10"
            width="340"
            height="3"
            rx="1.5"
            fill="currentColor"
            className="text-accent/70"
            initial={{ y: 16, opacity: 0.7 }}
            animate={{ y: [16, 118], opacity: [0.2, 0.85, 0.2] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <text x="14" y="142" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          SARIF 2.1.0 · JSON · Markdown
        </text>
        <text x="346" y="142" textAnchor="end" fill="currentColor" className="font-mono text-[8.5px] text-danger">
          --fail-on High
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Decentralized IoT Threat Registry: 3-Reporter Consensus                 */
/* -------------------------------------------------------------------------- */

const REPORTERS = [
  { id: 'R1', y: 24, delay: 0 },
  { id: 'R2', y: 68, delay: 0.9 },
  { id: 'R3', y: 112, delay: 1.8 },
];

export function ThreatRegistryVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [consensusCount, setConsensusCount] = useState(3);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setConsensusCount(3);
      return;
    }

    let step = 0;
    setConsensusCount(1);
    const timer = window.setInterval(() => {
      step = (step + 1) % 4;
      setConsensusCount(step === 0 ? 1 : step);
    }, 900);
    return () => window.clearInterval(timer);
  }, [inView, prefersReducedMotion]);

  const active = inView && !prefersReducedMotion;
  const reached = consensusCount === 3;

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox="0 0 360 155"
        className="w-full select-none"
        role="img"
        aria-label="Three edge honeypot reporters signing EIP-712 reports into ThreatRegistry smart contract"
      >
        {/* Paths from reporters to contract */}
        {REPORTERS.map((rep) => (
          <g key={rep.id}>
            <path
              d={`M 74 ${rep.y} C 145 ${rep.y}, 160 68, 214 68`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-line"
            />
            <rect
              x="16"
              y={rep.y - 12}
              width="58"
              height="24"
              rx="5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              className="text-line"
            />
            <text
              x="45"
              y={rep.y + 3.5}
              textAnchor="middle"
              fill="currentColor"
              className="font-mono text-[9.5px] text-fg"
            >
              {rep.id} edge
            </text>

            {active ? (
              <motion.circle
                r="3.2"
                fill="currentColor"
                className="text-accent"
                animate={{
                  cx: [74, 145, 214],
                  cy: [rep.y, rep.y === 68 ? 68 : (rep.y + 68) / 2, 68],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.8,
                  delay: rep.delay,
                  repeat: Infinity,
                  repeatDelay: 1.8,
                  ease: 'easeOut',
                }}
              />
            ) : (
              <circle cx="148" cy={rep.y === 68 ? 68 : (rep.y + 68) / 2} r="3" fill="currentColor" className="text-accent" />
            )}
          </g>
        ))}

        <text x="142" y="21" textAnchor="middle" fill="currentColor" className="font-mono text-[8px] text-muted">
          EIP-712 signed
        </text>

        {/* Central ThreatRegistry Contract */}
        <rect
          x="214"
          y="34"
          width="130"
          height="68"
          rx="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          className={reached ? 'text-ok' : 'text-accent/65'}
        />
        <text x="279" y="58" textAnchor="middle" fill="currentColor" className="font-mono text-[10.5px] font-medium text-fg">
          ThreatRegistry
        </text>
        <text
          x="279"
          y="77"
          textAnchor="middle"
          fill="currentColor"
          className={`font-mono text-[10px] ${reached ? 'text-ok' : 'text-muted'}`}
        >
          {consensusCount}/3 consensus
        </text>
        <text x="279" y="92" textAnchor="middle" fill="currentColor" className="font-mono text-[8px] text-muted">
          stake-backed quorum
        </text>

        <text x="16" y="144" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          HTTP relay (gas payer only) → on-chain finality
        </text>
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CGBIO × UI: Syringe Particle Detection Reticle                          */
/* -------------------------------------------------------------------------- */

export function SyringeVisionVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const active = inView && !prefersReducedMotion;

  return (
    <div ref={ref} className="w-full">
      <svg
        viewBox="0 0 360 155"
        className="w-full select-none"
        role="img"
        aria-label="Stylised YOLO particle inspection over syringe barrel"
      >
        {/* Minimalist Syringe Outline */}
        {/* Plunger */}
        <line x1="28" y1="68" x2="72" y2="68" stroke="currentColor" strokeWidth="1.5" className="text-muted/60" />
        <line x1="28" y1="53" x2="28" y2="83" stroke="currentColor" strokeWidth="1.5" className="text-muted/60" />
        <rect x="72" y="50" width="8" height="36" rx="1.5" fill="currentColor" className="text-muted/35" />

        {/* Barrel */}
        <rect
          x="80"
          y="44"
          width="196"
          height="48"
          rx="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-line"
        />

        {/* Graduation ticks */}
        {[110, 140, 170, 200, 230].map((tx) => (
          <line
            key={tx}
            x1={tx}
            y1="44"
            x2={tx}
            y2="52"
            stroke="currentColor"
            strokeWidth="0.9"
            className="text-muted/45"
          />
        ))}

        {/* Nozzle & needle hub */}
        <rect
          x="276"
          y="59"
          width="18"
          height="18"
          rx="2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          className="text-line"
        />
        <line x1="294" y1="68" x2="332" y2="68" stroke="currentColor" strokeWidth="1" className="text-muted/50" />

        {/* Foreign Specks inside barrel */}
        <circle cx="152" cy="72" r="2.2" fill="currentColor" className="text-danger" />
        <circle cx="226" cy="61" r="2" fill="currentColor" className="text-danger" />

        {/* Bounding Box 1: particle */}
        <motion.g
          initial={{ opacity: active ? 0 : 1 }}
          animate={active ? { opacity: [0, 1, 1, 0.3] } : { opacity: 1 }}
          transition={active ? { duration: 4.2, times: [0, 0.3, 0.8, 1], repeat: Infinity } : undefined}
        >
          <rect
            x="141"
            y="61"
            width="22"
            height="22"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="4 2"
            className="text-danger"
          />
          <text x="152" y="106" textAnchor="middle" fill="currentColor" className="font-mono text-[8.5px] text-danger">
            particle
          </text>
        </motion.g>

        {/* Bounding Box 2: dust */}
        <motion.g
          initial={{ opacity: active ? 0 : 1 }}
          animate={active ? { opacity: [0, 0, 1, 0.3] } : { opacity: 1 }}
          transition={active ? { duration: 4.2, times: [0, 0.45, 0.72, 1], repeat: Infinity } : undefined}
        >
          <rect
            x="215"
            y="50"
            width="22"
            height="22"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="4 2"
            className="text-danger"
          />
          <text x="226" y="106" textAnchor="middle" fill="currentColor" className="font-mono text-[8.5px] text-danger">
            dust
          </text>
        </motion.g>

        {/* Sweeping Inspection Reticle */}
        {active && (
          <motion.g
            animate={{ x: [88, 152, 226, 260, 88] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <line
              x1="0"
              y1="38"
              x2="0"
              y2="98"
              stroke="currentColor"
              strokeWidth="1.1"
              className="text-accent"
            />
            <circle cx="0" cy="68" r="10" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent/70" />
          </motion.g>
        )}

        <text x="14" y="142" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          YOLO detection (stylised)
        </text>
        <text x="346" y="142" textAnchor="end" fill="currentColor" className="font-mono text-[8.5px] text-muted">
          100+ annotated images
        </text>
      </svg>
    </div>
  );
}
