import { motion } from 'motion/react';
import { Heart, RotateCcw } from 'lucide-react';
import { FINAL_BLESSINGS_PARAGRAPHS } from '../utils/journeyLogic';

interface Step7BlessingsProps {
  onReplay: () => void;
}

export function Step7Blessings({ onReplay }: Step7BlessingsProps) {
  return (
    <section
      aria-labelledby="step7-heading"
      className="relative z-20 flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-5 py-12 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF37]/35 bg-[#0E0E15]/95 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-12"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#9F1239]/25 text-[#F3D578]">
          <Heart className="h-6 w-6 fill-[#E11D48] text-[#E11D48]" aria-hidden="true" />
        </div>

        <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[#D4AF37] uppercase">
          Final Blessings &amp; Celebration
        </p>

        <h2
          id="step7-heading"
          className="font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-4xl"
        >
          Always In My Prayers
        </h2>

        <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

        <div className="space-y-5 font-serif text-xl leading-relaxed text-[#F7F1E5]/95 sm:text-2xl">
          {FINAL_BLESSINGS_PARAGRAPHS.map((paragraph, idx) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 * idx }}
              className={
                idx === FINAL_BLESSINGS_PARAGRAPHS.length - 1
                  ? 'pt-2 font-semibold text-[#F3D578]'
                  : ''
              }
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-8 font-serif text-lg italic text-[#F7F1E5]/75 sm:text-xl"
        >
          With lots of love, from your brother ❤️
        </motion.p>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#D4AF37]/55 bg-[#D4AF37]/15 px-7 py-3 text-sm font-semibold text-[#F3D578] transition-all duration-200 hover:bg-[#D4AF37] hover:text-[#07070B] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay Surprise</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
