import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Filter,
  Github,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE, type TrackFilter } from '../data/portfolio';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectTrack: (track: TrackFilter) => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigate' | 'Filter Track' | 'Actions';
  label: string;
  hint?: string;
  kind: 'navigate' | 'track' | 'theme' | 'copy-email' | 'resume' | 'github';
  target?: string;
  track?: TrackFilter;
}

const ITEMS: PaletteItem[] = [
  { id: 'nav-flexmac', group: 'Navigate', label: 'FlexMAC (SKY130 Chart)', hint: 'Hardware', kind: 'navigate', target: 'project-flexmac' },
  { id: 'nav-socshield', group: 'Navigate', label: 'SoCShield (DMA Firewall)', hint: 'Hardware', kind: 'navigate', target: 'project-socshield' },
  { id: 'nav-bb84', group: 'Navigate', label: 'BB84 QKD Simulator', hint: 'Security Lab', kind: 'navigate', target: 'project-bb84' },
  { id: 'nav-evalforge', group: 'Navigate', label: 'EvalForge (20-Case Gate)', hint: 'LLM QA', kind: 'navigate', target: 'project-evalforge' },
  { id: 'nav-netpro', group: 'Navigate', label: 'NetPro (Network Monitoring)', hint: 'Systems', kind: 'navigate', target: 'project-netpro' },
  { id: 'nav-audit', group: 'Navigate', label: 'pipeline-audit (SAST)', hint: 'Security', kind: 'navigate', target: 'project-pipeline-audit' },
  { id: 'nav-exp', group: 'Navigate', label: 'Experience & Education', hint: 'Section', kind: 'navigate', target: 'experience' },
  { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: 'Footer', kind: 'navigate', target: 'contact' },

  { id: 'track-all', group: 'Filter Track', label: 'Show All Projects', hint: '8 items', kind: 'track', track: 'All' },
  { id: 'track-hw', group: 'Filter Track', label: 'Filter: Hardware', hint: 'RTL & Formal', kind: 'track', track: 'Hardware' },
  { id: 'track-sys', group: 'Filter Track', label: 'Filter: Systems & AI', hint: 'ML, Kafka, CV', kind: 'track', track: 'Systems & AI' },
  { id: 'track-sec', group: 'Filter Track', label: 'Filter: Security', hint: 'SAST, QKD, IDS', kind: 'track', track: 'Security' },

  { id: 'act-theme', group: 'Actions', label: 'Toggle Light / Dark Theme', kind: 'theme' },
  { id: 'act-email', group: 'Actions', label: `Copy Email (${PROFILE.email})`, kind: 'copy-email' },
  { id: 'act-resume', group: 'Actions', label: 'Open Résumé PDF', kind: 'resume' },
  { id: 'act-github', group: 'Actions', label: 'Open GitHub (@jrmywm)', kind: 'github' },
];

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onSelectTrack,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    );
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [filtered.length]);

  const executeItem = async (item: PaletteItem) => {
    switch (item.kind) {
      case 'navigate': {
        if (item.target?.startsWith('project-')) {
          onSelectTrack('All');
        }
        onOpenChange(false);
        const targetId = item.target;
        if (targetId) {
          window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }
        break;
      }
      case 'track': {
        if (item.track) {
          onSelectTrack(item.track);
          onOpenChange(false);
          window.setTimeout(() => {
            document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 60);
        }
        break;
      }
      case 'theme': {
        onToggleTheme();
        onOpenChange(false);
        break;
      }
      case 'copy-email': {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            onOpenChange(false);
          }, 700);
        } catch {
          window.location.href = `mailto:${PROFILE.email}`;
          onOpenChange(false);
        }
        break;
      }
      case 'resume': {
        window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
        onOpenChange(false);
        break;
      }
      case 'github': {
        window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
        onOpenChange(false);
        break;
      }
    }
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) void executeItem(chosen);
    }
  };

  const renderIcon = (item: PaletteItem) => {
    if (item.kind === 'track') return <Filter className="h-3.5 w-3.5 text-muted" />;
    if (item.kind === 'theme') {
      return theme === 'dark' ? (
        <Sun className="h-3.5 w-3.5 text-muted" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-muted" />
      );
    }
    if (item.kind === 'copy-email') {
      return copiedEmail ? (
        <Check className="h-3.5 w-3.5 text-ok" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted" />
      );
    }
    if (item.kind === 'resume') return <FileText className="h-3.5 w-3.5 text-muted" />;
    if (item.kind === 'github') return <Github className="h-3.5 w-3.5 text-muted" />;
    return <ArrowRight className="h-3.5 w-3.5 text-muted" />;
  };

  const groups: Array<PaletteItem['group']> = ['Navigate', 'Filter Track', 'Actions'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-bg/75 px-4 pt-[14vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="card-elevated w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 text-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, filter track, or run action..."
                className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-8 text-center text-xs text-muted">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter((item) => item.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {groupName}
                      </div>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isSelected = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={() => void executeItem(item)}
                            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                              isSelected
                                ? 'bg-surface-2 text-fg'
                                : 'text-fg/85 hover:bg-surface-2/60'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              {renderIcon(item)}
                              <span className="font-medium">
                                {item.kind === 'copy-email' && copiedEmail
                                  ? 'Copied email to clipboard'
                                  : item.label}
                              </span>
                            </span>
                            {item.hint && (
                              <span className="font-mono text-[10px] text-muted">{item.hint}</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="flex items-center justify-between border-t border-line bg-bg/50 px-4 py-2 font-mono text-[10px] text-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>Ctrl K / ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
