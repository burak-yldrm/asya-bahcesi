import { PERSONALIZE } from '../config/personalize';

export type SoundscapeId =
  | 'kus-sesli-bahce'
  | 'sabah-ciyi'
  | 'yagmurlu-bahce'
  | 'gece-melodisi'
  | 'ozel-sarki';

export interface SoundscapeOption {
  id: SoundscapeId;
  name: string;
  subtitle: string;
  musicUrl: string;
  defaultBirds: boolean;
  rainMix: number; // 0 = no rain, 0..1 = relative rain ambient level
  birdsMix: number; // relative birds ambient level when birdsEnabled
}

const BIRDS_AMBIENT_URL = './audio/garden-birds.mp3';
const RAIN_AMBIENT_URL = './audio/garden-rain.mp3';

export const SOUNDSCAPES: SoundscapeOption[] = [
  ...(PERSONALIZE.customAudioUrl
    ? [
        {
          id: 'ozel-sarki' as const,
          name: PERSONALIZE.customAudioTitle,
          subtitle: 'Kişisel melodi',
          musicUrl: PERSONALIZE.customAudioUrl,
          defaultBirds: false,
          rainMix: 0,
          birdsMix: 0.34,
        },
      ]
    : []),
  {
    id: 'kus-sesli-bahce',
    name: 'Kuş Sesli Bahçe',
    subtitle: 'Erik Satie · Gymnopédie No. 1 & kuşlar',
    musicUrl: './audio/satie-gymnopedie-1.mp3',
    defaultBirds: true,
    rainMix: 0,
    birdsMix: 0.36,
  },
  {
    id: 'sabah-ciyi',
    name: 'Sabah Çiyi',
    subtitle: 'Claude Debussy · Première Arabesque',
    musicUrl: './audio/debussy-arabesque-1.mp3',
    defaultBirds: true,
    rainMix: 0,
    birdsMix: 0.30,
  },
  {
    id: 'yagmurlu-bahce',
    name: 'Yağmurlu Bahçe',
    subtitle: 'Erik Satie · Piyano & hafif yağmur',
    musicUrl: './audio/satie-gymnopedie-1.mp3',
    defaultBirds: false,
    rainMix: 0.42,
    birdsMix: 0.28,
  },
  {
    id: 'gece-melodisi',
    name: 'Gece Melodisi',
    subtitle: 'Claude Debussy · Clair de Lune',
    musicUrl: './audio/debussy-clair-de-lune.mp3',
    defaultBirds: false,
    rainMix: 0,
    birdsMix: 0.26,
  },
];

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

/**
 * Gerçek akustik piyano kayıtları (Satie, Debussy) ve gerçek doğa kayıtları
 * (bahçe kuşları, hafif yağmur) ile çalışan yumuşak geçişli çok kanallı ses motoru.
 */
class AmbientMusicEngine {
  private musicAudio: HTMLAudioElement | null = null;
  private birdsAudio: HTMLAudioElement | null = null;
  private rainAudio: HTMLAudioElement | null = null;

  private activeMusicUrl: string | null = null;
  private fadeFrames = new Map<HTMLAudioElement, number>();

  private isPlaying = false;
  private volume = 0.6;
  private birdsEnabled = true;
  private currentSoundscape: SoundscapeId = PERSONALIZE.customAudioUrl
    ? 'ozel-sarki'
    : 'kus-sesli-bahce';

  public getSoundscape(): SoundscapeId {
    return this.currentSoundscape;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getVolume(): number {
    return this.volume;
  }

  public getBirdsEnabled(): boolean {
    return this.birdsEnabled;
  }

  private getActiveOption(): SoundscapeOption {
    return SOUNDSCAPES.find((s) => s.id === this.currentSoundscape) ?? SOUNDSCAPES[0];
  }

  private createLoopAudio(url: string): HTMLAudioElement {
    const audio = new Audio(url);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    return audio;
  }

  private cancelFade(audio: HTMLAudioElement): void {
    const existing = this.fadeFrames.get(audio);
    if (existing !== undefined) {
      window.cancelAnimationFrame(existing);
      this.fadeFrames.delete(audio);
    }
  }

  private fadeVolume(
    audio: HTMLAudioElement,
    targetVol: number,
    durationMs: number,
    onDone?: () => void
  ): void {
    this.cancelFade(audio);

    const startVol = audio.volume;
    const clampedTarget = clamp01(targetVol);
    if (durationMs <= 0 || Math.abs(clampedTarget - startVol) < 0.002) {
      audio.volume = clampedTarget;
      onDone?.();
      return;
    }

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve for natural acoustic fade
      const eased = 1 - Math.pow(1 - progress, 2);
      audio.volume = clamp01(startVol + (clampedTarget - startVol) * eased);

      if (progress < 1) {
        const raf = window.requestAnimationFrame(tick);
        this.fadeFrames.set(audio, raf);
      } else {
        this.fadeFrames.delete(audio);
        onDone?.();
      }
    };

    const raf = window.requestAnimationFrame(tick);
    this.fadeFrames.set(audio, raf);
  }

