import { EDUCATION, EXPERIENCE, RESEARCH_INTERESTS, SKILLS, THESIS } from '../data/portfolio';
import { Card, Reveal } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">Experience</h2>
          <p className="mt-1 text-sm text-muted">
            Cybersecurity operations, O-RAN research, enterprise security engineering, and teaching.
          </p>
        </Reveal>

        <div className="mt-8 space-y-3.5">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <Card className="p-5">
                <div className="grid gap-3 sm:grid-cols-12 sm:items-start sm:gap-6">
                  <div className="sm:col-span-3">
                    <div className="font-mono text-xs font-medium text-accent">{item.period}</div>
                    {item.location && (
                      <div className="mt-0.5 text-[11px] text-muted">{item.location}</div>
                    )}
                  </div>

                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-fg">{item.role}</h3>
                      <span className="text-xs font-medium text-muted">{item.org}</span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-muted">{item.line}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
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
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* Education & Research interests */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <Card className="h-full p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Education &amp; Languages
              </div>
              <h3 className="mt-2 text-base font-semibold text-fg">{EDUCATION.institution}</h3>
              <div className="mt-0.5 text-xs font-medium text-muted">
                {EDUCATION.degree} · {EDUCATION.period}
              </div>
              <div className="mt-3 inline-flex rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs font-medium text-fg">
                GPA {EDUCATION.gpa}
              </div>

              <div className="mt-4 border-t border-line pt-3.5">
                <div className="text-[11px] font-medium text-fg">Relevant Coursework</div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {EDUCATION.coursework.join(' · ')}
                </p>
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-line pt-3.5">
                {EDUCATION.languages.map((lang) => (
                  <div key={lang.name} className="rounded-lg border border-line bg-bg px-2.5 py-2">
                    <div className="text-xs font-medium text-fg">{lang.name}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-accent">{lang.level}</div>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="h-full p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                Current Research
              </div>
              <div className="mt-3 rounded-lg border border-line bg-bg p-4">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  {THESIS.status} · {THESIS.org}
                </div>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-fg">{THESIS.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{THESIS.summary}</p>
              </div>
              <div className="mt-6 font-mono text-[11px] uppercase tracking-wider text-accent">
                Research Interests
              </div>
              <div className="mt-3 divide-y divide-line">
                {RESEARCH_INTERESTS.map((item) => (
                  <div key={item.topic} className="py-3 first:pt-0 last:pb-0">
                    <span className="text-xs font-semibold text-fg">{item.topic}</span>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Technical Stack Matrix */}
        <Reveal delay={0.12} className="mt-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((group) => (
              <Card key={group.domain} className="p-4">
                <div className="text-xs font-semibold text-fg">{group.domain}</div>
                <div className="mt-0.5 text-[11px] text-muted">{group.summary}</div>
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded bg-bg px-2 py-0.5 font-mono text-[10.5px] text-fg/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
