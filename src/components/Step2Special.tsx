import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface Step2SpecialProps {
  onNext: () => void;
}

export function Step2Special({ onNext }: Step2SpecialProps) {
  return (
    <section
      aria-labelledby="step2-heading"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-5 py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(159,18,57,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-3xl rounded-2xl border border-[#D4AF37]/25 bg-[#0E0E15]/85 p-7 shadow-2xl backdrop-blur-sm sm:p-12"
      >
        <div className="mb-6 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
          <span className="h-px w-8 bg-[#D4AF37]/50" aria-hidden="true" />
          <span>How Special Are You?</span>
          <span className="h-px w-8 bg-[#D4AF37]/50" aria-hidden="true" />
        </div>

        <h2 id="step2-heading" className="sr-only">
          How Special Are You?
        </h2>

        <blockquote className="text-center font-serif text-2xl font-normal italic leading-[1.45] text-[#F7F1E5] sm:text-4xl sm:leading-[1.4]">
          &ldquo;Some people come into our lives and make everything better. And some are blessed with
          a brother who becomes a friend, a supporter, a partner in crime and a lifelong
          blessing.&rdquo;
        </blockquote>

        <div className="mx-auto my-8 h-px w-28 bg-gradient-to-r from-transparent via-[#9F1239]/80 to-transparent" />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={onNext}
            className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#D4AF37]/55 bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#07070B] shadow-[0_10px_28px_rgba(212,175,55,0.22)] transition-all duration-200 hover:bg-[#F3D578] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] sm:text-base whitespace-nowrap"
          >
            <span>Continue, Brother 🥹</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </motion.article>
    </section>
  );
}
