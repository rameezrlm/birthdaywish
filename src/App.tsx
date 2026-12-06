import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CelebrationCanvas } from './components/CelebrationCanvas';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { Step1Welcome } from './components/Step1Welcome';
import { Step2Special } from './components/Step2Special';
import { Step3Emotional } from './components/Step3Emotional';
import { Step4Memories } from './components/Step4Memories';
import { Step5Letter } from './components/Step5Letter';
import { Step6Reveal } from './components/Step6Reveal';
import { Step7Blessings } from './components/Step7Blessings';
import { StepHeader } from './components/StepHeader';
import { audioEngine } from './utils/audioEngine';
import {
  getNextStep,
  getPreviousStep,
  INITIAL_MEMORIES,
  JourneyStep,
  MemoryItem,
  parseInitialStepFromSearch,
  STEP_METADATA,
  updateMemoryPhoto,
} from './utils/journeyLogic';

export default function App() {
  const [currentStep, setCurrentStep] = useState<JourneyStep>(() =>
    typeof window !== 'undefined'
      ? parseInitialStepFromSearch(window.location.search)
      : 1
  );
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  // Sync audio mood with active step when music is playing
  useEffect(() => {
    const targetMood =
      currentStep === 6 && !celebrationActive
        ? 'emotional'
        : STEP_METADATA[currentStep].musicMood;
    audioEngine.setMood(targetMood);
  }, [currentStep, celebrationActive]);

  // Ensure celebration canvas turns off when stepping back before Step 6
  useEffect(() => {
    if (currentStep < 6) {
      setCelebrationActive(false);
    } else if (currentStep === 7) {
      setCelebrationActive(true);
    }
  }, [currentStep]);

  // Scroll smoothly to top on step transitions
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);

  const handleToggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      if (prev) {
        audioEngine.stop();
        return false;
      }
      const mood =
        currentStep === 6 && !celebrationActive
          ? 'emotional'
          : STEP_METADATA[currentStep].musicMood;
      const started = audioEngine.start(mood);
      return started;
    });
  }, [currentStep, celebrationActive]);

  const handleNext = useCallback(() => {
    setCurrentStep((prev) => getNextStep(prev));
  }, []);

  const handleBack = useCallback(() => {
    setCurrentStep((prev) => getPreviousStep(prev));
  }, []);

  const handleUpdatePhoto = useCallback((id: string, dataUrl: string) => {
    setMemories((prev) => updateMemoryPhoto(prev, id, dataUrl));
  }, []);

  const handleReplay = useCallback(() => {
    setCelebrationActive(false);
    setReplayNonce((n) => n + 1);
    setCurrentStep(1);
  }, []);

  return (
    <div
      data-step={currentStep}
      className="relative min-h-dvh overflow-x-hidden bg-[#07070B] text-[#F7F1E5]"
    >
      <StarfieldCanvas
        intensity={currentStep >= 4 ? 'warm' : 'calm'}
        paused={celebrationActive}
      />
      <CelebrationCanvas
        active={celebrationActive}
        intense={currentStep === 6}
      />

      <StepHeader
        currentStep={currentStep}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        onBack={handleBack}
      />

      <main className="relative z-20 pt-16 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentStep}-${replayNonce}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentStep === 1 ? <Step1Welcome onNext={handleNext} /> : null}
            {currentStep === 2 ? <Step2Special onNext={handleNext} /> : null}
            {currentStep === 3 ? <Step3Emotional onNext={handleNext} /> : null}
            {currentStep === 4 ? (
              <Step4Memories
                memories={memories}
                onUpdatePhoto={handleUpdatePhoto}
                onNext={handleNext}
              />
            ) : null}
            {currentStep === 5 ? (
              <Step5Letter
                onOpenSeal={() => audioEngine.playChime()}
                onNext={handleNext}
              />
            ) : null}
            {currentStep === 6 ? (
              <Step6Reveal
                onCelebrationActive={setCelebrationActive}
                onBlowCandlesAudio={() => audioEngine.playCandleBlowEffect()}
                onNext={handleNext}
              />
            ) : null}
            {currentStep === 7 ? <Step7Blessings onReplay={handleReplay} /> : null}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
