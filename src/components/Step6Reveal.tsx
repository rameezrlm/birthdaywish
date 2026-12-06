import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Flame, Sparkles, Wind } from 'lucide-react';
import { areAllCandlesBlown, createInitialCandles } from '../utils/journeyLogic';

interface Step6RevealProps {
  onCelebrationActive: (active: boolean) => void;
  onBlowCandlesAudio?: () => void;
  onNext: () => void;
}

export function Step6Reveal({
  onCelebrationActive,
  onBlowCandlesAudio,
  onNext,
}: Step6RevealProps) {
  const [countdown, setCountdown] = useState<number>(3);
  const [revealed, setRevealed] = useState(false);
  const [candles, setCandles] = useState<boolean[]>(() => createInitialCandles(5));
  const [justBlown, setJustBlown] = useState(false);

  useEffect(() => {
    if (revealed) return;

    if (countdown <= 0) {
      setRevealed(true);
      onCelebrationActive(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [countdown, revealed, onCelebrationActive]);

  const allBlown = areAllCandlesBlown(candles);

  const handleBlowAllCandles = () => {
    if (allBlown) return;
    setCandles((prev) => prev.map(() => false));
    setJustBlown(true);
    onBlowCandlesAudio?.();
  };

  const handleToggleSingleCandle = (idx: number) => {
    setCandles((prev) => {
      const next = prev.map((lit, i) => (i === idx ? false : lit));
      if (areAllCandlesBlown(next)) {
        setJustBlown(true);
        onBlowCandlesAudio?.();
      }
      return next;
    });
  };

  const handleRelight = () => {
    setCandles(createInitialCandles(5));
    setJustBlown(false);
  };

  return (
    <section
      aria-labelledby="step6-heading"
      data-state={revealed ? 'revealed' : 'countdown'}
      className="relative z-20 flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center px-4 py-10 text-center sm:px-6"
    >
      {/* Dramatic darkened stage backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 transition-colors duration-1000 ${
          revealed ? 'bg-[#040407]/55' : 'bg-[#030306]/90'
        }`}
      />

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="countdown-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.45 }}
            className="relative z-20 flex flex-col items-center justify-center"
          >
            <p className="mb-6 text-xs font-medium tracking-[0.26em] text-[#D4AF37] uppercase">
              Get Ready, Brother
            </p>

            <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#D4AF37]/30 animate-ping"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full border border-[#9F1239]/50"
              />
              <motion.span
                key={countdown}
                initial={{ scale: 0.65, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.35, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-8xl font-bold text-[#F3D578] tabular-nums sm:text-9xl"
              >
                {countdown > 0 ? countdown : '✨'}
              </motion.span>
            </div>

            <button
              type="button"
              onClick={() => {
                setCountdown(0);
                setRevealed(true);
                onCelebrationActive(true);
              }}
              className="mt-10 text-xs font-medium text-[#F7F1E5]/55 underline-offset-4 hover:text-[#F3D578] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              Reveal Now
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="birthday-reveal"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 mx-auto w-full max-w-3xl"
          >
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#F3D578] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Today Is All Yours</span>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </p>

            <h1
              id="step6-heading"
              className="font-serif text-4xl font-bold tracking-tight leading-[1.08] sm:text-6xl md:text-7xl"
            >
              <span className="gold-shimmer-text">HAPPY BIRTHDAY, BROTHER!</span>{' '}
              <span className="inline-block">🎂❤️</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F7F1E5]/90 sm:text-lg">
              To my forever friend, my biggest blessing and my partner in countless memories.
            </p>

            {/* Birthday Cake Stage */}
            <div className="mx-auto mt-8 flex max-w-md flex-col items-center rounded-2xl border border-[#D4AF37]/30 bg-[#0E0E15]/95 px-6 py-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="relative flex flex-col items-center">
                {/* Candles Row */}
                <div
                  className="relative z-10 -mb-2 flex items-end justify-center gap-5 sm:gap-7"
                  role="group"
                  aria-label="Birthday cake candles"
                >
                  {candles.map((isLit, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleToggleSingleCandle(idx)}
                      aria-label={
                        isLit
                          ? `Blow out candle ${idx + 1}`
                          : `Candle ${idx + 1} is blown out`
                      }
                      className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3D578]"
                    >
                      {/* Flame or smoke */}
                      <div className="relative flex h-9 w-6 items-end justify-center">
                        {isLit ? (
                          <div className="animate-flicker relative flex items-center justify-center">
                            <span
                              aria-hidden="true"
                              className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.45)_0%,transparent_70%)]"
                            />
                            <svg
                              width="16"
                              height="26"
                              viewBox="0 0 16 26"
                              aria-hidden="true"
                            >
                              <path
                                d="M8 0 C12 7 15 13 14 19 C13 23 10.8 26 8 26 C5.2 26 3 23 2 19 C1 13 4 7 8 0 Z"
                                fill="#F59E0B"
                              />
                              <path
                                d="M8 7 C10.5 12 12 16 11.4 20 C10.8 23 9.5 24.5 8 24.5 C6.5 24.5 5.2 23 4.6 20 C4 16 5.5 12 8 7 Z"
                                fill="#FEF08A"
                              />
                            </svg>
                          </div>
                        ) : justBlown ? (
                          <div
                            aria-hidden="true"
                            className="animate-smoke h-6 w-2 rounded-full bg-[#F7F1E5]/45 blur-[2px]"
                          />
                        ) : null}
                      </div>

                      {/* Wick */}
                      <div className="h-2 w-[2px] bg-[#27272A]" />

                      {/* Candle stick */}
                      <div
                        className={`h-11 w-3 rounded-t-sm border-x border-t border-[#F3D578]/40 ${
                          idx % 2 === 0
                            ? 'bg-gradient-to-b from-[#F7F1E5] via-[#E8DCC4] to-[#D4AF37]'
                            : 'bg-gradient-to-b from-[#E11D48] via-[#9F1239] to-[#6B0A25]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Multi-tier Luxury Birthday Cake SVG */}
                <svg
                  viewBox="0 32 320 140"
                  className="h-36 w-72 sm:h-40 sm:w-80"
                  aria-label="Birthday cake"
                  role="img"
                >
                  <defs>
                    <linearGradient id="topTier" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="#6B1028" />
                      <stop offset="50%" stopColor="#4A091B" />
                      <stop offset="100%" stopColor="#2E0510" />
                    </linearGradient>
                    <linearGradient id="bottomTier" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="#831331" />
                      <stop offset="50%" stopColor="#580B20" />
                      <stop offset="100%" stopColor="#340512" />
                    </linearGradient>
                    <linearGradient id="goldPlate" x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0%" stopColor="#8C6D1F" />
                      <stop offset="50%" stopColor="#F3D578" />
                      <stop offset="100%" stopColor="#8C6D1F" />
                    </linearGradient>
                    <linearGradient id="creamIcing" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#FFFBF2" />
                      <stop offset="100%" stopColor="#EBD9B7" />
                    </linearGradient>
                  </defs>

                  {/* Gold stand / plate */}
                  <ellipse cx="160" cy="158" rx="142" ry="11" fill="url(#goldPlate)" />
                  <ellipse cx="160" cy="154" rx="138" ry="8" fill="#1C1917" opacity="0.28" />

                  {/* Bottom Tier */}
                  <rect x="48" y="88" width="224" height="66" rx="10" fill="url(#bottomTier)" />
                  {/* Gold ribbon trim */}
                  <rect x="48" y="138" width="224" height="6" fill="#D4AF37" opacity="0.85" />
                  {/* Cream frosting drips on bottom tier */}
                  <path
                    d="M48 88 H272 V102 C262 110 252 104 244 114 C236 122 224 106 214 108 C202 110 194 123 182 111 C170 101 160 118 148 110 C136 102 126 120 114 111 C102 102 92 116 80 107 C68 99 58 112 48 103 Z"
                    fill="url(#creamIcing)"
                  />

                  {/* Top Tier */}
                  <rect x="78" y="34" width="164" height="56" rx="9" fill="url(#topTier)" />
                  <rect x="78" y="76" width="164" height="5" fill="#D4AF37" opacity="0.9" />
                  {/* Cream frosting top & drips */}
                  <path
                    d="M78 34 H242 V48 C232 56 222 50 212 60 C202 68 190 52 178 56 C166 60 158 68 146 56 C134 46 124 62 112 55 C100 48 90 60 78 50 Z"
                    fill="url(#creamIcing)"
                  />

                  {/* Golden pearl accents */}
                  {[94, 127, 160, 193, 226].map((cx) => (
                    <circle key={cx} cx={cx} cy="72" r="2.8" fill="#F3D578" />
                  ))}
                  {[70, 106, 142, 178, 214, 250].map((cx) => (
                    <circle key={cx} cx={cx} cy="133" r="3.2" fill="#F3D578" />
                  ))}
                </svg>
              </div>

              <div className="mt-4 flex flex-col items-center gap-4">
                {!allBlown ? (
                  <button
                    type="button"
                    onClick={handleBlowAllCandles}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#F3D578]/70 bg-gradient-to-r from-[#D4AF37] to-[#F3D578] px-7 py-3 text-sm font-semibold text-[#07070B] shadow-[0_10px_28px_rgba(212,175,55,0.3)] transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap"
                  >
                    <Wind className="h-4 w-4" aria-hidden="true" />
                    <span>Blow Out Candles</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 text-center"
                  >
                    <p className="font-serif text-xl italic text-[#F3D578] sm:text-2xl">
                      Wish made! May every prayer and dream come true, Brother ✨
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleRelight}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#F7F1E5]/20 px-4 py-2 text-xs font-medium text-[#F7F1E5]/80 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F3D578]"
                      >
                        <Flame className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                        <span>Relight Candles</span>
                      </button>

                      <button
                        type="button"
                        onClick={onNext}
                        className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#D4AF37]/60 bg-gradient-to-r from-[#9F1239] to-[#B91C45] px-7 py-3 text-sm font-semibold text-[#F7F1E5] shadow-[0_12px_28px_rgba(159,18,57,0.35)] transition-all duration-200 hover:border-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] whitespace-nowrap"
                      >
                        <span>Read Final Blessings ❤️</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {!allBlown ? (
                  <button
                    type="button"
                    onClick={onNext}
                    className="text-xs font-medium text-[#F7F1E5]/60 underline-offset-4 hover:text-[#F3D578] hover:underline"
                  >
                    Continue to Final Blessings →
                  </button>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
