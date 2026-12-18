export type WishCategory = 'mutluluk' | 'dilek' | 'sukur' | 'sana-not';

export interface WishNote {
  id: string;
  text: string;
  category: WishCategory;
  createdAt: string; // ISO
}

export const WISH_CATEGORIES: { id: WishCategory; label: string; flower: string }[] = [
  { id: 'mutluluk', label: 'Küçük Mutluluk', flower: 'Papatya' },
  { id: 'dilek', label: 'Dilek', flower: 'Manolya' },
  { id: 'sukur', label: 'Şükür Notu', flower: 'Lavanta' },
  { id: 'sana-not', label: 'Sana Not', flower: 'Şakayık' },
];

const WISH_STORAGE_KEY = 'asya_garden_wish_journal_v1';
const MAX_NOTES = 100;

export function loadWishNotes(storage?: Storage): WishNote[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(WISH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WishNote =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.text === 'string' &&
        typeof item.category === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

export function addWishNote(
  text: string,
  category: WishCategory,
  now: Date = new Date(),
  storage?: Storage
): WishNote[] {
  const trimmed = text.trim();
  if (!trimmed) return loadWishNotes(storage);

  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const existing = loadWishNotes(target);
  const newNote: WishNote = {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    text: trimmed,
    category,
    createdAt: now.toISOString(),
  };

  const next = [newNote, ...existing].slice(0, MAX_NOTES);
  if (target) {
    try {
      target.setItem(WISH_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function deleteWishNote(id: string, storage?: Storage): WishNote[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const next = loadWishNotes(target).filter((n) => n.id !== id);
  if (target) {
    try {
      target.setItem(WISH_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}
