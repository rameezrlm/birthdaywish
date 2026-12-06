import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EMOTIONAL_LINES } from '../utils/journeyLogic';

interface Step3EmotionalProps {
  onNext: () => void;
}

export function Step3Emotional({ onNext }: Step3EmotionalProps) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setLineIndex(EMOTIONAL_LINES.length);
      setCompleted(true);
      return;
    }

    if (completed) return;

    if (lineIndex >= EMOTIONAL_LINES.length) {
      setCompleted(true);
      return;
    }

    const activeLine = EMOTIONAL_LINES[lineIndex];
    if (charCount < activeLine.length) {
      const timer = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 24);
      return () => window.clearTimeout(timer);
    }

    const pauseTimer = window.setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharCount(0);
    }, 420);

    return () => window.clearTimeout(pauseTimer);
  }, [lineIndex, charCount, completed]);

  const handleRevealAll = () => {
    setLineIndex(EMOTIONAL_LINES.length);
    setCompleted(true);
  };

  return (
    <section
      aria-labelledby="step3-heading"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-5 py-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center"
        >
          <p className="mb-3 text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
            From The Heart
          </p>
          <h2
            id="step3-heading"
            className="font-serif text-2xl font-medium leading-snug text-[#F7F1E5] sm:text-4xl"
          >
            Before I wish you anything, I just want you to know something...
          </h2>
        </motion.div>

        <div className="space-y-4 rounded-2xl border border-[#F7F1E5]/12 bg-[#0E0E15]/85 p-6 sm:p-10">
          {EMOTIONAL_LINES.map((line, idx) => {
            const isPast = idx < lineIndex || completed;
            const isCurrent = !completed && idx === lineIndex;
            const visibleText = isPast
              ? line
              : isCurrent
              ? line.slice(0, charCount)
              : '';

            return (
              <div
                key={line}
                className={`min-h-[1.75rem] border-b border-[#F7F1E5]/8 pb-3 last:border-b-0 last:pb-0 transition-opacity duration-300 ${
                  visibleText ? 'opacity-100' : 'opacity-20'
                }`}
              >
                <p className="font-serif text-xl leading-relaxed text-[#F7F1E5]/95 sm:text-2xl">
                  <span className="mr-3 font-sans text-xs font-medium text-[#D4AF37]/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{visibleText || '\u00A0'}</span>
                  {isCurrent ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-[#F3D578] animate-pulse"
                    />
                  ) : null}
                </p>
              </div>
            );
          })}
        </div>

        <motion.div
          initial={false}
          animate={{ opacity: completed ? 1 : 0, y: completed ? 0 : 10 }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="mb-6 font-serif text-2xl italic text-[#F3D578] sm:text-3xl">
            Life would never be the same without you.
          </p>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          {!completed ? (
            <button
              type="button"
              onClick={handleRevealAll}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#F7F1E5]/20 bg-transparent px-5 py-2.5 text-sm font-medium text-[#F7F1E5]/80 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7F1E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              Reveal All Lines
            </button>
          ) : null}

          <button
            type="button"
            onClick={onNext}
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#9F1239] to-[#B91C45] px-7 py-3.5 text-sm font-semibold text-[#F7F1E5] shadow-[0_10px_28px_rgba(159,18,57,0.3)] transition-all duration-200 hover:border-[#F3D578] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] sm:text-base whitespace-nowrap"
          >
            <span>There&apos;s More ❤️</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
