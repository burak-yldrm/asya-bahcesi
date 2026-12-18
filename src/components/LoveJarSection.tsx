import { useState } from 'react';
import { Check, Download, Heart, Shuffle, Sparkles } from 'lucide-react';
import {
  LOVE_REASONS,
  drawNextLoveReason,
  loadDiscoveredReasons,
  loadFavoriteReasons,
  saveDiscoveredReasons,
  saveFavoriteReasons,
  type LoveReason,
} from '../data/loveReasons';
import { downloadBotanicalCardPng } from '../utils/cardImageExporter';
import type { ActiveTheme } from '../utils/themeUtils';

interface LoveJarSectionProps {
  activeTheme: ActiveTheme;
}

export function LoveJarSection({ activeTheme }: LoveJarSectionProps) {
  const [discovered, setDiscovered] = useState<number[]>(() => loadDiscoveredReasons());
  const [favorites, setFavorites] = useState<number[]>(() => loadFavoriteReasons());
  const [currentReason, setCurrentReason] = useState<LoveReason | null>(null);
  const [shaking, setShaking] = useState(false);
  const [savedPng, setSavedPng] = useState(false);

  const handleDraw = () => {
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);

    const next = drawNextLoveReason(currentReason?.id ?? null, discovered);
    setCurrentReason(next);

    if (!discovered.includes(next.id)) {
      const updated = [...discovered, next.id];
      setDiscovered(updated);
      saveDiscoveredReasons(updated);
    }
  };

  const handleToggleFavorite = () => {
    if (!currentReason) return;
    const exists = favorites.includes(currentReason.id);
    const updated = exists
      ? favorites.filter((id) => id !== currentReason.id)
      : [...favorites, currentReason.id];
    setFavorites(updated);
    saveFavoriteReasons(updated);
  };

  const isFav = currentReason ? favorites.includes(currentReason.id) : false;

  return (
    <article className="jar-card" aria-labelledby="love-jar-heading" data-testid="love-jar-section">
      <div className="jar-card__header">
        <span className="section-header__kicker">
          <Heart size={13} aria-hidden="true" />
          <span>Çiçek Kavanozu</span>
        </span>
        <span className="jar-card__counter" data-testid="love-jar-counter">
          {discovered.length} / {LOVE_REASONS.length} keşfedildi
        </span>
      </div>

      <h2 id="love-jar-heading" className="jar-card__title">
        Seni Neden Seviyorum?
      </h2>
      <p className="jar-card__desc">
        Cam kavanoza dokun; senin için katlayıp sakladığım çiçek notlarından biri rastgele açılsın.
      </p>

      <div className="jar-stage">
        <button
          type="button"
          className={`jar-visual-btn ${shaking ? 'is-shaking' : ''}`}
          onClick={handleDraw}
          aria-label="Kavanozdan yeni bir sevgi notu çek"
          data-testid="love-jar-draw-btn"
        >
          <svg
            className="jar-svg"
            viewBox="0 0 140 164"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Cork lid */}
            <rect x="44" y="10" width="52" height="16" rx="5" fill="#C79B5B" fillOpacity="0.65" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
            <rect x="38" y="24" width="64" height="10" rx="5" fill="var(--surface-item)" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.4" />
            {/* Glass body */}
            <path
              d="M42 34H98L108 50C114 59 116 70 116 82V132C116 146 105 154 90 154H50C35 154 24 146 24 132V82C24 70 26 59 32 50L42 34Z"
              fill="var(--surface-icon-circle)"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.6"
            />
            {/* Folded pastel paper notes inside jar */}
            <rect x="36" y="108" width="30" height="16" rx="4" transform="rotate(-12 36 108)" fill="#E2A4AE" fillOpacity="0.72" />
            <rect x="66" y="114" width="32" height="16" rx="4" transform="rotate(9 66 114)" fill="#D9B77B" fillOpacity="0.68" />
            <rect x="48" y="128" width="34" height="15" rx="4" transform="rotate(-4 48 128)" fill="#9EB9A4" fillOpacity="0.66" />
            <rect x="38" y="88" width="28" height="14" rx="4" transform="rotate(14 38 88)" fill="#B5A4CE" fillOpacity="0.65" />
            <rect x="72" y="92" width="28" height="15" rx="4" transform="rotate(-10 72 92)" fill="#E6B8B8" fillOpacity="0.7" />
            <rect x="52" y="72" width="26" height="13" rx="4" transform="rotate(6 52 72)" fill="#D9B77B" fillOpacity="0.55" />
            {/* Glass highlight */}
            <path d="M36 62C33 74 33 110 36 130" stroke="#fff" strokeOpacity="0.38" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <span className="jar-visual-btn__cta">
            <Shuffle size={14} aria-hidden="true" />
            <span>{currentReason ? 'Başka Bir Not Çek' : 'Kavanozdan Not Çek'}</span>
          </span>
        </button>

        <div className="jar-note-slot" aria-live="polite">
          {currentReason ? (
            <div key={currentReason.id} className="jar-note-card" data-testid="love-jar-note">
              <div className="jar-note-card__meta">
                <span className="jar-note-card__flower">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>
                    Not #{currentReason.id} · {currentReason.flower}
                  </span>
                </span>
                <div className="jar-note-card__btns">
                  <button
                    type="button"
                    className="jar-fav-btn"
                    onClick={() => {
                      const ok = downloadBotanicalCardPng({
                        kicker: `Seni Neden Seviyorum? · ${currentReason.flower}`,
                        title: `Sebep #${currentReason.id}`,
                        body: currentReason.text,
                        footerQuote: 'Kalbimin en sakin yerinde hep sen varsın.',
                        theme: activeTheme,
                        filename: `asya-sevgi-notu-${currentReason.id}.png`,
                      });
                      if (ok) {
                        setSavedPng(true);
                        window.setTimeout(() => setSavedPng(false), 2200);
                      }
                    }}
                    aria-label="Bu notu PNG görsel olarak kaydet"
                    title="Görsel olarak kaydet (PNG)"
                    data-testid="download-jar-card-btn"
                  >
                    {savedPng ? <Check size={14} /> : <Download size={14} />}
                  </button>

                  <button
                    type="button"
                    className={`jar-fav-btn ${isFav ? 'is-fav' : ''}`}
                    onClick={handleToggleFavorite}
                    aria-pressed={isFav}
                    aria-label={isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                    data-testid="love-jar-fav-btn"
                  >
                    <Heart size={14} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
              <p className="jar-note-card__text">“{currentReason.text}”</p>
            </div>
          ) : (
            <p className="jar-note-placeholder">
              Kavanozda senin için saklanmış {LOVE_REASONS.length} küçük sebep bekliyor.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
