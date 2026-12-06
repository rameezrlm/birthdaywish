import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import {
  calculateProgressPercent,
  JourneyStep,
  STEP_METADATA,
  TOTAL_STEPS,
} from '../utils/journeyLogic';

interface StepHeaderProps {
  currentStep: JourneyStep;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onBack: () => void;
}

export function StepHeader({
  currentStep,
  musicEnabled,
  onToggleMusic,
  onBack,
}: StepHeaderProps) {
  const meta = STEP_METADATA[currentStep];
  const progress = calculateProgressPercent(currentStep);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#F7F1E5]/10 bg-[#07070B]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go to previous step"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#F7F1E5]/80 transition-colors hover:bg-[#F7F1E5]/10 hover:text-[#F7F1E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Back</span>
            </button>
          ) : null}
          <span className="font-serif text-base font-semibold tracking-wide text-[#F3D578] sm:text-lg whitespace-nowrap shrink-0">
            For My Brother
          </span>
        </div>

        <div
          className="flex items-center gap-2 text-xs text-[#F7F1E5]/70 tabular-nums whitespace-nowrap"
          aria-label={`Progress: Step ${currentStep} of ${TOTAL_STEPS}`}
        >
          <span className="hidden sm:inline text-[#D4AF37]">{meta.chapterLabel}</span>
          <span className="hidden sm:inline text-[#F7F1E5]/30" aria-hidden="true">
            ·
          </span>
          <span>
            Step {currentStep} of {TOTAL_STEPS}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          aria-pressed={musicEnabled}
          aria-label={musicEnabled ? 'Pause background music' : 'Play background music'}
          className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 ${
            musicEnabled
              ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F3D578] hover:bg-[#D4AF37]/25'
              : 'border-[#F7F1E5]/15 bg-[#0E0E15] text-[#F7F1E5]/85 hover:border-[#D4AF37]/40 hover:text-[#F7F1E5]'
          }`}
        >
          {musicEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-[#F3D578]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#F7F1E5]/70" aria-hidden="true" />
          )}
          <span>{musicEnabled ? 'Music On' : 'Music Off'}</span>
        </button>
      </div>

      {/* Subtle golden progress bar */}
      <div className="h-[2px] w-full bg-[#F7F1E5]/8">
        <div
          className="h-full bg-gradient-to-r from-[#9F1239] via-[#D4AF37] to-[#F3D578] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
