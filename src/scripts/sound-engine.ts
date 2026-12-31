// Keyboard switch sound engine using Web Audio API.
// Blue, red, brown, and black switches use recorded Mechvibes CherryMX sample packs
// (keyboard sounds from Mechvibes, https://mechvibes.com, © Hai Nguyen,
// licensed under CC BY 4.0; key samples trimmed/sliced for browser playback).

import { BLUE_PACK_AUDIO_URL, BLUE_PACK_TIMINGS } from './cherrymx-blue-timings';
import { RED_PACK_AUDIO_URL, RED_PACK_TIMINGS } from './cherrymx-red-timings';
import { BROWN_PACK_AUDIO_URL, BROWN_PACK_TIMINGS } from './cherrymx-brown-timings';
import { BLACK_PACK_AUDIO_URL, BLACK_PACK_TIMINGS } from './cherrymx-black-timings';

export type SwitchProfile = 'blue' | 'red' | 'brown' | 'black';
type SampleProfile = SwitchProfile;

function readStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, value);
  } catch {
    // Storage may be unavailable (private mode / blocked cookies); keep in-memory state.
  }
}

interface SamplePack {
  url: string;
  timings: Record<string, [number, number]>;
  buffer: AudioBuffer | null;
  loading: boolean;
  failed: boolean;
}

const SAMPLE_PACKS: Record<SampleProfile, SamplePack> = {
  blue: { url: BLUE_PACK_AUDIO_URL, timings: BLUE_PACK_TIMINGS, buffer: null, loading: false, failed: false },
  red: { url: RED_PACK_AUDIO_URL, timings: RED_PACK_TIMINGS, buffer: null, loading: false, failed: false },
  brown: { url: BROWN_PACK_AUDIO_URL, timings: BROWN_PACK_TIMINGS, buffer: null, loading: false, failed: false },
  black: { url: BLACK_PACK_AUDIO_URL, timings: BLACK_PACK_TIMINGS, buffer: null, loading: false, failed: false },
};

const BLUE_KEY_ALIASES: Record<string, string> = {
  Esc: 'Escape',
  Caps: 'CapsLock',
  Spacebar: 'Space',
  Return: 'Enter',
  Del: 'Delete',
  Ctrl: 'ControlLeft',
  Control: 'ControlLeft',
  Shift: 'ShiftLeft',
  Alt: 'AltLeft',
  Win: 'MetaLeft',
  Meta: 'MetaLeft',
  OS: 'MetaLeft',
  PrtSc: 'PrintScreen',
  Print: 'PrintScreen',
  ScrLk: 'ScrollLock',
  '↑': 'ArrowUp',
  '↓': 'ArrowDown',
  '←': 'ArrowLeft',
  '→': 'ArrowRight',
  '`': 'Backquote',
  '-': 'Minus',
  '=': 'Equal',
  '[': 'BracketLeft',
  ']': 'BracketRight',
  '\\': 'Backslash',
  ';': 'Semicolon',
  "'": 'Quote',
  ',': 'Comma',
  '.': 'Period',
  '/': 'Slash',
};