  private ensureAmbientLayers(): void {
    if (typeof window === 'undefined') return;
    if (!this.birdsAudio) {
      this.birdsAudio = this.createLoopAudio(BIRDS_AMBIENT_URL);
    }
    if (!this.rainAudio) {
      this.rainAudio = this.createLoopAudio(RAIN_AMBIENT_URL);
    }
  }

  private async syncLayers(fadeDurationMs: number): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    const option = this.getActiveOption();
    this.ensureAmbientLayers();

    // Music track channel
    if (!this.musicAudio || this.activeMusicUrl !== option.musicUrl) {
      const prevMusic = this.musicAudio;
      if (prevMusic) {
        this.fadeVolume(prevMusic, 0, 500, () => {
          prevMusic.pause();
          prevMusic.currentTime = 0;
        });
      }
      this.musicAudio = this.createLoopAudio(option.musicUrl);
      this.activeMusicUrl = option.musicUrl;
    }

    try {
      await this.musicAudio.play();
    } catch {
      this.isPlaying = false;
      return false;
    }

    this.isPlaying = true;
    this.fadeVolume(this.musicAudio, this.volume * 0.9, fadeDurationMs);

    // Real garden birdsong layer
    if (this.birdsAudio) {
      if (this.birdsEnabled) {
        try {
          if (this.birdsAudio.paused) {
            await this.birdsAudio.play();
          }
          this.fadeVolume(this.birdsAudio, this.volume * option.birdsMix, fadeDurationMs);
        } catch {
          // Graceful fallback if ambient layer cannot autoplay
        }
      } else {
        const birds = this.birdsAudio;
        this.fadeVolume(birds, 0, 500, () => {
          if (!this.birdsEnabled || !this.isPlaying) {
            birds.pause();
          }
        });
      }
    }

    // Real garden rain layer
    if (this.rainAudio) {
      if (option.rainMix > 0) {
        try {
          if (this.rainAudio.paused) {
            await this.rainAudio.play();
          }
          this.fadeVolume(this.rainAudio, this.volume * option.rainMix, fadeDurationMs);
        } catch {
          // Graceful fallback
        }
      } else {
        const rain = this.rainAudio;
        this.fadeVolume(rain, 0, 500, () => {
          if (this.getActiveOption().rainMix === 0 || !this.isPlaying) {
            rain.pause();
          }
        });
      }
    }

    return true;
  }

  public async play(soundscape?: SoundscapeId): Promise<boolean> {
    if (soundscape) {
      this.currentSoundscape = soundscape;
    }
    return this.syncLayers(1600);
  }

  public pause(): void {
    this.isPlaying = false;

    const fadeOutAndPause = (audio: HTMLAudioElement | null) => {
      if (!audio) return;
      this.fadeVolume(audio, 0, 480, () => {
        if (!this.isPlaying) {
          audio.pause();
        }
      });
    };

    fadeOutAndPause(this.musicAudio);
    fadeOutAndPause(this.birdsAudio);
    fadeOutAndPause(this.rainAudio);
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play();
  }

  public setVolume(nextVolume: number): void {
    this.volume = clamp01(nextVolume);
    if (!this.isPlaying) return;

    const option = this.getActiveOption();
    if (this.musicAudio) {
      this.fadeVolume(this.musicAudio, this.volume * 0.9, 120);
    }
    if (this.birdsAudio && this.birdsEnabled) {
      this.fadeVolume(this.birdsAudio, this.volume * option.birdsMix, 120);
    }
    if (this.rainAudio && option.rainMix > 0) {
      this.fadeVolume(this.rainAudio, this.volume * option.rainMix, 120);
    }
  }

  public setBirdsEnabled(enabled: boolean): void {
    this.birdsEnabled = enabled;
    if (!this.isPlaying) return;

    this.ensureAmbientLayers();
    const option = this.getActiveOption();

    if (this.birdsAudio) {
      if (enabled) {
        const birds = this.birdsAudio;
        birds
          .play()
          .then(() => {
            if (this.isPlaying && this.birdsEnabled) {
              this.fadeVolume(birds, this.volume * option.birdsMix, 900);
            }
          })
          .catch(() => {
            // ignore autoplay rejection
          });
      } else {
        const birds = this.birdsAudio;
        this.fadeVolume(birds, 0, 500, () => {
          if (!this.birdsEnabled || !this.isPlaying) {
            birds.pause();
          }
        });
      }
    }
  }

  public async switchSoundscape(next: SoundscapeId): Promise<boolean> {
    this.currentSoundscape = next;
    const option = SOUNDSCAPES.find((s) => s.id === next);
    if (option) {
      this.birdsEnabled = option.defaultBirds;
    }
    if (this.isPlaying) {
      return this.syncLayers(900);
    }
    return false;
  }
}

export const ambientMusicEngine = new AmbientMusicEngine();
