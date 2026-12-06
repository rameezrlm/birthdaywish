export type MusicMood = 'emotional' | 'celebration';

interface ScheduledState {
  intervalId: number | null;
  stepIndex: number;
}

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private currentMood: MusicMood = 'emotional';
  private scheduler: ScheduledState = { intervalId: null, stepIndex: 0 };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Ignore browser autoplay restrictions until user interacts
      });
    }
    return this.ctx;
  }

  private playWarmTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'triangle',
    delay = 0,
    cutoff = 1500
  ): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 0.5, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);
    filter.Q.value = 0.7;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.05);
    subOsc.stop(now + duration + 0.05);
  }

  private stopScheduler(): void {
    if (this.scheduler.intervalId !== null) {
      window.clearInterval(this.scheduler.intervalId);
      this.scheduler.intervalId = null;
    }
    this.scheduler.stepIndex = 0;
  }

  private startEmotionalLoop(): void {
    this.stopScheduler();
    // Tender D major / B minor felt-piano arpeggio progression
    const progression: Array<{ bass: number; notes: number[] }> = [
      { bass: 146.83, notes: [293.66, 369.99, 440.0, 554.37, 440.0, 369.99] }, // Dmaj7
      { bass: 138.59, notes: [277.18, 329.63, 440.0, 554.37, 440.0, 329.63] }, // A/C#
      { bass: 123.47, notes: [246.94, 293.66, 369.99, 440.0, 369.99, 293.66] }, // Bm7
      { bass: 98.0, notes: [196.0, 293.66, 369.99, 440.0, 369.99, 293.66] }, // Gmaj7
    ];

    const tick = () => {
      if (!this.isPlaying || this.currentMood !== 'emotional') return;
      const chordIdx = Math.floor(this.scheduler.stepIndex / 6) % progression.length;
      const noteIdx = this.scheduler.stepIndex % 6;
      const chord = progression[chordIdx];

      if (noteIdx === 0) {
        this.playWarmTone(chord.bass, 3.6, 0.14, 'sine', 0, 750);
      }
      this.playWarmTone(chord.notes[noteIdx], 1.75, 0.16, 'triangle', 0, 1450);
      this.scheduler.stepIndex += 1;
    };

    tick();
    this.scheduler.intervalId = window.setInterval(tick, 620);
  }

  private startCelebrationLoop(): void {
    this.stopScheduler();
    // Warm music-box / celesta Happy Birthday melody in F major
    const melody: Array<{ freq: number; beats: number; chord?: number[] }> = [
      { freq: 261.63, beats: 0.75, chord: [174.61, 220.0, 261.63] }, // C4
      { freq: 261.63, beats: 0.45 }, // C4
      { freq: 293.66, beats: 1.0 }, // D4
      { freq: 261.63, beats: 1.0 }, // C4
      { freq: 349.23, beats: 1.0, chord: [174.61, 261.63, 349.23] }, // F4
      { freq: 329.63, beats: 1.8, chord: [130.81, 196.0, 261.63] }, // E4

      { freq: 261.63, beats: 0.75, chord: [130.81, 196.0, 261.63] }, // C4
      { freq: 261.63, beats: 0.45 }, // C4
      { freq: 293.66, beats: 1.0 }, // D4
      { freq: 261.63, beats: 1.0 }, // C4
      { freq: 392.0, beats: 1.0, chord: [196.0, 261.63, 329.63] }, // G4
      { freq: 349.23, beats: 1.8, chord: [174.61, 220.0, 261.63] }, // F4

      { freq: 261.63, beats: 0.75, chord: [174.61, 220.0, 261.63] }, // C4
      { freq: 261.63, beats: 0.45 }, // C4
      { freq: 523.25, beats: 1.0, chord: [174.61, 261.63, 349.23] }, // C5
      { freq: 440.0, beats: 1.0 }, // A4
      { freq: 349.23, beats: 1.0 }, // F4
      { freq: 329.63, beats: 1.0, chord: [146.83, 220.0, 293.66] }, // E4
      { freq: 293.66, beats: 1.6 }, // D4

      { freq: 466.16, beats: 0.75, chord: [233.08, 293.66, 349.23] }, // Bb4
      { freq: 466.16, beats: 0.45 }, // Bb4
      { freq: 440.0, beats: 1.0, chord: [174.61, 220.0, 261.63] }, // A4
      { freq: 349.23, beats: 1.0 }, // F4
      { freq: 392.0, beats: 1.0, chord: [130.81, 196.0, 261.63] }, // G4
      { freq: 349.23, beats: 2.2, chord: [174.61, 220.0, 261.63] }, // F4
    ];

    const schedulePhrase = () => {
      if (!this.isPlaying || this.currentMood !== 'celebration') return;
      let offsetSec = 0;
      const beatSec = 0.46;

      for (const note of melody) {
        this.playWarmTone(note.freq, note.beats * beatSec * 1.4, 0.2, 'triangle', offsetSec, 2200);
        if (note.chord) {
          for (const cFreq of note.chord) {
            this.playWarmTone(cFreq, 1.9, 0.06, 'sine', offsetSec, 950);
          }
        }
        offsetSec += note.beats * beatSec;
      }
    };

    schedulePhrase();
    this.scheduler.intervalId = window.setInterval(schedulePhrase, 12200);
  }

  public start(mood: MusicMood): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isPlaying = true;
    this.currentMood = mood;
    if (mood === 'emotional') {
      this.startEmotionalLoop();
    } else {
      this.startCelebrationLoop();
    }
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    this.stopScheduler();
  }

  public setMood(mood: MusicMood): void {
    if (this.currentMood === mood) return;
    this.currentMood = mood;
    if (this.isPlaying) {
      if (mood === 'emotional') {
        this.startEmotionalLoop();
      } else {
        this.startCelebrationLoop();
      }
    }
  }

  public playChime(): void {
    if (!this.isPlaying) return;
    this.ensureContext();
    this.playWarmTone(587.33, 1.2, 0.14, 'sine', 0, 2400);
    this.playWarmTone(880.0, 1.5, 0.1, 'sine', 0.08, 2600);
  }

  public playCandleBlowEffect(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 600;
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
  }
}

export const audioEngine = new BirthdayAudioEngine();
