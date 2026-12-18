import { useEffect } from 'react';
import { CalendarHeart, Eye, Layers, Lock, RotateCcw, X } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import type { SpecialDay, UpcomingSpecialDayGroup } from '../data/specialDays';

interface SpecialDaysDrawerProps {
  isOpen: boolean;
  groups: UpcomingSpecialDayGroup[];
  previewingIds: string[];
  onClose: () => void;
  onPreviewDays: (days: SpecialDay[]) => void;
  onResetPreview: () => void;
}

export function SpecialDaysDrawer({
  isOpen,
  groups,
  previewingIds,
  onClose,
  onPreviewDays,
  onResetPreview,
}: SpecialDaysDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allowPreviews = PERSONALIZE.allowPreviews;
  const isPreviewing = allowPreviews && previewingIds.length > 0;

  const allDays = groups.flatMap((g) => g.specialDays);
  const sampleBirthday = allDays.find((d) => d.id === 'dogum-gunu');
  const sampleAnniversary = allDays.find((d) => d.id === 'yildonumu');
  const multiPreviewSample =
    sampleBirthday && sampleAnniversary
      ? [sampleBirthday, sampleAnniversary]
      : allDays.slice(0, 2);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="special-days-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-testid="special-days-drawer"
    >
      <div className="drawer-panel">
        <div className="drawer-panel__header">
          <div className="drawer-panel__title-wrap">
            <CalendarHeart size={19} aria-hidden="true" />
            <div>
              <h2 id="special-days-drawer-title" className="drawer-panel__title">
                Özel Günlerimiz
              </h2>
              <p className="drawer-panel__sub">
                Her özel günün sürpriz sözü ve mektubu yalnızca kendi tarihi geldiğinde açılır.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="drawer-panel__close"
            onClick={onClose}
            aria-label="Özel günler penceresini kapat"
          >
            <X size={18} />
          </button>
        </div>

        {isPreviewing && (
          <div className="drawer-reset-bar">
            <span>Şu an bir özel gün önizlemesindesin.</span>
            <button
              type="button"
              className="drawer-reset-bar__btn"
              onClick={() => {
                onResetPreview();
                onClose();
              }}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Bugüne Dön</span>
            </button>
          </div>
        )}

        <div className="drawer-scroll-body">
          {allowPreviews && multiPreviewSample.length >= 2 && (
            <div className="drawer-multi-demo">
              <div className="drawer-multi-demo__info">
                <Layers size={15} aria-hidden="true" />
                <span>Aynı günde birden fazla özel gün görünümünü test et</span>
              </div>
              <button
                type="button"
                className="special-days-item__preview-btn"
                onClick={() => {
                  onPreviewDays(multiPreviewSample);
                  onClose();
                }}
                data-testid="preview-multi-special-demo"
              >
                <Eye size={13} aria-hidden="true" />
                <span>2 Özel Günü Birlikte Önizle</span>
              </button>
            </div>
          )}

          <ul className="special-days-list">
            {groups.map((group) => {
              const isMulti = group.specialDays.length > 1;
              const isToday = group.daysUntil === 0;
              const groupIds = group.specialDays.map((d) => d.id);
              const isGroupPreviewed =
                allowPreviews &&
                previewingIds.length === groupIds.length &&
                groupIds.every((id) => previewingIds.includes(id));

              return (
                <li
                  key={group.dateKey}
                  className={`special-days-item ${isGroupPreviewed ? 'is-previewed' : ''}`}
                >
                  <div className="special-days-item__meta">
                    <span className="special-days-item__date">{group.formattedDate}</span>
                    <div className="special-days-item__badges">
                      {isMulti && (
                        <span className="special-days-item__multi-badge">
                          <Layers size={11} aria-hidden="true" />
                          <span>{group.specialDays.length} Özel Gün</span>
                        </span>
                      )}
                      <span className="special-days-item__countdown">
                        {isToday ? 'Bugün!' : `${group.daysUntil} gün kaldı`}
                      </span>
                    </div>
                  </div>

                  {group.specialDays.map((day, idx) => (
                    <div
                      key={day.id}
                      className={`special-days-subentry ${idx > 0 ? 'special-days-subentry--divider' : ''}`}
                    >
                      <h3 className="special-days-item__title">{day.title}</h3>
                      {allowPreviews || isToday ? (
                        <p className="special-days-item__quote">“{day.quote}”</p>
                      ) : (
                        <p className="special-days-item__sealed">
                          <Lock size={12} aria-hidden="true" />
                          <span>Sürpriz sözü ve mektubu o gün açılacak</span>
                        </p>
                      )}
                      <span className="special-days-item__flower">{day.flowerName}</span>
                    </div>
                  ))}

                  <div className="special-days-item__footer">
                    <span className="special-days-item__flower">
                      {isMulti ? 'Aynı tarihte birlikte kutlanır' : group.specialDays[0].badge}
                    </span>

                    {allowPreviews && (
                      <button
                        type="button"
                        className="special-days-item__preview-btn"
                        onClick={() => {
                          onPreviewDays(group.specialDays);
                          onClose();
                        }}
                        data-testid={`preview-special-${group.specialDays[0].id}`}
                      >
                        <Eye size={13} aria-hidden="true" />
                        <span>
                          {isGroupPreviewed
                            ? 'Önizleniyor'
                            : isMulti
                              ? 'Birlikte Önizle'
                              : 'Ekranda Önizle'}
                        </span>
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
