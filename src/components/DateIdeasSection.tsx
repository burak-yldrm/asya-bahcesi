import { useState } from 'react';
import { Bookmark, Clock, Compass, Shuffle, Sparkles } from 'lucide-react';
import {
  DATE_IDEAS,
  DATE_IDEA_VIBES,
  drawRandomDateIdea,
  loadSavedDateIdeaIds,
  toggleSavedDateIdea,
  type DateIdea,
  type DateIdeaVibe,
} from '../data/dateIdeas';

export function DateIdeasSection() {
  const [vibe, setVibe] = useState<DateIdeaVibe>('all');
  const [currentIdea, setCurrentIdea] = useState<DateIdea>(() => DATE_IDEAS[0]);
  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedDateIdeaIds());
  const [flipping, setFlipping] = useState(false);

  const handleDrawIdea = (nextVibe: DateIdeaVibe = vibe) => {
    setFlipping(true);
    window.setTimeout(() => setFlipping(false), 320);
    const picked = drawRandomDateIdea(nextVibe, currentIdea.id);
    setCurrentIdea(picked);
  };

  const handleSelectVibe = (nextVibe: DateIdeaVibe) => {
    setVibe(nextVibe);
    if (nextVibe !== 'all' && currentIdea.vibe !== nextVibe) {
      handleDrawIdea(nextVibe);
    }
  };

  const handleToggleSave = () => {
    const next = toggleSavedDateIdea(currentIdea.id);
    setSavedIds(next);
  };

  const isSaved = savedIds.includes(currentIdea.id);
  const savedIdeas = savedIds
    .map((id) => DATE_IDEAS.find((idea) => idea.id === id))
    .filter((idea): idea is DateIdea => Boolean(idea));

  return (
    <article
      className="jar-card date-ideas-card"
      aria-labelledby="date-ideas-heading"
      data-testid="date-ideas-section"
    >
      <div className="jar-card__header">
        <span className="section-header__kicker">
          <Compass size={13} aria-hidden="true" />
          <span>Randevu Kartları</span>
        </span>
        {savedIdeas.length > 0 && (
          <span className="jar-card__counter" data-testid="saved-date-count">
            {savedIdeas.length} plan kaydedildi
          </span>
        )}
      </div>

      <h2 id="date-ideas-heading" className="jar-card__title">
        Bugün Birlikte Ne Yapalım?
      </h2>
      <p className="jar-card__desc">
        Modumuza uygun bir kategori seç ya da rastgele bir kart çek; sıradaki güzel planımızı
        birlikte belirleyelim.
      </p>

      <div className="journal-cats" role="radiogroup" aria-label="Randevu kategorisi">
        {DATE_IDEA_VIBES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={vibe === item.id}
            className={`journal-cat-pill ${vibe === item.id ? 'is-selected' : ''}`}
            onClick={() => handleSelectVibe(item.id)}
            data-testid={`date-vibe-${item.id}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        key={currentIdea.id}
        className={`date-idea-reveal ${flipping ? 'is-flipping' : ''}`}
        data-testid="date-idea-card"
      >
        <div className="date-idea-reveal__meta">
          <span className="date-idea-reveal__vibe">{currentIdea.vibeLabel}</span>
          <span className="date-idea-reveal__time">
            <Clock size={12} aria-hidden="true" />
            <span>{currentIdea.duration}</span>
          </span>
        </div>

        <h3 className="date-idea-reveal__title" data-testid="date-idea-title">
          {currentIdea.title}
        </h3>
        <p className="date-idea-reveal__desc">{currentIdea.description}</p>

        <div className="date-idea-reveal__touch">
          <Sparkles size={13} aria-hidden="true" />
          <span>{currentIdea.sweetTouch}</span>
        </div>
      </div>

      <div className="date-ideas-actions">
        <button
          type="button"
          className="countdown-action-btn"
          onClick={() => handleDrawIdea()}
          data-testid="draw-date-idea-btn"
        >
          <Shuffle size={14} aria-hidden="true" />
          <span>Yeni Fikir Çek</span>
        </button>

        <button
          type="button"
          className={`date-save-btn ${isSaved ? 'is-saved' : ''}`}
          onClick={handleToggleSave}
          aria-pressed={isSaved}
          data-testid="save-date-idea-btn"
        >
          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>{isSaved ? 'Planlara Eklendi' : 'Bunu Yapalım'}</span>
        </button>
      </div>

      {savedIdeas.length > 0 && (
        <div className="saved-dates-strip" data-testid="saved-dates-list">
          <span className="saved-dates-strip__label">Kaydettiğimiz Planlar</span>
          <div className="saved-dates-strip__chips">
            {savedIdeas.slice(0, 5).map((idea) => (
              <button
                key={idea.id}
                type="button"
                className="saved-dates-chip"
                onClick={() => setCurrentIdea(idea)}
              >
                {idea.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
