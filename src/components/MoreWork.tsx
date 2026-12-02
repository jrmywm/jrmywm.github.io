import { ArrowUpRight } from 'lucide-react';
import { MORE_WORK, type TrackFilter } from '../data/portfolio';
import { Card, Reveal } from './MotionPrimitives';
import { EvalForgeVisual } from './EvalForgeVisual';
import {
  NetProVisual,
  PipelineAuditVisual,
  SyringeVisionVisual,
  ThreatRegistryVisual,
} from './ProjectMicroVisuals';

interface MoreWorkProps {
  activeTrack: TrackFilter;
}

function renderProjectVisual(id: string) {
  switch (id) {
    case 'netpro':
      return <NetProVisual />;
    case 'pipeline-audit':
      return <PipelineAuditVisual />;
    case 'decentralized-ids':
      return <ThreatRegistryVisual />;
    case 'cgbio':
      return <SyringeVisionVisual />;
    default:
      return null;
  }
}

export function MoreWork({ activeTrack }: MoreWorkProps) {
  const visibleItems =
    activeTrack === 'All'
      ? MORE_WORK
      : MORE_WORK.filter((item) => item.tracks.includes(activeTrack));

  if (visibleItems.length === 0) {
    return null;
  }

  const evalforge = visibleItems.find((item) => item.id === 'evalforge');
  const gridItems = visibleItems.filter((item) => item.id !== 'evalforge');

  return (
    <section className="border-t border-line bg-surface-2/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight text-fg">
            Software, Systems &amp; Security Work
          </h2>
          <p className="mt-1 text-sm text-muted">
            Evaluation tooling, distributed systems, static analysis, and applied computer vision.
          </p>
        </Reveal>

        {/* Featured Software Card: EvalForge */}
        {evalforge && (
          <Reveal delay={0.05} className="mt-8">
            <Card className="p-6">
              <div
                id="project-evalforge"
                className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 flex flex-wrap gap-1.5">
                        {evalforge.tracks.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-line bg-bg px-2 py-0.5 text-[10.5px] font-medium text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-base font-semibold text-fg">{evalforge.title}</h3>
                    </div>
                    {evalforge.url && (
                      <a
                        href={evalforge.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${evalforge.title} on GitHub`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{evalforge.result}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {evalforge.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <EvalForgeVisual />
                </div>
              </div>
            </Card>
          </Reveal>
        )}

        {/* Visual Grid for Remaining Non-Hardware Projects */}
        {gridItems.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {gridItems.map((item, idx) => (
              <Reveal key={item.id} delay={0.06 + idx * 0.05}>
                <Card className="flex h-full flex-col overflow-hidden">
                  <div
                    id={`project-${item.id}`}
                    className="scroll-mt-24 border-b border-line bg-bg/60 p-3.5"
                  >
                    {renderProjectVisual(item.id)}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${item.title} on GitHub`}
                            className="text-muted transition-colors hover:text-accent"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{item.result}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
