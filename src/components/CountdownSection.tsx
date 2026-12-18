import { useEffect, useState } from 'react';
import { CalendarHeart, Clock, Eye, Layers, Sparkles } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import {
  getCountdownParts,
  type SpecialDay,
  type UpcomingSpecialDayGroup,
} from '../data/specialDays';

interface CountdownSectionProps {
  upcomingGroups: UpcomingSpecialDayGroup[];
  onOpenCalendar: () => void;
  onPreviewDays: (days: SpecialDay[]) => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function CountdownSection({
  upcomingGroups,
  onOpenCalendar,
  onPreviewDays,
}: CountdownSectionProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (upcomingGroups.length === 0) return null;

  const primaryGroup = upcomingGroups[0];
  const nextGroups = upcomingGroups.slice(1, 4);
  const countdown = getCountdownParts(now, primaryGroup.targetDate);
  const hasMultiplePrimary = primaryGroup.specialDays.length > 1;

  return (
    <section
      className="countdown-section"
      aria-labelledby="countdown-heading"
      data-testid="countdown-section"
    >
      <div className="countdown-card">
        <div className="countdown-card__main">
          <div className="countdown-card__top-meta">
            <span className="countdown-card__kicker">
              <Clock size={14} aria-hidden="true" />
              <span>Yaklaşan Özel Gün Sayacı</span>
            </span>

            <span className="countdown-card__date-pill">
              <CalendarHeart size={13} aria-hidden="true" />
              <span>{primaryGroup.formattedDate}</span>
            </span>

            {hasMultiplePrimary && (
              <span
                className="countdown-card__multi-pill"
                data-testid="countdown-multi-badge"
              >
                <Layers size={13} aria-hidden="true" />
                <span>Aynı Günde {primaryGroup.specialDays.length} Özel Gün</span>
              </span>
            )}
          </div>

          <div className="countdown-card__titles">
            {hasMultiplePrimary ? (
              <>
                <h2 id="countdown-heading" className="countdown-card__title">
                  {primaryGroup.specialDays.map((d) => d.title).join(' & ')}
                </h2>
                <div className="countdown-card__multi-tags">
                  {primaryGroup.specialDays.map((day) => (
                    <span key={day.id} className="countdown-card__multi-tag">
                      <Sparkles size={12} aria-hidden="true" />
                      <span>{day.badge}</span>
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h2 id="countdown-heading" className="countdown-card__title">
                  {primaryGroup.specialDays[0].title}
                </h2>
                <p className="countdown-card__subtitle">
                  {primaryGroup.specialDays[0].flowerName} · {primaryGroup.specialDays[0].badge}
                </p>
              </>
            )}
          </div>

          {/* Canlı Gün / Saat / Dakika / Saniye Geri Sayım */}
          <div
            className="countdown-clock"
            role="timer"
            aria-live="off"
            aria-label={`${countdown.days} gün, ${countdown.hours} saat, ${countdown.minutes} dakika, ${countdown.seconds} saniye kaldı`}
            data-testid="countdown-clock"
          >
            <div className="countdown-unit">
              <span className="countdown-unit__value" data-testid="countdown-days">
                {pad2(countdown.days)}
              </span>
              <span className="countdown-unit__label">Gün</span>
            </div>
            <span className="countdown-sep" aria-hidden="true">
              :
            </span>
            <div className="countdown-unit">
              <span className="countdown-unit__value" data-testid="countdown-hours">
                {pad2(countdown.hours)}
              </span>
              <span className="countdown-unit__label">Saat</span>
            </div>
            <span className="countdown-sep" aria-hidden="true">
              :
            </span>
            <div className="countdown-unit">
              <span className="countdown-unit__value" data-testid="countdown-minutes">
                {pad2(countdown.minutes)}
              </span>
              <span className="countdown-unit__label">Dakika</span>
            </div>
            <span className="countdown-sep" aria-hidden="true">
              :
            </span>
            <div className="countdown-unit">
              <span className="countdown-unit__value" data-testid="countdown-seconds">
                {pad2(countdown.seconds)}
              </span>
              <span className="countdown-unit__label">Saniye</span>
            </div>
          </div>

          <div className="countdown-card__actions">
            {PERSONALIZE.allowPreviews ? (
              <>
                <button
                  type="button"
                  className="countdown-action-btn"
                  onClick={() => onPreviewDays(primaryGroup.specialDays)}
                  data-testid="countdown-preview-primary-btn"
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>{hasMultiplePrimary ? 'İkisini Birlikte Önizle' : 'Özel Günü Önizle'}</span>
                </button>

                <button
                  type="button"
                  className="countdown-action-link"
                  onClick={onOpenCalendar}
                  data-testid="countdown-all-days-btn"
                >
                  Tüm Takvimi Gör
                </button>
              </>
            ) : (
              <button
                type="button"
                className="countdown-action-btn"
                onClick={onOpenCalendar}
                data-testid="countdown-all-days-btn"
              >
                <CalendarHeart size={14} aria-hidden="true" />
                <span>Tüm Özel Günler Takvimi</span>
              </button>
            )}
          </div>
        </div>

        {/* Sıradaki Diğer Özel Günler Şeridi */}
        {nextGroups.length > 0 && (
          <div className="countdown-queue" aria-label="Sıradaki diğer özel günler">
            <span className="countdown-queue__heading">Sıradaki Diğer Günler</span>
            <div className="countdown-queue__list">
              {nextGroups.map((group) => {
                const isMulti = group.specialDays.length > 1;
                return (
                  <button
                    key={group.dateKey}
                    type="button"
                    className="countdown-mini-card"
                    onClick={() =>
                      PERSONALIZE.allowPreviews
                        ? onPreviewDays(group.specialDays)
                        : onOpenCalendar()
                    }
                    data-testid={`upcoming-mini-${group.dateKey}`}
                  >
                    <div className="countdown-mini-card__top">
                      <span className="countdown-mini-card__date">{group.formattedDate}</span>
                      <span className="countdown-mini-card__days">
                        {group.daysUntil} gün kaldı
                      </span>
                    </div>
                    <span className="countdown-mini-card__title">
                      {group.specialDays[0].title}
                    </span>
                    {isMulti ? (
                      <span className="countdown-mini-card__multi">
                        +{group.specialDays.length - 1} özel gün daha aynı tarihte
                      </span>
                    ) : (
                      <span className="countdown-mini-card__flower">
                        {group.specialDays[0].flowerName}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
