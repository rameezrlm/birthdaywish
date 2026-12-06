import { motion } from 'motion/react';
import { ArrowRight, Heart } from 'lucide-react';

interface Step1WelcomeProps {
  onNext: () => void;
}

export function Step1Welcome({ onNext }: Step1WelcomeProps) {
  return (
    <section
      aria-labelledby="step1-heading"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-5 py-12 text-center"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,18,57,0.18)_0%,rgba(212,175,55,0.08)_45%,transparent_72%)] blur-2xl sm:h-[480px] sm:w-[480px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <p className="mb-6 text-xs font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
          A Private Journey Awaits
        </p>

        <h1
          id="step1-heading"
          className="gold-shimmer-text font-serif text-4xl font-semibold tracking-tight leading-[1.12] sm:text-6xl md:text-7xl"
        >
          Hey, Someone Very Special...
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mx-auto my-7 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto max-w-lg text-base leading-relaxed text-[#F7F1E5]/85 sm:text-lg"
        >
          Today isn&apos;t just another ordinary day. There&apos;s something special waiting for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={onNext}
            className="group inline-flex min-h-[48px] items-center gap-3 rounded-xl border border-[#D4AF37]/50 bg-gradient-to-r from-[#9F1239] via-[#B91C45] to-[#9F1239] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F7F1E5] shadow-[0_12px_32px_rgba(159,18,57,0.35)] transition-all duration-200 hover:scale-[1.02] hover:border-[#F3D578] hover:shadow-[0_14px_38px_rgba(212,175,55,0.28)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] sm:text-base whitespace-nowrap"
          >
            <Heart className="h-4 w-4 fill-[#F3D578] text-[#F3D578] transition-transform group-hover:scale-110" aria-hidden="true" />
            <span>Start Your Surprise ❤️</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>

          <p className="text-xs text-[#F7F1E5]/50">
            Tip: Turn on Music in the top corner for the full atmosphere
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
