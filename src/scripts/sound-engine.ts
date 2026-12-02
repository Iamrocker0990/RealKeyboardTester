// Procedural Mechanical Switch Sound Engine using Web Audio API
// Generates zero-latency mechanical keyboard sounds without external audio assets.

export type SwitchProfile = 'blue' | 'red' | 'brown' | 'black';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.6;
  private lastNonZeroVolume: number = 0.6;
  private currentProfile: SwitchProfile = 'blue';

  constructor() {
    if (typeof window !== 'undefined') {
      const savedMute = localStorage.getItem('rkt_sound_muted');
      this.isMuted = savedMute === 'true';

      const savedProfile = localStorage.getItem('rkt_switch_profile') as SwitchProfile;
      if (savedProfile && ['blue', 'red', 'brown', 'black'].includes(savedProfile)) {
        this.currentProfile = savedProfile;
      }

      const savedVol = localStorage.getItem('rkt_sound_volume');
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!Number.isNaN(parsed)) {
          this.volume = Math.max(0, Math.min(1, parsed));
          if (this.volume > 0) {
            this.lastNonZeroVolume = this.volume;
          }
        }
      }
    }
  }

  private dispatchStateChange(): void {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('sound-state-change', {
          detail: {
            muted: this.isMuted,
            volume: this.volume,
            profile: this.currentProfile,
          },
        })
      );
    }
  }

  private initContext(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (!muted && this.volume <= 0) {
      this.volume = this.lastNonZeroVolume > 0 ? this.lastNonZeroVolume : 0.6;
      if (typeof window !== 'undefined') {
        localStorage.setItem('rkt_sound_volume', String(this.volume));
      }
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('rkt_sound_muted', String(muted));
      this.dispatchStateChange();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, Math.round(volume * 100) / 100));
    this.volume = clamped;
    if (clamped > 0) {
      this.lastNonZeroVolume = clamped;
      if (this.isMuted) {
        this.isMuted = false;
        if (typeof window !== 'undefined') {
          localStorage.setItem('rkt_sound_muted', 'false');
        }
      }
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('rkt_sound_volume', String(this.volume));
      this.dispatchStateChange();
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public adjustVolume(delta: number): number {
    this.setVolume(this.volume + delta);
    return this.volume;
  }

  public setProfile(profile: SwitchProfile): void {
    this.currentProfile = profile;
    if (typeof window !== 'undefined') {
      localStorage.setItem('rkt_switch_profile', profile);
      this.dispatchStateChange();
    }
  }

  public getProfile(): SwitchProfile {
    return this.currentProfile;
  }

  public playKeySound(key: string = '', profile?: SwitchProfile): void {
    if (this.isMuted || this.volume <= 0) return;

    const ctx = this.initContext();
    if (!ctx) return;

    const activeProfile = profile || this.currentProfile;
    const now = ctx.currentTime;
    const isSpecial = ['Space', 'Enter', 'Backspace', 'Shift'].some((k) => key.includes(k));

    switch (activeProfile) {
      case 'blue':
        this.playClicky(ctx, now, isSpecial);
        break;
      case 'red':
        this.playLinear(ctx, now, isSpecial);
        break;
      case 'brown':
        this.playTactile(ctx, now, isSpecial);
        break;
      case 'black':
        this.playHeavy(ctx, now, isSpecial);
        break;
      default:
        this.playClicky(ctx, now, isSpecial);
    }
  }

  // Cherry MX Blue: High-pitched click leaf + housing bottom out
  private playClicky(ctx: AudioContext, t: number, isSpecial: boolean): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpecial ? 0.9 : 0.75), t);
    masterGain.connect(ctx.destination);

    // Click leaf (sharp snap)
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(3200 + Math.random() * 400, t);
    clickOsc.frequency.exponentialRampToValueAtTime(1200, t + 0.012);

    clickGain.gain.setValueAtTime(0.8, t);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);

    clickOsc.connect(clickGain);
    clickGain.connect(masterGain);
    clickOsc.start(t);
    clickOsc.stop(t + 0.012);

    // Housing bottom out (thock)
    const thockOsc = ctx.createOscillator();
    const thockGain = ctx.createGain();
    thockOsc.type = 'sine';
    const baseFreq = isSpecial ? 220 : 380;
    thockOsc.frequency.setValueAtTime(baseFreq + Math.random() * 40, t + 0.002);
    thockOsc.frequency.exponentialRampToValueAtTime(80, t + 0.045);

    thockGain.gain.setValueAtTime(0.7, t + 0.002);
    thockGain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

    thockOsc.connect(thockGain);
    thockGain.connect(masterGain);
    thockOsc.start(t + 0.002);
    thockOsc.stop(t + 0.045);
  }

  // Cherry MX Red: Smooth, muted linear thock (no click leaf)
  private playLinear(ctx: AudioContext, t: number, isSpecial: boolean): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpecial ? 0.8 : 0.65), t);
    masterGain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = isSpecial ? 190 : 320;
    osc.frequency.setValueAtTime(baseFreq + Math.random() * 30, t);
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.038);

    gain.gain.setValueAtTime(0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.038);

    // Subtle noise for switch stem glide
    const bufferSize = ctx.sampleRate * 0.02;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.setValueAtTime(1400, t);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start(t);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.038);
  }

  // Cherry MX Brown: Tactile bump + medium bottom out
  private playTactile(ctx: AudioContext, t: number, isSpecial: boolean): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpecial ? 0.85 : 0.7), t);
    masterGain.connect(ctx.destination);

    // Tactile bump
    const bumpOsc = ctx.createOscillator();
    const bumpGain = ctx.createGain();
    bumpOsc.type = 'triangle';
    bumpOsc.frequency.setValueAtTime(950 + Math.random() * 100, t);
    bumpOsc.frequency.exponentialRampToValueAtTime(450, t + 0.008);

    bumpGain.gain.setValueAtTime(0.4, t);
    bumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.008);

    bumpOsc.connect(bumpGain);
    bumpGain.connect(masterGain);
    bumpOsc.start(t);
    bumpOsc.stop(t + 0.008);

    // Bottom out
    const bottomOsc = ctx.createOscillator();
    const bottomGain = ctx.createGain();
    bottomOsc.type = 'sine';
    const baseFreq = isSpecial ? 200 : 340;
    bottomOsc.frequency.setValueAtTime(baseFreq, t + 0.004);
    bottomOsc.frequency.exponentialRampToValueAtTime(80, t + 0.04);

    bottomGain.gain.setValueAtTime(0.65, t + 0.004);
    bottomGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

    bottomOsc.connect(bottomGain);
    bottomGain.connect(masterGain);
    bottomOsc.start(t + 0.004);
    bottomOsc.stop(t + 0.04);
  }

  // Cherry MX Black: Heavy, solid mechanical thock
  private playHeavy(ctx: AudioContext, t: number, isSpecial: boolean): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume * (isSpecial ? 0.9 : 0.75), t);
    masterGain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = isSpecial ? 160 : 240;
    osc.frequency.setValueAtTime(baseFreq + Math.random() * 20, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.05);

    gain.gain.setValueAtTime(0.85, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(t);
    osc.stop(t + 0.05);
  }
}

export const soundEngine = new SoundEngine();
