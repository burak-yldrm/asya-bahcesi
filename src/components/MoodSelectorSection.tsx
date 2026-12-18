import { useRef, useState, type CSSProperties } from 'react';
import { Check, Download, Flower2, RefreshCw, Sparkles, Wind } from 'lucide-react';
import {
  MOODS,
  getDailyCardForMood,
  getMoodById,
  type MoodDefinition,
  type MoodId,
} from '../data/moodCards';
import { downloadBotanicalCardPng } from '../utils/cardImageExporter';
import type { MoodEntry } from '../utils/moodStorage';
import { formatTurkishDate, toDateKey } from '../utils/dateUtils';
import type { ActiveTheme } from '../utils/themeUtils';
import { BotanicalFlowerIcon } from './BotanicalIcons';

interface MoodSelectorSectionProps {
  today: Date;
  activeTheme: ActiveTheme;
  selectedMoodId: MoodId | null;
  moodHistory: MoodEntry[];
  onSelectMood: (moodId: MoodId) => void;
  onOpenBreathing: () => void;
}

export function MoodSelectorSection({
  today,
  activeTheme,
  selectedMoodId,
  moodHistory,
  onSelectMood,
  onOpenBreathing,
}: MoodSelectorSectionProps) {
  const revealedCardRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  const selectedMood: MoodDefinition | null = selectedMoodId ? getMoodById(selectedMoodId) : null;
  const dailyResult = selectedMood ? getDailyCardForMood(selectedMood.id, today) : null;

  const handleCardClick = (moodId: MoodId) => {
    onSelectMood(moodId);
    window.setTimeout(() => {
      revealedCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 90);
  };

  const handleChangeMoodFocus = () => {
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const recentEntries = moodHistory.slice(0, 7);

  return (
    <section className="mood-section" aria-labelledby="mood-section-heading">
      <div className="section-header">
        <span className="section-header__kicker">
          <Flower2 size={14} aria-hidden="true" />
          <span>Günlük Ruh Hali Kartları</span>
        </span>
        <h2 id="mood-section-heading" className="section-header__title">
          Bugün kalbin nasıl hissediyor?
        </h2>
        <p className="section-header__desc">
          Ruh haline en yakın çiçeğe dokun; bugün için sana özel açılan kartı keşfet. Kartlar her
          yeni günde kendiliğinden yenilenir.
        </p>
      </div>

      {/* 8 Botanik Ruh Hali Kartı */}
      <div
        ref={gridRef}
        className="mood-grid"
        role="radiogroup"
        aria-label="Bugünkü ruh halini seç"
      >
        {MOODS.map((mood) => {
          const isSelected = mood.id === selectedMoodId;
          return (
            <button
              key={mood.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`mood-tile ${isSelected ? 'is-selected' : ''}`}
              style={
                {
                  '--mood-accent': mood.accentColor,
                  '--mood-bg': mood.softBg,
                  '--mood-border': mood.borderTint,
                } as CSSProperties
              }
              onClick={() => handleCardClick(mood.id)}
              data-testid={`mood-card-${mood.id}`}
            >
              {isSelected && (
                <span className="mood-tile__check" aria-label="Seçili">
                  <Check size={12} strokeWidth={2.6} />
                </span>
              )}

              <span className="mood-tile__icon">
                <BotanicalFlowerIcon moodId={mood.id} size={38} />
              </span>

              <span className="mood-tile__label">{mood.label}</span>
              <span className="mood-tile__desc">{mood.shortDesc}</span>
              <span className="mood-tile__flower">{mood.flowerName}</span>
            </button>
          );
        })}
      </div>

      {/* Seçilen Ruh Halinin Bugünkü Kartı */}
      <div ref={revealedCardRef} aria-live="polite" className="revealed-slot">
        {selectedMood && dailyResult ? (
          <article
            key={selectedMood.id}
            className="keepsake-card"
            style={
              {
                '--mood-accent': selectedMood.accentColor,
                '--mood-bg': selectedMood.softBg,
                '--mood-border': selectedMood.borderTint,
              } as CSSProperties
            }
            data-testid="daily-mood-keepsake"
          >
            <div className="keepsake-card__top">
              <div className="keepsake-card__identity">
                <span className="keepsake-card__emblem">
                  <BotanicalFlowerIcon moodId={selectedMood.id} size={30} />
                </span>
                <div>
                  <span className="keepsake-card__mood-tag">
                    {selectedMood.label} · {selectedMood.flowerName}
                  </span>
                  <span className="keepsake-card__date-meta">
                    {formatTurkishDate(today)} · Bugünün Kartı ({dailyResult.cardNumber}/
                    {dailyResult.totalCards})
                  </span>
                </div>
              </div>

              <div className="keepsake-card__actions">
                <button
                  type="button"
                  className="keepsake-card__switch"
                  onClick={() => {
                    const ok = downloadBotanicalCardPng({
                      kicker: `${selectedMood.label} · ${selectedMood.flowerName}`,
                      title: dailyResult.card.title,
                      body: dailyResult.card.message,
                      footerQuote: dailyResult.card.affirmation,
                      dateLabel: formatTurkishDate(today),
                      accentHex: selectedMood.accentColor,
                      theme: activeTheme,
                      filename: `asya-ruh-hali-${selectedMood.id}-${toDateKey(today)}.png`,
                    });
                    if (ok) {
                      setSavedToast(true);
                      window.setTimeout(() => setSavedToast(false), 2200);
                    }
                  }}
                  data-testid="download-mood-card-btn"
                >
                  {savedToast ? <Check size={13} aria-hidden="true" /> : <Download size={13} aria-hidden="true" />}
                  <span>{savedToast ? 'Kaydedildi' : 'Görsel Kaydet'}</span>
                </button>

                <button
                  type="button"
                  className="keepsake-card__switch"
                  onClick={handleChangeMoodFocus}
                >
                  <RefreshCw size={13} aria-hidden="true" />
                  <span>Değiştir</span>
                </button>
              </div>
            </div>

            <div className="keepsake-card__body">
              <h3 className="keepsake-card__title">{dailyResult.card.title}</h3>
              <p className="keepsake-card__message">{dailyResult.card.message}</p>

              <div className="keepsake-card__ritual">
                <span className="keepsake-card__ritual-label">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Bugün İçin Küçük Bir Öneri</span>
                </span>
                <p className="keepsake-card__ritual-text">{dailyResult.card.ritual}</p>
                <button
                  type="button"
                  className="keepsake-breath-btn"
                  onClick={onOpenBreathing}
                  data-testid="keepsake-breathing-btn"
                >
                  <Wind size={14} aria-hidden="true" />
                  <span>1 Dakikalık Çiçek Nefesi Başlat</span>
                </button>
              </div>
            </div>

            <footer className="keepsake-card__footer">
              <p className="keepsake-card__affirmation">“{dailyResult.card.affirmation}”</p>
              <span className="keepsake-card__symbol">
                {selectedMood.flowerName}: {selectedMood.flowerMeaning}
              </span>
            </footer>
          </article>
        ) : (
          <div className="keepsake-placeholder" data-testid="keepsake-placeholder">
            <Flower2 size={22} aria-hidden="true" />
            <p>
              Yukarıdaki çiçeklerden birine dokunduğunda, bugüne özel yazılmış ruh hali kartın burada
              açılacak.
            </p>
          </div>
        )}
      </div>

      {/* Son Günlerin Çiçek Bahçesi */}
      {recentEntries.length > 0 && (
        <aside className="mood-garden" aria-label="Son günlerin ruh hali bahçesi">
          <div className="mood-garden__header">
            <h3 className="mood-garden__title">Çiçek Günlüğün</h3>
            <span className="mood-garden__hint">Son seçtiğin ruh halleri</span>
          </div>
          <div className="mood-garden__list">
            {recentEntries.map((entry) => {
              const mood = getMoodById(entry.moodId);
              const [, m, d] = entry.dateKey.split('-');
              return (
                <button
                  key={entry.dateKey}
                  type="button"
                  className="mood-garden__chip"
                  style={{ '--mood-accent': mood.accentColor } as CSSProperties}
                  onClick={() => handleCardClick(mood.id)}
                  title={`${entry.dateKey} — ${mood.label}`}
                >
                  <BotanicalFlowerIcon moodId={mood.id} size={20} />
                  <span className="mood-garden__chip-label">{mood.label}</span>
                  <span className="mood-garden__chip-date">
                    {d}.{m}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      )}
    </section>
  );
}
