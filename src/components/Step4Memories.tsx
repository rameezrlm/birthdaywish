import { ChangeEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Expand, ImagePlus, X } from 'lucide-react';
import { MemoryItem } from '../utils/journeyLogic';

interface Step4MemoriesProps {
  memories: MemoryItem[];
  onUpdatePhoto: (id: string, dataUrl: string) => void;
  onNext: () => void;
}

export function Step4Memories({ memories, onUpdatePhoto, onNext }: Step4MemoriesProps) {
  const [selectedMemory, setSelectedMemory] = useState<MemoryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMemory(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFileChange = (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFailedImages((prev) => ({ ...prev, [id]: false }));
        onUpdatePhoto(id, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      aria-labelledby="step4-heading"
      className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-10 text-center"
      >
        <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#D4AF37] uppercase">
          Memories &amp; Feelings
        </p>
        <h2
          id="step4-heading"
          className="font-serif text-3xl font-semibold text-[#F7F1E5] sm:text-5xl"
        >
          Moments Captured In Time
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#F7F1E5]/75 sm:text-base">
          Every frame holds a story only we understand. Click any portrait to view closer, or add
          your own personal photos below.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
        {memories.map((memory, index) => {
          const hasImage = Boolean(memory.src) && !failedImages[memory.id];
          const aspectClass =
            memory.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';

          return (
            <motion.article
              key={memory.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group flex flex-col rounded-2xl border border-[#D4AF37]/25 bg-[#0E0E15] p-4 shadow-xl transition-colors hover:border-[#D4AF37]/50 sm:p-5"
            >
              <div className={`relative w-full overflow-hidden rounded-xl bg-[#151520] ${aspectClass}`}>
                {hasImage ? (
                  <>
                    <img
                      src={memory.src!}
                      alt={memory.caption}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [memory.id]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07070B]/70 via-transparent to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedMemory(memory)}
                      aria-label={`View larger photo: ${memory.caption}`}
                      className="absolute right-3 top-3 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#F7F1E5]/20 bg-[#07070B]/75 text-[#F7F1E5] backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578]"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#D4AF37]/30 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)] p-6 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F3D578]">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm font-medium text-[#F7F1E5]/80">
                      Add a personal photo
                    </p>
                    <label className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-2 text-xs font-semibold text-[#F3D578] transition-colors hover:bg-[#D4AF37]/25 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#F3D578]">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Upload Personal Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(memory.id, e)}
                        className="sr-only"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-end justify-between gap-4 px-1">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#F7F1E5] sm:text-2xl">
                    {memory.caption}
                  </h3>
                  <p className="mt-1 text-xs text-[#F7F1E5]/65 sm:text-sm">
                    {memory.subtitle}
                  </p>
                </div>

                {hasImage ? (
                  <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#F7F1E5]/15 px-3 py-1.5 text-xs font-medium text-[#F7F1E5]/80 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F3D578] whitespace-nowrap shrink-0">
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replace</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(memory.id, e)}
                      className="sr-only"
                    />
                  </label>
                ) : null}
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={onNext}
          className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl border border-[#D4AF37]/55 bg-gradient-to-r from-[#9F1239] to-[#B91C45] px-8 py-3.5 text-sm font-semibold text-[#F7F1E5] shadow-[0_12px_30px_rgba(159,18,57,0.32)] transition-all duration-200 hover:border-[#F3D578] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578] sm:text-base whitespace-nowrap"
        >
          <span>Open Your Letter ❤️</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>

      {selectedMemory && selectedMemory.src ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMemory.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070B]/92 p-4 backdrop-blur-md"
          onClick={() => setSelectedMemory(null)}
        >
          <div
            className="relative max-h-[90dvh] max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0E0E15] p-3 shadow-2xl sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close photo preview"
              className="absolute right-5 top-5 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F7F1E5]/25 bg-[#07070B]/80 text-[#F7F1E5] transition-colors hover:border-[#D4AF37] hover:text-[#F3D578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3D578]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={selectedMemory.src}
              alt={selectedMemory.caption}
              referrerPolicy="no-referrer"
              className="max-h-[75dvh] w-auto rounded-xl object-contain"
            />
            <div className="px-2 pt-3 text-center">
              <p className="font-serif text-xl font-semibold text-[#F7F1E5]">
                {selectedMemory.caption}
              </p>
              <p className="text-xs text-[#F7F1E5]/70">{selectedMemory.subtitle}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
