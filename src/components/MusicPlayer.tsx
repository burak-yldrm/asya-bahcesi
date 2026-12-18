import { useEffect, useRef, useState } from 'react';
import { Bird, ChevronUp, Pause, Play, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { SOUNDSCAPES, type SoundscapeId } from '../audio/ambientMusicEngine';

interface MusicPlayerProps {
  isPlaying: boolean;
  volume: number;
  soundscape: SoundscapeId;
  birdsEnabled: boolean;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
  onSelectSoundscape: (id: SoundscapeId) => void;
  onToggleBirds: () => void;
}

export function MusicPlayer({
  isPlaying,
  volume,
  soundscape,
  birdsEnabled,
  onTogglePlay,
  onVolumeChange,
  onSelectSoundscape,
  onToggleBirds,
}: MusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeTrack = SOUNDSCAPES.find((s) => s.id === soundscape) ?? SOUNDSCAPES[0];

  useEffect(() => {
    if (!expanded) return;
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [expanded]);

  const statusText = isPlaying
    ? birdsEnabled
      ? 'Çalıyor · Kuş Sesli'
      : 'Çalıyor'
    : 'Duraklatıldı';

  return (
    <div className="music-dock" ref={containerRef} aria-label="Huzurlu müzik oynatıcı">
      {expanded && (
        <div className="music-popover" role="region" aria-label="Melodi ve ses ayarları">
          <div className="music-popover__header">
            <span className="music-popover__title">Bahçe Melodileri</span>
            <button
              type="button"
              className="music-popover__close"
              onClick={() => setExpanded(false)}
              aria-label="Müzik ayarlarını kapat"
            >
              <ChevronUp size={16} />
            </button>
          </div>

          <div className="music-track-list" role="radiogroup" aria-label="Melodi seçimi">
            {SOUNDSCAPES.map((item) => {
              const selected = item.id === soundscape;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`music-track-item ${selected ? 'is-selected' : ''}`}
                  onClick={() => onSelectSoundscape(item.id)}
                >
                  <span className="music-track-item__name">{item.name}</span>
                  <span className="music-track-item__sub">{item.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Bağımsız Kuş Sesleri Katmanı */}
          <div className="music-layer-toggle">
            <button
              type="button"
              role="switch"
              aria-checked={birdsEnabled}
              className={`music-birds-btn ${birdsEnabled ? 'is-on' : ''}`}
              onClick={onToggleBirds}
              data-testid="birds-toggle-btn"
            >
              <span className="music-birds-btn__left">
                <Bird size={16} aria-hidden="true" />
                <span>Bahçe Kuş Sesleri</span>
              </span>
              <span className="music-birds-btn__pill">{birdsEnabled ? 'Açık' : 'Kapalı'}</span>
            </button>
          </div>

          <div className="music-volume">
            <button
              type="button"
              className="music-volume__mute"
              onClick={() => onVolumeChange(volume > 0 ? 0 : 0.55)}
              aria-label={volume === 0 ? 'Sesi aç' : 'Sesi kapat'}
            >
              {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Müzik ses düzeyi"
              className="music-volume__slider"
            />
            <span className="music-volume__pct">{Math.round(volume * 100)}%</span>
          </div>
        </div>
      )}

      <div className={`music-pill ${isPlaying ? 'is-playing' : ''}`}>
        <button
          type="button"
          className="music-pill__play"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Müziği duraklat' : 'Huzurlu müziği başlat'}
          data-testid="music-toggle-btn"
        >
          {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: 1 }} />}
        </button>

        <button
          type="button"
          className="music-pill__info"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          data-testid="music-expand-btn"
        >
          <span className="music-pill__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="music-pill__text">
            <span className="music-pill__name">{activeTrack.name}</span>
            <span className="music-pill__status">{statusText}</span>
          </span>
          <SlidersHorizontal size={14} className="music-pill__gear" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
