import { useState, type FormEvent } from 'react';
import { BookHeart, Plus, Shuffle, Sparkles, Trash2 } from 'lucide-react';
import { formatTurkishDate } from '../utils/dateUtils';
import {
  WISH_CATEGORIES,
  addWishNote,
  deleteWishNote,
  loadWishNotes,
  type WishCategory,
  type WishNote,
} from '../utils/wishStorage';

export function WishJournalSection() {
  const [notes, setNotes] = useState<WishNote[]>(() => loadWishNotes());
  const [text, setText] = useState('');
  const [category, setCategory] = useState<WishCategory>('mutluluk');
  const [spotlightNote, setSpotlightNote] = useState<WishNote | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const next = addWishNote(text, category);
    setNotes(next);
    setText('');
    setSpotlightNote(null);
  };

  const handleDelete = (id: string) => {
    const next = deleteWishNote(id);
    setNotes(next);
    if (spotlightNote?.id === id) {
      setSpotlightNote(null);
    }
  };

  const handleRecallRandom = () => {
    if (notes.length === 0) return;
    const pool = notes.length > 1 ? notes.filter((n) => n.id !== spotlightNote?.id) : notes;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setSpotlightNote(picked);
  };

  const getCategoryMeta = (catId: WishCategory) =>
    WISH_CATEGORIES.find((c) => c.id === catId) ?? WISH_CATEGORIES[0];

  return (
    <article
      className="journal-card"
      aria-labelledby="wish-journal-heading"
      data-testid="wish-journal-section"
    >
      <div className="jar-card__header">
        <span className="section-header__kicker">
          <BookHeart size={13} aria-hidden="true" />
          <span>Sana Özel Defter</span>
        </span>
        {notes.length > 0 && (
          <button
            type="button"
            className="journal-recall-btn"
            onClick={handleRecallRandom}
            data-testid="wish-recall-btn"
          >
            <Shuffle size={12} aria-hidden="true" />
            <span>Rastgele Hatırla</span>
          </button>
        )}
      </div>

      <h2 id="wish-journal-heading" className="jar-card__title">
        Küçük Mutluluklar & Dilekler
      </h2>
      <p className="jar-card__desc">
        Seni gülümseten bir anı, bir dileğini ya da aklından geçen minik bir notu buraya bırak;
        sadece bu cihazda sana özel saklanır.
      </p>

      <form className="journal-form" onSubmit={handleSubmit}>
        <div className="journal-cats" role="radiogroup" aria-label="Not kategorisi">
          {WISH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="radio"
              aria-checked={category === cat.id}
              className={`journal-cat-pill ${category === cat.id ? 'is-selected' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <textarea
          className="journal-textarea"
          rows={3}
          maxLength={280}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Bugün kalbini ısıtan küçük bir şey veya güzel bir dilek yaz..."
          aria-label="Küçük mutluluk veya dilek notu"
          data-testid="wish-textarea"
        />

        <div className="journal-form__footer">
          <span className="journal-char-count">{text.length} / 280</span>
          <button
            type="submit"
            className="countdown-action-btn"
            disabled={!text.trim()}
            data-testid="wish-submit-btn"
          >
            <Plus size={14} aria-hidden="true" />
            <span>Bahçeye Ekle</span>
          </button>
        </div>
      </form>

      {spotlightNote && (
        <div className="journal-spotlight" data-testid="wish-spotlight">
          <span className="journal-spotlight__tag">
            <Sparkles size={12} aria-hidden="true" />
            <span>Geçmişten Bir Hatırlatma · {getCategoryMeta(spotlightNote.category).label}</span>
          </span>
          <p className="journal-spotlight__text">“{spotlightNote.text}”</p>
        </div>
      )}

      {notes.length > 0 ? (
        <ul className="journal-list" data-testid="wish-list">
          {notes.slice(0, 6).map((note) => {
            const cat = getCategoryMeta(note.category);
            return (
              <li key={note.id} className="journal-item">
                <div className="journal-item__top">
                  <span className="journal-item__cat">
                    {cat.label} · {cat.flower}
                  </span>
                  <div className="journal-item__right">
                    <span className="journal-item__date">
                      {formatTurkishDate(new Date(note.createdAt)).split(',')[0]}
                    </span>
                    <button
                      type="button"
                      className="journal-item__del"
                      onClick={() => handleDelete(note.id)}
                      aria-label="Notu sil"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <p className="journal-item__text">{note.text}</p>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="jar-note-placeholder">
          Henüz not eklenmedi; ilk küçük mutluluğunu ya da dileğini yukarıya yazabilirsin.
        </p>
      )}
    </article>
  );
}
