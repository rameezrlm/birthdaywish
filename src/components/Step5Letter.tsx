import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, MailOpen } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '../utils/journeyLogic';

interface Step5LetterProps {
  onOpenSeal?: () => void;
  onNext: () => void;
}

export function Step5Letter({ onOpenSeal, onNext }: Step5LetterProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpenSeal?.();
  };

  return (
    <section
      aria-labelledby="step5-heading"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-4 py-10 sm:px-6"
    >
      <div className="mb-8 text-center">
        <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
          A Heartfelt Letter
        </p>
        <h2
          id="step5-heading"
          className="font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-5xl"
        >
          {isOpen ? 'Written Just For You' : 'You Have One Unread Letter'}
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="sealed-envelope"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, y: -16 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#19141C] via-[#120F16] to-[#0B090E] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-10">
              {/* Envelope flap geometric hairline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 180"
                className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-40"
              >
                <path
                  d="M0 0 L200 135 L400 0"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 180 L150 98 M400 180 L250 98"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center py-6 text-center">
                <p className="mb-2 text-xs tracking-[0.18em] text-[#D4AF37]/85 uppercase">
                  Private &amp; Personal
                </p>
                <p className="mb-8 font-serif text-2xl italic text-[#F7F1E5] sm:text-3xl">
                  To My Dear Brother
                </p>

                {/* Glowing wax seal button */}
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Break wax seal and open heartfelt letter"
                  className="group relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F3D578]/65 bg-gradient-to-br from-[#B91C45] via-[#9F1239] to-[#6B0A25] text-[#F7F1E5] shadow-[0_0_32px_rgba(225,29,72,0.55)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D578]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full border border-[#D4AF37]/35 animate-pulse-soft"
                  />
                  <div className="flex flex-col items-center">
                    <Heart className="h-7 w-7 fill-[#F3D578] text-[#F3D578] transition-transform group-hover:scale-110" aria-hidden="true" />
                    <span className="mt-1 text-[10px] font-semibold tracking-widest text-[#F7F1E5] uppercase">
                      Open
                    </span>
                  </div>
                </button>

                <p className="mt-7 flex items-center gap-2 text-xs text-[#F7F1E5]/70">
                  <MailOpen className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Click the glowing wax seal to open</span>
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl"
          >
            <article className="relative rounded-2xl border border-[#D4AF37]/50 bg-[#F7F1E5] p-6 text-[#1E1614] shadow-[0_25px_70px_rgba(0,0,0,0.65)] sm:p-10">
              {/* Subtle inner parchment frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/35"
              />

              <div className="relative z-10 space-y-5 font-serif text-lg leading-relaxed sm:text-xl sm:leading-[1.75]">
                {LETTER_PARAGRAPHS.map((paragraph, idx) => {
                  const isGreeting = idx === 0;
                  const isClosing = idx === LETTER_PARAGRAPHS.length - 1;
                  return (
                    <motion.p
                      key={paragraph}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.12 * idx }}
                      className={
                        isGreeting
                          ? 'text-2xl font-semibold text-[#7F1D1D] sm:text-3xl'
                          : isClosing
                          ? 'pt-2 text-xl font-semibold text-[#9F1239] sm:text-2xl'
                          : 'text-[#241B18]'
                      }
                    >
                      {paragraph}
                    </motion.p>
                  );
                })}
              </div>
            </article>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-8 flex justify-center"
            >
              <button
                type="button"
                onClick={onNext}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#F3D578]/70 bg-gradient-to-r from-[#D4AF37] to-[#F3D578] px-8 py-3.5 text-sm font-semibold text-[#07070B] shadow-[0_14px_34px_rgba(212,175,55,0.3)] transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] sm:text-base whitespace-nowrap"
              >
                <span>Reveal The Big Surprise ❤️</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
