import { MELODIC_NOTES, type AnimalId, type DrumPadId } from './instruments';

export interface SynthPlayOptions {
  enabled: boolean;
  volume?: number;
}

class MusicAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
      void this.ctx.resume().catch(() => {
        // Ignore resume failure outside direct gesture
      });
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 1.0);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private clampVolume(volume?: number): number {
    if (volume === undefined || !Number.isFinite(volume)) return 0.8;
    return Math.max(0, Math.min(1, volume));
  }

  unlock(): void {
    if (this.ctx?.state === 'running') return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore unlock errors
    }
  }

  playXylophoneNote(noteIndex: number, options: SynthPlayOptions): void {
    if (!options.enabled) return;
    const vol = this.clampVolume(options.volume);
    if (vol <= 0) return;

    const note = MELODIC_NOTES[noteIndex];
    if (!note) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freq = note.freq;

    // Warm marimba-xylophone fundamental + bright overtone
    const bodyOsc = ctx.createOscillator();
    const overtoneOsc = ctx.createOscillator();
    const malletOsc = ctx.createOscillator();

    const bodyGain = ctx.createGain();
    const overtoneGain = ctx.createGain();
    const malletGain = ctx.createGain();

    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(freq, now);

    overtoneOsc.type = 'triangle';
    overtoneOsc.frequency.setValueAtTime(freq * 2, now);

    malletOsc.type = 'sine';
    malletOsc.frequency.setValueAtTime(freq * 4, now);

    bodyGain.gain.setValueAtTime(0.001, now);
    bodyGain.gain.linearRampToValueAtTime(0.32 * vol, now + 0.008);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.11 * vol, now + 0.006);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    malletGain.gain.setValueAtTime(0.08 * vol, now);
    malletGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    bodyOsc.connect(bodyGain);
    overtoneOsc.connect(overtoneGain);
    malletOsc.connect(malletGain);

    bodyGain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);
    malletGain.connect(ctx.destination);

    bodyOsc.start(now);
    overtoneOsc.start(now);
    malletOsc.start(now);

    bodyOsc.stop(now + 0.68);
    overtoneOsc.stop(now + 0.3);
    malletOsc.stop(now + 0.05);
  }

  playDrumPad(padId: DrumPadId, options: SynthPlayOptions): void {
    if (!options.enabled) return;
    const vol = this.clampVolume(options.volume);
    if (vol <= 0) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (padId) {
      case 'kick': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(155, now);
        osc.frequency.exponentialRampToValueAtTime(46, now + 0.14);

        gain.gain.setValueAtTime(0.55 * vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);

        // Beater click
        const clickOsc = ctx.createOscillator();
        const clickGain = ctx.createGain();
        clickOsc.type = 'triangle';
        clickOsc.frequency.setValueAtTime(320, now);
        clickOsc.frequency.exponentialRampToValueAtTime(90, now + 0.03);
        clickGain.gain.setValueAtTime(0.22 * vol, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        clickOsc.connect(clickGain);
        clickGain.connect(ctx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.04);
        break;
      }

      case 'snare': {
        const noise = ctx.createBufferSource();
        noise.buffer = this.getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1900, now);
        filter.Q.setValueAtTime(0.9, now);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.36 * vol, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.22);

        const toneOsc = ctx.createOscillator();
        const toneGain = ctx.createGain();
        toneOsc.type = 'triangle';
        toneOsc.frequency.setValueAtTime(195, now);
        toneOsc.frequency.exponentialRampToValueAtTime(115, now + 0.09);
        toneGain.gain.setValueAtTime(0.28 * vol, now);
        toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

        toneOsc.connect(toneGain);
        toneGain.connect(ctx.destination);
        toneOsc.start(now);
        toneOsc.stop(now + 0.15);
        break;
      }

      case 'cymbal': {
        const noise = ctx.createBufferSource();
        noise.buffer = this.getNoiseBuffer(ctx);
        const hpFilter = ctx.createBiquadFilter();
        hpFilter.type = 'highpass';
        hpFilter.frequency.setValueAtTime(4200, now);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.28 * vol, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);

        noise.connect(hpFilter);
        hpFilter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.8);

        const shimmerFreqs = [528, 792, 1140];
        for (const f of shimmerFreqs) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(f, now);
          gain.gain.setValueAtTime(0.03 * vol, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.36);
        }
        break;
      }

      case 'woodblock': {
        const oscA = ctx.createOscillator();
        const oscB = ctx.createOscillator();
        const gain = ctx.createGain();
        oscA.type = 'sine';
        oscB.type = 'triangle';
        oscA.frequency.setValueAtTime(740, now);
        oscB.frequency.setValueAtTime(1110, now);

        gain.gain.setValueAtTime(0.32 * vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

        oscA.connect(gain);
        oscB.connect(gain);
        gain.connect(ctx.destination);

        oscA.start(now);
        oscB.start(now);
        oscA.stop(now + 0.14);
        oscB.stop(now + 0.14);
        break;
      }

      case 'shaker': {
        const bursts = [0, 0.065];
        for (const offset of bursts) {
          const start = now + offset;
          const noise = ctx.createBufferSource();
          noise.buffer = this.getNoiseBuffer(ctx);

          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(5600, start);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.24 * vol, start + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.085);

          noise.connect(hp);
          hp.connect(gain);
          gain.connect(ctx.destination);
          noise.start(start);
          noise.stop(start + 0.095);
        }
        break;
      }
    }
  }

  playAnimalNote(
    animalId: AnimalId,
    noteIndex: number,
    options: SynthPlayOptions,
  ): void {
    if (!options.enabled) return;
    const vol = this.clampVolume(options.volume);
    if (vol <= 0) return;

    const note = MELODIC_NOTES[noteIndex];
    if (!note) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freq = note.freq;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);

    switch (animalId) {
      case 'cat': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq * 0.86, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.96, now + 0.42);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28 * vol, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        break;
      }
      case 'dog': {
        osc.type = 'sawtooth';
        filter.frequency.setValueAtTime(1400, now);
        osc.frequency.setValueAtTime(freq * 0.8, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.04, now + 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.24 * vol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        break;
      }
      case 'duck': {
        osc.type = 'sawtooth';
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(freq * 2.2, now);
        filter.Q.setValueAtTime(2.6, now);
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.93, now + 0.22);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28 * vol, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        break;
      }
      case 'frog': {
        osc.type = 'square';
        filter.frequency.setValueAtTime(1250, now);
        osc.frequency.setValueAtTime(freq * 0.75, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.07);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.2 * vol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        break;
      }
      case 'sheep': {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(13, now);
        lfoGain.gain.setValueAtTime(18, now);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start(now);
        lfo.stop(now + 0.48);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.28 * vol, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
        break;
      }
      case 'cow': {
        osc.type = 'sawtooth';
        filter.frequency.setValueAtTime(1050, now);
        osc.frequency.setValueAtTime(freq * 0.5, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.52, now + 0.25);
        // Subtle octave harmonic for clarity
        const upperOsc = ctx.createOscillator();
        const upperGain = ctx.createGain();
        upperOsc.type = 'sine';
        upperOsc.frequency.setValueAtTime(freq, now);
        upperGain.gain.setValueAtTime(0.14 * vol, now);
        upperGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        upperOsc.connect(upperGain);
        upperGain.connect(ctx.destination);
        upperOsc.start(now);
        upperOsc.stop(now + 0.46);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.2 * vol, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        break;
      }
      case 'bird': {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 1.15, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.06);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + 0.16);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.25);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.26 * vol, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        break;
      }
      case 'dino': {
        osc.type = 'triangle';
        filter.frequency.setValueAtTime(1900, now);
        osc.frequency.setValueAtTime(freq * 0.92, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.08);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.32 * vol, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        break;
      }
    }

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  playCelebrationChime(options: SynthPlayOptions): void {
    if (!options.enabled) return;
    const vol = this.clampVolume(options.volume);
    if (vol <= 0) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    fanfare.forEach((freq, idx) => {
      const start = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.22 * vol, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }
}

export const musicAudio = new MusicAudioEngine();
