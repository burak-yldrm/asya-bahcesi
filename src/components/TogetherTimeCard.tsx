import { useEffect, useState } from 'react';
import { Heart, Wind } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import { formatTurkishDate } from '../utils/dateUtils';
import { getRelationshipDuration, parseLocalIsoDate } from '../utils/relationshipUtils';

interface TogetherTimeCardProps {
  onOpenBreathing: () => void;
}

export function TogetherTimeCard({ onOpenBreathing }: TogetherTimeCardProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const duration = getRelationshipDuration(PERSONALIZE.relationshipStartDate, now);
  const startDate = parseLocalIsoDate(PERSONALIZE.relationshipStartDate);

  return (
    <section
      className="together-section"
      aria-labelledby="together-heading"
      data-testid="together-section"
    >
      <div className="together-card">
        <div className="together-card__left">
          <span className="together-card__kicker">
            <Heart size={13} aria-hidden="true" />
            <span>Birlikte Geçen Zaman</span>
          </span>
          <h2 id="together-heading" className="together-card__title">
            {duration.totalDays.toLocaleString('tr-TR')} gündür aynı hikâyedeyiz
          </h2>
          <p className="together-card__since">
            Başlangıç: {formatTurkishDate(startDate)}
          </p>
        </div>

        <div className="together-card__metrics" aria-label="Birlikte geçen süre">
          <div className="together-metric">
            <span className="together-metric__val" data-testid="together-years">
              {duration.years}
            </span>
            <span className="together-metric__lbl">Yıl</span>
          </div>
          <div className="together-metric">
            <span className="together-metric__val" data-testid="together-months">
              {duration.months}
            </span>
            <span className="together-metric__lbl">Ay</span>
          </div>
          <div className="together-metric">
            <span className="together-metric__val" data-testid="together-days">
              {duration.days}
            </span>
            <span className="together-metric__lbl">Gün</span>
          </div>
          <div className="together-metric">
            <span className="together-metric__val" data-testid="together-hours">
              {duration.hours}
            </span>
            <span className="together-metric__lbl">Saat</span>
          </div>
        </div>

        <div className="together-card__cta">
          <button
            type="button"
            className="breath-launch-pill"
            onClick={onOpenBreathing}
            data-testid="open-breathing-btn"
          >
            <Wind size={15} aria-hidden="true" />
            <span>1 Dk Çiçek Nefesi</span>
          </button>
        </div>
      </div>
    </section>
  );
}
