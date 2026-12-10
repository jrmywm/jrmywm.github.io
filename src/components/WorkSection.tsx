import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  BB84,
  FLEXMAC,
  MORE_WORK,
  SOCSHIELD,
  type TrackFilter,
} from '../data/portfolio';
import { Card, Reveal } from './MotionPrimitives';
import { FlexMACChart } from './FlexMACChart';
import { FirewallFlow } from './FirewallFlow';
import { ProjectFigures } from './ProjectFigures';
import { BB84Lab } from './BB84Lab';

interface WorkSectionProps {
  activeTrack: TrackFilter;
  onTrackChange: (track: TrackFilter) => void;
}

const TRACKS: TrackFilter[] = ['All', 'Hardware', 'Systems & AI', 'Security'];

function getTrackCount(track: TrackFilter): number {
  const featured = [FLEXMAC, SOCSHIELD, BB84];
  if (track === 'All') return featured.length + MORE_WORK.length;
  return (
    featured.filter((p) => p.tracks.includes(track)).length +
    MORE_WORK.filter((p) => p.tracks.includes(track)).length
  );
}

export function WorkSection({ activeTrack, onTrackChange }: WorkSectionProps) {
  const showFlexmac = activeTrack === 'All' || FLEXMAC.tracks.includes(activeTrack);
  const showSocshield = activeTrack === 'All' || SOCSHIELD.tracks.includes(activeTrack);
  const showBb84 = activeTrack === 'All' || BB84.tracks.includes(activeTrack);

  const anyFlagshipVisible = showFlexmac || showSocshield || showBb84;

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Selected Work
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Interactive summaries of verified hardware, formal verification, and protocol projects.
          </p>
        </div>

        {/* Track Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering track"
          className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1 card-elevated"
        >
          {TRACKS.map((track) => {
            const active = activeTrack === track;
            return (
              <button
                key={track}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onTrackChange(track)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="trackFilterPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-line bg-surface-2 shadow-2xs"
                  />
                )}
                <span className="relative z-10">{track}</span>
                <span className="relative z-10 font-mono text-[10px] text-muted">
                  {getTrackCount(track)}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {anyFlagshipVisible && (
        <div className="mt-10 space-y-8">
          {/* 1. FlexMAC */}
          {showFlexmac && (
            <Reveal>
              <Card className="p-6 sm:p-7">
                <div id="project-flexmac" className="scroll-mt-24 grid items-start gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-accent">{FLEXMAC.index}</span>
                      {FLEXMAC.tracks.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-bg px-2 py-0.5 text-[10.5px] font-medium text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-fg">
                      {FLEXMAC.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-fg">
                      {FLEXMAC.result}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{FLEXMAC.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {FLEXMAC.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                      <a
                        href={FLEXMAC.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={FLEXMAC.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-fg"
                      >
                        <span>Report (PDF)</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <FlexMACChart />
                  </div>
                </div>
                <ProjectFigures figures={FLEXMAC.figures} />
              </Card>
            </Reveal>
          )}

          {/* 2. SoCShield */}
          {showSocshield && (
            <Reveal>
              <Card className="p-6 sm:p-7">
                <div id="project-socshield" className="scroll-mt-24 grid items-start gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-accent">{SOCSHIELD.index}</span>
                      {SOCSHIELD.tracks.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-bg px-2 py-0.5 text-[10.5px] font-medium text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-fg">
                      {SOCSHIELD.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-fg">
                      {SOCSHIELD.result}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{SOCSHIELD.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {SOCSHIELD.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                      <a
                        href={SOCSHIELD.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={SOCSHIELD.resultsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted hover:text-fg"
                      >
                        <span>Results</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <FirewallFlow />
                  </div>
                </div>
                <ProjectFigures figures={SOCSHIELD.figures} />
              </Card>
            </Reveal>
          )}

          {/* 3. BB84 Interactive Lab */}
          {showBb84 && (
            <Reveal>
              <Card className="p-6 sm:p-7">
                <div id="lab" className="scroll-mt-24 grid items-start gap-8 lg:grid-cols-12">
                  <div id="project-bb84" className="scroll-mt-24 lg:col-span-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] text-accent">{BB84.index}</span>
                      {BB84.tracks.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-bg px-2 py-0.5 text-[10.5px] font-medium text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-fg">
                      {BB84.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-fg">
                      {BB84.result}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{BB84.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {BB84.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                      <a
                        href={BB84.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <BB84Lab />
                  </div>
                </div>
              </Card>
            </Reveal>
          )}
        </div>
      )}
    </section>
  );
}
