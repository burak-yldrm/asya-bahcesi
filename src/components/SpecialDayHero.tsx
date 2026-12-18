import { useState } from 'react';
import { Layers, RotateCcw, Sparkles } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import type { DailyPoeticNote, SpecialDay } from '../data/specialDays';
import { formatTurkishDate, getTimeOfDayGreeting } from '../utils/dateUtils';
import { FloralDivider } from './BotanicalIcons';

interface SpecialDayHeroProps {
  today: Date;
  activeSpecialDays: SpecialDay[];
  isPreviewingSpecialDay: boolean;
  dailyNote: DailyPoeticNote;
  onExitPreview: () => void;
}

export function SpecialDayHero({
  today,
  activeSpecialDays,
  isPreviewingSpecialDay,
  dailyNote,
  onExitPreview,
}: SpecialDayHeroProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showAllTogether, setShowAllTogether] = useState(false);

  const timeGreeting = getTimeOfDayGreeting(today);
  const formattedDate = formatTurkishDate(today);

  if (activeSpecialDays.length > 0) {
    const safeIndex = selectedIndex < activeSpecialDays.length ? selectedIndex : 0;
    const isMulti = activeSpecialDays.length > 1;
    const currentDay = activeSpecialDays[safeIndex];
    const displayedDays = isMulti && showAllTogether ? activeSpecialDays : [currentDay];

    return (
      <section
        className={`hero-card hero-card--special hero-card--tone-${currentDay.accentTone}`}
        aria-labelledby="special-day-heading"
        data-testid="special-day-hero"
      >
        {isPreviewingSpecialDay && (
          <div className="preview-banner">
            <span>
              <strong>Önizleme Modu:</strong>{' '}
              {isMulti
                ? `Aynı güne denk gelen ${activeSpecialDays.length} özel gün birlikte önizleniyor.`
                : 'Bu ekran gerçek tarihte otomatik açılır.'}
            </span>
            <button
              type="button"
              className="preview-banner__btn"
              onClick={onExitPreview}
              data-testid="exit-preview-btn"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Bugüne Dön</span>
            </button>
          </div>
        )}

        {isMulti && (
          <div className="multi-special-bar" data-testid="multi-special-bar">
            <div className="multi-special-bar__header">
              <span className="multi-special-bar__pill">
                <Layers size={14} aria-hidden="true" />
                <span>Bugün {activeSpecialDays.length} Özel Gün Bir Arada!</span>
              </span>
              <button
                type="button"
                className="multi-special-bar__toggle"
                onClick={() => setShowAllTogether((prev) => !prev)}
                data-testid="toggle-all-special-days-btn"
              >
                {showAllTogether ? 'Tek Tek Göster' : 'Hepsini Alt Alta Gör'}
              </button>
            </div>

            {!showAllTogether && (
              <div
                className="multi-special-tabs"
                role="tablist"
                aria-label="Bugünün özel günleri"
              >
                {activeSpecialDays.map((day, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`multi-special-tab ${active ? 'is-active' : ''}`}
                      onClick={() => setSelectedIndex(idx)}
                      data-testid={`special-tab-${day.id}`}
                    >
                      <span className="multi-special-tab__num">{idx + 1}</span>
                      <span>{day.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="special-day-stack">
          {displayedDays.map((day, idx) => (
            <div
              key={day.id}
              className={`hero-card__inner ${idx > 0 ? 'hero-card__inner--stacked' : ''}`}
              data-testid={`special-day-panel-${day.id}`}
            >
              <div className="hero-card__badge hero-card__badge--special">
                <Sparkles size={14} aria-hidden="true" />
                <span>{day.badge}</span>
              </div>

              {idx === 0 ? (
                <h1 id="special-day-heading" className="hero-card__title hero-card__title--special">
                  {day.title}
                </h1>
              ) : (
                <h2 className="hero-card__title hero-card__title--special">{day.title}</h2>
              )}

              <blockquote className="hero-card__quote hero-card__quote--special">
                “{day.quote}”
              </blockquote>

              <FloralDivider className="hero-card__divider" />

              <p className="hero-card__letter">{day.letter}</p>

              <div className="hero-card__special-footer">
                <span className="hero-card__flower-tag">
                  Günün Çiçeği: <strong>{day.flowerName}</strong>
                </span>
                <span className="hero-card__signature">
                  — {PERSONALIZE.signatureName}, {PERSONALIZE.partnerName} için
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="hero-card" aria-labelledby="daily-greeting-heading" data-testid="daily-hero">
      <div className="hero-card__inner">
        <div className="hero-card__meta-row">
          <span className="hero-card__date">{formattedDate}</span>
          <span className="hero-card__dot" aria-hidden="true">
            •
          </span>
          <span className="hero-card__flower-chip">{dailyNote.flower}</span>
        </div>

        <h1 id="daily-greeting-heading" className="hero-card__title">
          {timeGreeting.greeting}, <em>{PERSONALIZE.partnerName}</em>
        </h1>
        <p className="hero-card__subtitle">{timeGreeting.subtitle}</p>

        <FloralDivider className="hero-card__divider" />

        <figure className="daily-quote">
          <blockquote className="daily-quote__text">“{dailyNote.quote}”</blockquote>
          <figcaption className="daily-quote__caption">
            <span>Bugünün çiçeği {dailyNote.flower}</span>
            <span aria-hidden="true">·</span>
            <span>{dailyNote.meaning}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
