import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Check, Mail, MailOpen, Sparkles, X } from 'lucide-react';
import { PERSONALIZE } from '../config/personalize';
import {
  OPEN_WHEN_LETTERS,
  loadOpenedLetterIds,
  markLetterOpened,
  type OpenWhenLetter,
} from '../data/openWhenLetters';
import { FloralDivider } from './BotanicalIcons';

export function OpenWhenSection() {
  const [openedIds, setOpenedIds] = useState<string[]>(() => loadOpenedLetterIds());
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);

  useEffect(() => {
    if (!activeLetter) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLetter(null);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [activeLetter]);

  const handleOpenLetter = (letter: OpenWhenLetter) => {
    setActiveLetter(letter);
    const next = markLetterOpened(letter.id);
    setOpenedIds(next);
  };

  return (
    <section
      className="open-when-section"
      aria-labelledby="open-when-heading"
      data-testid="open-when-section"
    >
      <div className="section-header">
        <span className="section-header__kicker">
          <Mail size={14} aria-hidden="true" />
          <span>Mühürlü Mektuplar</span>
        </span>
        <h2 id="open-when-heading" className="section-header__title">
          “Ne Zaman Aç?” Zarfları
        </h2>
        <p className="section-header__desc">
          Bazı anlar için şimdiden sakladığım küçük mektuplar… İhtiyacın olan zarfın mührüne dokun.
        </p>
      </div>

      <div className="envelope-grid">
        {OPEN_WHEN_LETTERS.map((letter) => {
          const isOpened = openedIds.includes(letter.id);
          return (
            <button
              key={letter.id}
              type="button"
              className={`envelope-card ${isOpened ? 'is-opened' : ''}`}
              style={{ '--seal-color': letter.sealColor } as CSSProperties}
              onClick={() => handleOpenLetter(letter)}
              data-testid={`envelope-${letter.id}`}
            >
              <div className="envelope-card__flap" aria-hidden="true" />

              <div className="envelope-card__seal" aria-hidden="true">
                {isOpened ? <MailOpen size={17} /> : <Sparkles size={17} />}
              </div>

              <div className="envelope-card__content">
                <span className="envelope-card__flower">{letter.flowerName}</span>
                <span className="envelope-card__label">{letter.label}</span>
              </div>

              <span className="envelope-card__status">
                {isOpened ? (
                  <>
                    <Check size={12} aria-hidden="true" />
                    <span>Açıldı</span>
                  </>
                ) : (
                  <span>Mühürlü</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Opened Letter Modal (portaled to body so viewport centering is never trapped) */}
      {activeLetter &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveLetter(null);
            }}
            data-testid="letter-modal"
          >
            <article
              className="modal-card modal-card--letter"
              style={{ '--seal-color': activeLetter.sealColor } as CSSProperties}
            >
              <div className="modal-card__header">
                <span className="letter-modal__pill">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{activeLetter.flowerName} Mührü</span>
                </span>
                <button
                  type="button"
                  className="drawer-panel__close"
                  onClick={() => setActiveLetter(null)}
                  aria-label="Mektubu kapat"
                  data-testid="close-letter-btn"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="letter-modal__body">
                <h3 id="letter-modal-title" className="letter-modal__title">
                  {activeLetter.label}
                </h3>
                <p className="letter-modal__opening">“{activeLetter.openingLine}”</p>

                <FloralDivider className="hero-card__divider" />

                <div className="letter-modal__paragraphs">
                  {activeLetter.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <footer className="letter-modal__footer">
                  <p className="letter-modal__closing">{activeLetter.closingNote}</p>
                  <span className="hero-card__signature">
                    — {PERSONALIZE.signatureName}, {PERSONALIZE.partnerName} için
                  </span>
                </footer>
              </div>
            </article>
          </div>,
          document.body
        )}
    </section>
  );
}