function resolvePackTiming(timings: Record<string, [number, number]>, key: string): [number, number] | null {
  if (!key) return null;
  if (key === ' ') return timings.Space ?? null;

  const direct = timings[key];
  if (direct) return direct;

  const alias = BLUE_KEY_ALIASES[key];
  if (alias && timings[alias]) return timings[alias];

  const lower = key.toLowerCase();
  if (lower === 'space' || lower === 'spacebar') return timings.Space ?? null;
  if (/^[a-z]$/.test(lower)) return timings[`Key${lower.toUpperCase()}`] ?? null;
  if (/^[0-9]$/.test(lower)) return timings[`Digit${lower}`] ?? null;

  const lowerAlias = BLUE_KEY_ALIASES[lower];
  if (lowerAlias && timings[lowerAlias]) return timings[lowerAlias];

  return null;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.6;
  private lastNonZeroVolume: number = 0.6;
  private currentProfile: SwitchProfile = 'blue';

  constructor() {
    if (typeof window !== 'undefined') {
      const savedMute = readStorage('rkt_sound_muted');
      this.isMuted = savedMute === 'true';

      const savedProfile = readStorage('rkt_switch_profile') as SwitchProfile | null;
      if (savedProfile && ['blue', 'red', 'brown', 'black'].includes(savedProfile)) {
        this.currentProfile = savedProfile;
      }

      const savedVol = readStorage('rkt_sound_volume');
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!Number.isNaN(parsed)) {
          this.volume = Math.max(0, Math.min(1, parsed));
          if (this.volume > 0) {
            this.lastNonZeroVolume = this.volume;
          }
        }
      }

      // Warm up the active sample pack on the first user gesture so it is
      // decoded before the second key press.
      const warmUp = () => {
        this.preloadSamplePack(this.currentProfile);
      };
      window.addEventListener('pointerdown', warmUp, { once: true, capture: true, passive: true });
      window.addEventListener('keydown', warmUp, { once: true, capture: true });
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
        writeStorage('rkt_sound_volume', String(this.volume));
      }
    }
    if (typeof window !== 'undefined') {
      writeStorage('rkt_sound_muted', String(muted));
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
          writeStorage('rkt_sound_muted', 'false');
        }
      }
    }
    if (typeof window !== 'undefined') {
      writeStorage('rkt_sound_volume', String(this.volume));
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
    this.preloadSamplePack(profile);
    if (typeof window !== 'undefined') {
      writeStorage('rkt_switch_profile', profile);
      this.dispatchStateChange();
    }
  }

  public getProfile(): SwitchProfile {
    return this.currentProfile;
  }

  private preloadSamplePack(profile: SampleProfile): void {
    const pack = SAMPLE_PACKS[profile];
    if (pack.buffer || pack.loading || pack.failed) return;
    if (typeof window === 'undefined') return;

    const ctx = this.initContext();
    if (!ctx) return;

    pack.loading = true;
    fetch(pack.url)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .then(
        (data) =>
          new Promise<AudioBuffer>((resolve, reject) => {
            ctx.decodeAudioData(data, resolve, reject);
          })
      )
      .then((buffer) => {
        pack.buffer = buffer;
      })
      .catch(() => {
        pack.failed = true;
      })
      .finally(() => {
        pack.loading = false;
      });
  }

  private playSamplePack(ctx: AudioContext, t: number, profile: SampleProfile, key: string): boolean {
    const pack = SAMPLE_PACKS[profile];
    this.preloadSamplePack(profile);
    if (!pack.buffer) return false;

    const timing = resolvePackTiming(pack.timings, key);
    if (!timing) return false;

    const [startMs, endMs] = timing;
    const offset = startMs / 1000;
    const buffer = pack.buffer;
    if (offset >= buffer.duration) return false;

    const duration = Math.min(Math.max(0.001, (endMs - startMs) / 1000), buffer.duration - offset);
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(this.volume * 0.85, t);
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(t, offset, duration);
    return true;
  }

  public playKeySound(key: string = '', profile?: SwitchProfile): void {
    if (this.isMuted || this.volume <= 0) return;

    const ctx = this.initContext();
    if (!ctx) return;

    const activeProfile = profile || this.currentProfile;
    const now = ctx.currentTime;

    switch (activeProfile) {
      case 'blue':
        this.playSamplePack(ctx, now, 'blue', key);
        break;
      case 'red':
        this.playSamplePack(ctx, now, 'red', key);
        break;
      case 'brown':
        this.playSamplePack(ctx, now, 'brown', key);
        break;
      case 'black':
        this.playSamplePack(ctx, now, 'black', key);
        break;
      default:
        this.playSamplePack(ctx, now, 'blue', key);
    }
  }
}

export const soundEngine = new SoundEngine();
