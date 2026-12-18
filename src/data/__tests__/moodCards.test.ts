import { describe, expect, it } from 'vitest';
import { MOODS, getDailyCardForMood } from '../moodCards';
import { getMoodForDate, loadMoodHistory, saveMoodForDate } from '../../utils/moodStorage';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => Array.from(map.keys())[index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('moodCards daily rotation & persistence', () => {
  it('defines 8 botanical moods with rich daily card pools', () => {
    expect(MOODS.length).toBe(8);
    for (const mood of MOODS) {
      expect(mood.cards.length).toBeGreaterThanOrEqual(7);
      for (const card of mood.cards) {
        expect(card.title.trim().length).toBeGreaterThan(3);
        expect(card.message.trim().length).toBeGreaterThan(20);
        expect(card.ritual.trim().length).toBeGreaterThan(10);
        expect(card.affirmation.trim().length).toBeGreaterThan(5);
      }
    }
  });

  it('returns the exact same card throughout the same calendar day', () => {
    const morning = new Date(2026, 11, 4, 8, 15, 0);
    const night = new Date(2026, 11, 4, 23, 45, 0);

    for (const mood of MOODS) {
      expect(getDailyCardForMood(mood.id, morning)).toEqual(getDailyCardForMood(mood.id, night));
    }
  });

  it('automatically changes every mood card across consecutive days', () => {
    const day1 = new Date(2026, 11, 4);
    const day2 = new Date(2026, 11, 5);
    const day3 = new Date(2026, 11, 6);

    for (const mood of MOODS) {
      const c1 = getDailyCardForMood(mood.id, day1);
      const c2 = getDailyCardForMood(mood.id, day2);
      const c3 = getDailyCardForMood(mood.id, day3);

      expect(c1.card.title).not.toBe(c2.card.title);
      expect(c2.card.title).not.toBe(c3.card.title);
      expect(c1.card.title).not.toBe(c3.card.title);
    }
  });

  it('saves, reads, and updates daily mood selection per date without duplicates', () => {
    const storage = createMemoryStorage();
    const dec4 = new Date(2026, 11, 4, 14, 0);
    const dec5 = new Date(2026, 11, 5, 10, 0);

    expect(getMoodForDate(dec4, storage)).toBeNull();

    saveMoodForDate(dec4, 'huzurlu', storage);
    expect(getMoodForDate(dec4, storage)).toBe('huzurlu');

    // Changing mood on same day replaces entry for that day
    saveMoodForDate(dec4, 'romantik', storage);
    expect(getMoodForDate(dec4, storage)).toBe('romantik');
    expect(loadMoodHistory(storage)).toHaveLength(1);

    // Next day adds a new entry sorted newest-first
    saveMoodForDate(dec5, 'mutlu', storage);
    const history = loadMoodHistory(storage);
    expect(history).toHaveLength(2);
    expect(history[0].moodId).toBe('mutlu');
    expect(history[1].moodId).toBe('romantik');
  });
});
