/**
 * Gentle Web Audio API instrumental worship piano & warm pad engine.
 * Never autoplays; strictly started/paused via explicit user interaction.
 * Zero external audio URLs so playback works reliably offline and across devices.
 */

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

interface ChordBar {
  pad: string[];
  arpeggio: Array<{ note: string; delay: number; duration: number; velocity: number }>;
}

// Serene worship-style progression in F Major: Fadd9 -> C/E -> Dm7 -> Bbmaj9
// Followed by a reflective resolution: Gm7 -> F/A -> Bbmaj9 -> Csus4 -> C
const PROGRESSION: ChordBar[] = [
  {
    pad: ['F3', 'C4', 'A4'],
    arpeggio: [
      { note: 'F3', delay: 0.0, duration: 3.4, velocity: 0.22 },
      { note: 'C4', delay: 0.5, duration: 2.8, velocity: 0.16 },
      { note: 'G4', delay: 1.0, duration: 2.6, velocity: 0.17 },
      { note: 'A4', delay: 1.6, duration: 2.4, velocity: 0.2 },
      { note: 'C5', delay: 2.4, duration: 2.0, velocity: 0.16 },
      { note: 'A4', delay: 3.1, duration: 1.8, velocity: 0.12 },
    ],
  },
  {
    pad: ['E3', 'C4', 'G4'],
    arpeggio: [
      { note: 'E3', delay: 0.0, duration: 3.4, velocity: 0.2 },
      { note: 'G3', delay: 0.5, duration: 2.6, velocity: 0.15 },
      { note: 'C4', delay: 1.05, duration: 2.4, velocity: 0.17 },
      { note: 'E4', delay: 1.65, duration: 2.4, velocity: 0.18 },
      { note: 'G4', delay: 2.4, duration: 2.0, velocity: 0.15 },
      { note: 'C5', delay: 3.05, duration: 1.9, velocity: 0.13 },
    ],
  },
  {
    pad: ['D3', 'A3', 'F4'],
    arpeggio: [
      { note: 'D3', delay: 0.0, duration: 3.4, velocity: 0.22 },
      { note: 'A3', delay: 0.52, duration: 2.7, velocity: 0.16 },
      { note: 'F4', delay: 1.1, duration: 2.5, velocity: 0.18 },
      { note: 'G4', delay: 1.75, duration: 2.2, velocity: 0.15 },
      { note: 'A4', delay: 2.45, duration: 2.1, velocity: 0.18 },
      { note: 'F4', delay: 3.15, duration: 1.8, velocity: 0.12 },
    ],
  },
  {
    pad: ['Bb3', 'D4', 'A4'],
    arpeggio: [
      { note: 'Bb3', delay: 0.0, duration: 3.5, velocity: 0.2 },
      { note: 'F4', delay: 0.55, duration: 2.7, velocity: 0.16 },
      { note: 'A4', delay: 1.15, duration: 2.5, velocity: 0.17 },
      { note: 'C5', delay: 1.75, duration: 2.6, velocity: 0.19 },
      { note: 'D5', delay: 2.55, duration: 2.2, velocity: 0.16 },
      { note: 'C5', delay: 3.2, duration: 1.7, velocity: 0.12 },
    ],
  },
  {
    pad: ['G3', 'D4', 'Bb4'],
    arpeggio: [
      { note: 'G3', delay: 0.0, duration: 3.3, velocity: 0.2 },
      { note: 'D4', delay: 0.5, duration: 2.5, velocity: 0.15 },
      { note: 'F4', delay: 1.05, duration: 2.4, velocity: 0.17 },
      { note: 'Bb4', delay: 1.7, duration: 2.3, velocity: 0.18 },
      { note: 'A4', delay: 2.5, duration: 2.0, velocity: 0.15 },
      { note: 'G4', delay: 3.15, duration: 1.7, velocity: 0.12 },
    ],
  },
  {
    pad: ['F3', 'C4', 'A4'],
    arpeggio: [
      { note: 'A3', delay: 0.0, duration: 3.3, velocity: 0.19 },
      { note: 'F4', delay: 0.55, duration: 2.5, velocity: 0.16 },
      { note: 'A4', delay: 1.15, duration: 2.4, velocity: 0.18 },
      { note: 'C5', delay: 1.8, duration: 2.5, velocity: 0.2 },
      { note: 'F5', delay: 2.6, duration: 2.2, velocity: 0.16 },
      { note: 'E5', delay: 3.25, duration: 1.8, velocity: 0.12 },
    ],
  },
  {
    pad: ['Bb3', 'F4', 'C5'],
    arpeggio: [
      { note: 'Bb3', delay: 0.0, duration: 3.4, velocity: 0.2 },
      { note: 'D4', delay: 0.55, duration: 2.6, velocity: 0.15 },
      { note: 'F4', delay: 1.1, duration: 2.4, velocity: 0.17 },
      { note: 'C5', delay: 1.75, duration: 2.4, velocity: 0.18 },
      { note: 'D5', delay: 2.5, duration: 2.1, velocity: 0.15 },
      { note: 'A4', delay: 3.15, duration: 1.8, velocity: 0.12 },
    ],
  },
  {
    pad: ['C4', 'F4', 'G4'],
    arpeggio: [
      { note: 'C3', delay: 0.0, duration: 3.5, velocity: 0.22 },
      { note: 'G3', delay: 0.55, duration: 2.8, velocity: 0.15 },
      { note: 'F4', delay: 1.15, duration: 2.2, velocity: 0.17 },
      { note: 'E4', delay: 2.05, duration: 2.5, velocity: 0.18 },
      { note: 'G4', delay: 2.75, duration: 2.1, velocity: 0.15 },
      { note: 'C5', delay: 3.25, duration: 1.8, velocity: 0.13 },
    ],
  },
];

class WorshipPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private timerId: number | null = null;
  private chimeFadeTimerId: number | null = null;
  private barIndex = 0;
  private isPlayingState = false;
  private volume = 0.55;
  private readonly barLengthMs = 4200;

  private initContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Soft master lowpass for warm felt-piano timbre
      const warmth = this.ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 2600;
      warmth.Q.value = 0.6;

      // Subtle generated hall reverb impulse
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createImpulseResponse(this.ctx, 2.8, 2.4);

      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.36;

      const dryGain = this.ctx.createGain();
      dryGain.gain.value = 0.78;

      this.masterGain.connect(warmth);
      warmth.connect(dryGain);
      warmth.connect(this.convolver);
      this.convolver.connect(wetGain);

      dryGain.connect(this.ctx.destination);
      wetGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private createImpulseResponse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
    }
    return impulse;
  }

  private playPianoNote(freq: number, startTime: number, duration: number, velocity: number) {
    if (!this.ctx || !this.masterGain) return;

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.032);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + duration * 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 4.5, 3200), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 420), startTime + duration);

    // Fundamental sine + gentle second harmonic triangle for warm acoustic piano feel
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.14;

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 0.5, startTime);
    const subGain = this.ctx.createGain();
    subGain.gain.value = freq > 300 ? 0.12 : 0.04;

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    osc3.connect(subGain);
    subGain.connect(filter);

    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);

    const stopAt = startTime + duration + 0.08;
    osc1.onended = () => {
      osc1.disconnect();
      osc2.disconnect();
      osc3.disconnect();
      overtoneGain.disconnect();
      subGain.disconnect();
      filter.disconnect();
      noteGain.disconnect();
    };
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  private playPadChord(notes: string[], startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    notes.forEach((n) => {
      const freq = NOTE_FREQS[n];
      if (!freq || !this.ctx || !this.masterGain) return;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.042, startTime + 1.1);
      gain.gain.linearRampToValueAtTime(0.032, startTime + duration - 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(startTime);
      osc.stop(startTime + duration + 0.5);
    });
  }

  private scheduleBar() {
    if (!this.ctx || !this.isPlayingState) return;
    const bar = PROGRESSION[this.barIndex % PROGRESSION.length];
    const now = this.ctx.currentTime + 0.05;

    this.playPadChord(bar.pad, now, this.barLengthMs / 1000);
    bar.arpeggio.forEach((item) => {
      const freq = NOTE_FREQS[item.note];
      if (freq) {
        this.playPianoNote(freq, now + item.delay, item.duration, item.velocity);
      }
    });

    this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
  }

  /** Play a gentle crystalline chime on gift reveal or candle celebration */
  public playChime(type: 'gift' | 'wish' | 'amen') {
    try {
      const ctx = this.initContext();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      if (!this.masterGain) return;
      if (this.chimeFadeTimerId !== null) {
        window.clearTimeout(this.chimeFadeTimerId);
        this.chimeFadeTimerId = null;
      }
      const prevGain = Math.max(this.masterGain.gain.value, this.isPlayingState ? this.volume : 0.42);
      if (!this.isPlayingState) {
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.42, ctx.currentTime);
      }

      const now = ctx.currentTime + 0.02;
      const chord =
        type === 'gift'
          ? ['F4', 'A4', 'C5', 'F5', 'A5']
          : type === 'wish'
            ? ['C5', 'E5', 'G5', 'A5']
            : ['F4', 'C5', 'A4'];

      chord.forEach((n, idx) => {
        const freq = NOTE_FREQS[n];
        if (freq) {
          this.playPianoNote(freq, now + idx * 0.11, 2.1, 0.16);
        }
      });

      if (!this.isPlayingState) {
        this.chimeFadeTimerId = window.setTimeout(() => {
          this.chimeFadeTimerId = null;
          if (!this.isPlayingState && this.ctx && this.masterGain) {
            this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.3);
          }
        }, 2500);
      } else {
        this.masterGain.gain.setTargetAtTime(prevGain, now, 0.15);
      }
    } catch {
      // Audio playback gracefully ignored if blocked by browser policy
    }
  }

  public async start(): Promise<boolean> {
    try {
      const ctx = this.initContext();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (!this.masterGain) return false;

      this.isPlayingState = true;
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.45);

      this.scheduleBar();
      if (this.timerId !== null) window.clearInterval(this.timerId);
      this.timerId = window.setInterval(() => {
        this.scheduleBar();
      }, this.barLengthMs);

      return true;
    } catch {
      this.isPlayingState = false;
      return false;
    }
  }

  public pause(): void {
    this.isPlayingState = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.chimeFadeTimerId !== null) {
      window.clearTimeout(this.chimeFadeTimerId);
      this.chimeFadeTimerId = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.28);
    }
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0.05, Math.min(1, next));
    if (this.isPlayingState && this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.15);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlayingState;
  }
}

export const pianoEngine = new WorshipPianoEngine();
