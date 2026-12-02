import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

type EvalStageId = 'baseline' | 'candidate' | 'fixed';

interface StageMeta {
  id: EvalStageId;
  label: string;
  casesText: string;
  secondaryLabel: string;
  secondaryValue: string;
  verdict: string;
  tone: 'neutral' | 'danger' | 'ok';
}

const STAGES: StageMeta[] = [
  {
    id: 'baseline',
    label: 'Baseline',
    casesText: '14 / 20 passed',
    secondaryLabel: 'Field accuracy',
    secondaryValue: '90.0%',
    verdict: 'Baseline',
    tone: 'neutral',
  },
  {
    id: 'candidate',
    label: 'Candidate',
    casesText: '18 / 20 passed',
    secondaryLabel: 'Field accuracy',
    secondaryValue: '96.7%',
    verdict: 'BLOCKED: 2 regressions',
    tone: 'danger',
  },
  {
    id: 'fixed',
    label: 'Fixed',
    casesText: '20 / 20 passed',
    secondaryLabel: 'Gate status',
    secondaryValue: 'all checks pass',
    verdict: 'PASSED',
    tone: 'ok',
  },
];

const BASELINE_FAILS = new Set([1, 5, 8, 13, 16, 18]);
const CANDIDATE_REGRESSIONS = new Set([3, 11]);

export function EvalForgeVisual() {
  const [stageId, setStageId] = useState<EvalStageId>('candidate');
  const prefersReducedMotion = useReducedMotion();

  const stage = STAGES.find((s) => s.id === stageId) ?? STAGES[1];

  const getCellState = (idx: number): 'pass' | 'baseline_fail' | 'regression' => {
    if (stageId === 'baseline') {
      return BASELINE_FAILS.has(idx) ? 'baseline_fail' : 'pass';
    }
    if (stageId === 'candidate') {
      return CANDIDATE_REGRESSIONS.has(idx) ? 'regression' : 'pass';
    }
    return 'pass';
  };

  const verdictBadgeClass =
    stage.tone === 'danger'
      ? 'border-danger/35 bg-danger/10 text-danger'
      : stage.tone === 'ok'
        ? 'border-ok/35 bg-ok/10 text-ok'
        : 'border-line bg-bg text-muted';

  return (
    <div className="rounded-xl border border-line bg-bg/50 p-4">
      {/* Header & Stage Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
        <div>
          <div className="text-xs font-medium text-fg">20-Case Release Gate</div>
          <div className="text-[11px] text-muted">
            Click stages to compare aggregate gain vs regressions
          </div>
        </div>

        <div
          role="tablist"
          aria-label="EvalForge comparison stage"
          className="inline-flex rounded-lg border border-line bg-surface p-0.5"
        >
          {STAGES.map((item) => {
            const active = item.id === stageId;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setStageId(item.id)}
                className={`relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="evalforgeStagePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md border border-line bg-bg shadow-2xs"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metrics & Verdict Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="text-[11px] text-muted">Dataset cases</div>
            <div className="mt-0.5 font-mono text-sm font-medium text-fg">{stage.casesText}</div>
          </div>
          <div>
            <div className="text-[11px] text-muted">{stage.secondaryLabel}</div>
            <div
              className={`mt-0.5 font-mono text-sm font-medium ${
                stage.tone === 'danger' ? 'text-accent' : 'text-fg'
              }`}
            >
              {stage.secondaryValue}
            </div>
          </div>
        </div>

        <span
          className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${verdictBadgeClass}`}
        >
          {stage.verdict}
        </span>
      </div>

      {/* 20-Case Grid (2 rows x 10 cols) */}
      <div className="mt-4 grid grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }).map((_, idx) => {
          const state = getCellState(idx);
          const isRegression = state === 'regression';
          const isBaselineFail = state === 'baseline_fail';

          return (
            <motion.div
              key={idx}
              initial={false}
              animate={
                isRegression && !prefersReducedMotion
                  ? {
                      scale: [1, 1.06, 1],
                      opacity: 1,
                    }
                  : { scale: 1, opacity: 1 }
              }
              transition={
                isRegression && !prefersReducedMotion
                  ? {
                      scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                    }
                  : { duration: prefersReducedMotion ? 0 : 0.28, ease: EASE_OUT_EXPO }
              }
              title={`Case #${idx + 1}: ${
                isRegression
                  ? 'New critical regression (passed in baseline)'
                  : isBaselineFail
                    ? 'Failed in baseline'
                    : 'Passed'
              }`}
              className={`flex h-7 items-center justify-center rounded border font-mono text-[10px] transition-colors duration-300 ${
                isRegression
                  ? 'border-danger bg-danger/20 font-semibold text-danger'
                  : isBaselineFail
                    ? 'border-line bg-muted/25 text-muted'
                    : 'border-ok/30 bg-ok/15 text-ok'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </motion.div>
          );
        })}
      </div>

      {/* Legend & Caption */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[11px] text-muted">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-ok/60" /> passed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-muted/40" /> baseline fail
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-[2px] bg-danger" /> new regression
          </span>
        </div>

        <span>6 immutable replay artifacts · deterministic offline gate</span>
      </div>
    </div>
  );
}
