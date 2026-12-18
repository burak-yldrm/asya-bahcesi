import type { MoodId } from '../data/moodCards';
import { toDateKey } from './dateUtils';

export interface MoodEntry {
  dateKey: string; // YYYY-MM-DD
  moodId: MoodId;
  selectedAt: string; // ISO timestamp
}

const STORAGE_KEY = 'asya_garden_mood_history_v1';
const MAX_HISTORY_ENTRIES = 30;

export function loadMoodHistory(storage?: Storage): MoodEntry[] {
  const targetStorage = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!targetStorage) return [];

  try {
    const raw = targetStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is MoodEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.dateKey === 'string' &&
        typeof item.moodId === 'string'
    );
  } catch {
    return [];
  }
}

export function getMoodForDate(date: Date, storage?: Storage): MoodId | null {
  const key = toDateKey(date);
  const history = loadMoodHistory(storage);
  const found = history.find((entry) => entry.dateKey === key);
  return found ? found.moodId : null;
}

export function saveMoodForDate(date: Date, moodId: MoodId, storage?: Storage): MoodEntry[] {
  const targetStorage = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const key = toDateKey(date);
  const existing = loadMoodHistory(targetStorage).filter((entry) => entry.dateKey !== key);
  const next: MoodEntry[] = [
    { dateKey: key, moodId, selectedAt: date.toISOString() },
    ...existing,
  ]
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
    .slice(0, MAX_HISTORY_ENTRIES);

  if (targetStorage) {
    try {
      targetStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage full or disabled; gracefully ignore
    }
  }

  return next;
}
