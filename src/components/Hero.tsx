import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolio';
import { EASE_OUT_EXPO, Magnetic } from './MotionPrimitives';
import { WaveformVisual } from './WaveformVisual';

export function Hero() {
  const words = PROFILE.name.split(' ');

  return (
    <section id="top" className="relative border-b border-line bg-hero-glow">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-4"
            >
              <img
                src={PROFILE.photoUrl}
                alt={`Photo of ${PROFILE.name}`}
                width={88}
                height={88}
                className="h-20 w-20 shrink-0 rounded-full object-cover ring-1 ring-line sm:h-[88px] sm:w-[88px]"
              />
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
                {PROFILE.label}
              </p>
            </motion.div>

            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-fg sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
              {words.map((word, index) => (
                <span key={word} className="mr-[0.26em] inline-block overflow-hidden align-bottom">
                  <motion.span
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.06 + index * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-xl text-base font-medium leading-relaxed text-fg/90 sm:text-lg"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-muted"
            >
              {PROFILE.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-medium text-white shadow-sm transition-opacity hover:opacity-90"
                >
                  <span>See the work</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs font-medium text-fg transition-colors hover:border-accent/45"
                >
                  <span>Résumé</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              </Magnetic>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-2 text-xs font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg"
              >
                GitHub (@{PROFILE.handle})
              </a>
            </motion.div>
          </div>

          {/* Right Column: Live Timing Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="card-elevated rounded-xl">
              <WaveformVisual />
            </div>
          </motion.div>
        </div>

        {/* Verified Highlights Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48, ease: EASE_OUT_EXPO }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="card-elevated rounded-xl border border-line bg-surface px-4 py-3.5"
            >
              <div className="font-mono text-sm font-semibold text-fg sm:text-base">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-muted">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
