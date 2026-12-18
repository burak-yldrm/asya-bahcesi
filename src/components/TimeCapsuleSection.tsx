import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  CalendarClock,
  Eye,
  Hourglass,
  Lock,
  Plus,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import { getCountdownParts } from '../data/specialDays';
import {
  DEFAULT_TIME_CAPSULE,
  addUserCapsule,
  getCapsuleUnlockDate,
  isCapsuleUnlocked,
  loadUserCapsules,
  type TimeCapsule,
} from '../data/timeCapsule';
import { formatTurkishDate } from '../utils/dateUtils';
import { parseLocalIsoDate } from '../utils/relationshipUtils';
import { FloralDivider } from './BotanicalIcons';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function TimeCapsuleSection() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [userCapsules, setUserCapsules] = useState<TimeCapsule[]>(() => loadUserCapsules());
  const [activeCapsuleId, setActiveCapsuleId] = useState<string>(DEFAULT_TIME_CAPSULE.id);
  const [openedModal, setOpenedModal] = useState<{ capsule: TimeCapsule; isPreview: boolean } | null>(
    null
  );

  // New user capsule creator
  const [showCreator, setShowCreator] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUnlockDate, setNewUnlockDate] = useState(() => {
    const future = new Date();
    future.setMonth(future.getMonth() + 6);
    const y = future.getFullYear();
    const m = String(future.getMonth() + 1).padStart(2, '0');
    const d = String(future.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!openedModal) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenedModal(null);
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [openedModal]);

  const allCapsules = [DEFAULT_TIME_CAPSULE, ...userCapsules];
  const currentCapsule =
    allCapsules.find((c) => c.id === activeCapsuleId) ?? DEFAULT_TIME_CAPSULE;

  const unlocked = isCapsuleUnlocked(currentCapsule, now);
  const unlockDateObj = getCapsuleUnlockDate(currentCapsule);
  const countdown = getCountdownParts(now, unlockDateObj);

  const handleCreateCapsule = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim() || !newUnlockDate) return;
    const nextList = addUserCapsule(
      { title: newTitle, unlockDate: newUnlockDate, message: newMessage },
      now
    );
    setUserCapsules(nextList);
    if (nextList[0]) {
      setActiveCapsuleId(nextList[0].id);
    }
    setNewTitle('');
    setNewMessage('');
    setShowCreator(false);
  };

  return (
    <article
      className="journal-card capsule-card"
      aria-labelledby="time-capsule-heading"
      data-testid="time-capsule-section"
    >
      <div className="jar-card__header">
        <span className="section-header__kicker">
          <Hourglass size={13} aria-hidden="true" />
          <span>Zaman Kapsülü</span>
        </span>

        <button
          type="button"
          className="journal-recall-btn"
          onClick={() => setShowCreator((prev) => !prev)}
          data-testid="toggle-capsule-creator-btn"
        >
          <Plus size={12} aria-hidden="true" />
          <span>{showCreator ? 'Kapat' : 'Yeni Kapsül Mühürle'}</span>
        </button>
      </div>

      <h2 id="time-capsule-heading" className="jar-card__title">
        Geleceğe Tarih Kilitli Mektup
      </h2>
      <p className="jar-card__desc">
        Belirlenen tarih gelene kadar mühürlü kalan, günü geldiğinde kendiliğinden açılan özel bir
        zaman kapsülü.
      </p>

      {allCapsules.length > 1 && (
        <div className="journal-cats" role="tablist" aria-label="Zaman kapsülleri">
          {allCapsules.map((cap) => (
            <button
              key={cap.id}
              type="button"
              role="tab"
              aria-selected={cap.id === currentCapsule.id}
              className={`journal-cat-pill ${cap.id === currentCapsule.id ? 'is-selected' : ''}`}
              onClick={() => setActiveCapsuleId(cap.id)}
            >
              {cap.title}
            </button>
          ))}
        </div>
      )}

      {showCreator ? (
        <form
          className="journal-form capsule-creator-form"
          onSubmit={handleCreateCapsule}
          data-testid="capsule-creator-form"
        >
          <input
            type="text"
            className="capsule-input"
            maxLength={70}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Kapsül başlığı (örn. 1 Yıl Sonraki Bize)"
            aria-label="Kapsül başlığı"
            data-testid="capsule-title-input"
          />
          <label className="capsule-date-label">
            <span>Açılış Tarihi</span>
            <input
              type="date"
              className="capsule-input"
              value={newUnlockDate}
              onChange={(e) => setNewUnlockDate(e.target.value)}
              data-testid="capsule-date-input"
            />
          </label>
          <textarea
            className="journal-textarea"
            rows={3}
            maxLength={600}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Gelecekteki güne saklamak istediğin mektubu yaz..."
            aria-label="Kapsül mektubu"
            data-testid="capsule-message-input"
          />
          <div className="journal-form__footer">
            <span className="journal-char-count">Tarih gelene kadar kilitli kalır</span>
            <button
              type="submit"
              className="countdown-action-btn"
              disabled={!newTitle.trim() || !newMessage.trim()}
              data-testid="capsule-seal-submit-btn"
            >
              <Lock size={13} aria-hidden="true" />
              <span>Kapsülü Mühürle</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="capsule-vault" data-testid="capsule-vault">
          <div className="capsule-vault__top">
            <span className={`capsule-status-pill ${unlocked ? 'is-unlocked' : ''}`}>
              {unlocked ? <Unlock size={13} aria-hidden="true" /> : <Lock size={13} aria-hidden="true" />}
              <span>{unlocked ? 'Mühür Açıldı!' : 'Tarih Kilitli'}</span>
            </span>
            <span className="capsule-vault__date">
              <CalendarClock size={13} aria-hidden="true" />
              <span>Açılış: {formatTurkishDate(unlockDateObj).split(',')[0]}</span>
            </span>
          </div>

          <h3 className="capsule-vault__title">{currentCapsule.title}</h3>
          <p className="capsule-vault__teaser">{currentCapsule.teaser}</p>

          {!unlocked && (
            <div className="capsule-mini-clock" data-testid="capsule-countdown">
              <div className="capsule-mini-unit">
                <strong>{countdown.days}</strong>
                <span>Gün</span>
              </div>
              <div className="capsule-mini-unit">
                <strong>{pad2(countdown.hours)}</strong>
                <span>Saat</span>
              </div>
              <div className="capsule-mini-unit">
                <strong>{pad2(countdown.minutes)}</strong>
                <span>Dk</span>
              </div>
              <div className="capsule-mini-unit">
                <strong>{pad2(countdown.seconds)}</strong>
                <span>Sn</span>
              </div>
            </div>
          )}

          <div className="capsule-vault__actions">
            {unlocked ? (
              <button
                type="button"
                className="btn-botanical-primary"
                onClick={() => setOpenedModal({ capsule: currentCapsule, isPreview: false })}
                data-testid="open-capsule-btn"
              >
                <Unlock size={15} aria-hidden="true" />
                <span>Zaman Kapsülünü Aç</span>
              </button>
            ) : PERSONALIZE.allowPreviews ? (
              <button
                type="button"
                className="countdown-action-btn"
                onClick={() => setOpenedModal({ capsule: currentCapsule, isPreview: true })}
                data-testid="preview-capsule-btn"
              >
                <Eye size={14} aria-hidden="true" />
                <span>Açılış Önizlemesi</span>
              </button>
            ) : (
              <span className="capsule-locked-pill" data-testid="capsule-sealed-pill">
                <Lock size={13} aria-hidden="true" />
                <span>{formatTurkishDate(unlockDateObj).split(',')[0]} tarihinde açılacak</span>
              </span>
            )}
            <span className="capsule-vault__sealed">
              Mühürlendi: {formatTurkishDate(parseLocalIsoDate(currentCapsule.sealedDate)).split(',')[0]}
            </span>
          </div>
        </div>
      )}

      {/* Portaled Time Capsule Letter Modal */}
      {openedModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="capsule-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpenedModal(null);
            }}
            data-testid="capsule-modal"
          >
            <article className="modal-card modal-card--letter">
              <div className="modal-card__header">
                <span className="letter-modal__pill">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>
                    {openedModal.isPreview
                      ? `Zaman Kapsülü Önizleme · Açılış ${formatTurkishDate(getCapsuleUnlockDate(openedModal.capsule)).split(',')[0]}`
                      : `${openedModal.capsule.flowerName} · Açıldı`}
                  </span>
                </span>
                <button
                  type="button"
                  className="drawer-panel__close"
                  onClick={() => setOpenedModal(null)}
                  aria-label="Zaman kapsülünü kapat"
                  data-testid="close-capsule-modal-btn"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="letter-modal__body">
                <h3 id="capsule-modal-title" className="letter-modal__title">
                  {openedModal.capsule.title}
                </h3>
                <p className="letter-modal__opening">
                  “Mühürlenme Tarihi:{' '}
                  {formatTurkishDate(parseLocalIsoDate(openedModal.capsule.sealedDate)).split(',')[0]}”
                </p>

                <FloralDivider className="hero-card__divider" />

                <div className="letter-modal__paragraphs">
                  {openedModal.capsule.letter.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <footer className="letter-modal__footer">
                  <p className="letter-modal__closing">{openedModal.capsule.closing}</p>
                  <span className="hero-card__signature">
                    — {PERSONALIZE.signatureName}, {PERSONALIZE.partnerName} için
                  </span>
                </footer>
              </div>
            </article>
          </div>,
          document.body
        )}
    </article>
  );
}
