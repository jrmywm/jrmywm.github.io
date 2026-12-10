import { ArrowUpRight } from 'lucide-react';

export interface ProjectFigure {
  src: string;
  title: string;
  caption: string;
}

/**
 * A row of figure thumbnails taken from a project's repository.
 * Each thumbnail opens the full-size figure in a new tab.
 */
export function ProjectFigures({ figures }: { figures: ProjectFigure[] }) {
  return (
    <div className="mt-7 border-t border-line pt-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
        Figures from the repository
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {figures.map((fig) => (
          <a
            key={fig.src}
            href={fig.src}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-lg border border-line bg-bg p-2 transition-colors hover:border-accent"
          >
            <div className="flex h-36 items-center justify-center overflow-hidden rounded-md bg-white">
              <img
                src={fig.src}
                alt={fig.title}
                loading="lazy"
                className="h-full w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-fg">{fig.title}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted group-hover:text-accent" />
            </div>
            <p className="mt-0.5 px-1 text-[11px] leading-snug text-muted">{fig.caption}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
