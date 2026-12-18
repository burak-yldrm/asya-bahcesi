import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LOVE_REASONS, drawNextLoveReason } from '../../data/loveReasons';
import {
  OPEN_WHEN_LETTERS,
  loadOpenedLetterIds,
  markLetterOpened,
} from '../../data/openWhenLetters';
import { getRelationshipDuration } from '../relationshipUtils';
import {
  getAutoSeasonForDate,
  loadSeasonPreference,
  resolveActiveSeason,
  saveSeasonPreference,
} from '../seasonUtils';
import { addWishNote, deleteWishNote, loadWishNotes } from '../wishStorage';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (k: string) => store.get(k) ?? null,
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    removeItem: (k: string) => {
      store.delete(k);
    },
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };
}

describe('seasonUtils automatic 4-season atmosphere', () => {
  it('maps months accurately to spring, summer, autumn, and winter', () => {
    expect(getAutoSeasonForDate(new Date(2026, 2, 15))).toBe('spring'); // March
    expect(getAutoSeasonForDate(new Date(2026, 6, 10))).toBe('summer'); // July
    expect(getAutoSeasonForDate(new Date(2026, 9, 20))).toBe('autumn'); // October
    expect(getAutoSeasonForDate(new Date(2026, 11, 4))).toBe('winter'); // December
    expect(getAutoSeasonForDate(new Date(2026, 1, 14))).toBe('winter'); // February
  });

  it('persists manual season override cleanly', () => {
    const storage = createMemoryStorage();
    const decDate = new Date(2026, 11, 4);
    expect(loadSeasonPreference(storage)).toBe('auto');
    expect(resolveActiveSeason('auto', decDate)).toBe('winter');
    expect(resolveActiveSeason('spring', decDate)).toBe('spring');

    saveSeasonPreference('autumn', storage);
    expect(loadSeasonPreference(storage)).toBe('autumn');
  });
});

describe('relationshipUtils duration calculator', () => {
  it('calculates exact calendar years, months, days, hours, and totalDays', () => {
    // 2024-09-12 -> 2026-12-04 21:00 = 2 years, 2 months, 22 days, 21 hours
    const d = getRelationshipDuration('2024-09-12', new Date(2026, 11, 4, 21, 15));
    expect(d.isFuture).toBe(false);
    expect(d.years).toBe(2);
    expect(d.months).toBe(2);
    expect(d.days).toBe(22);
    expect(d.hours).toBe(21);
    expect(d.totalDays).toBe(813);
  });

  it('handles future start dates gracefully without negatives', () => {
    const d = getRelationshipDuration('2028-01-01', new Date(2026, 11, 4));
    expect(d.isFuture).toBe(true);
    expect(d.totalDays).toBe(0);
  });
});

describe('openWhenLetters, loveReasons, and wishStorage', () => {
  it('tracks opened wax-sealed letters without duplicates', () => {
    const storage = createMemoryStorage();
    expect(OPEN_WHEN_LETTERS.length).toBe(6);
    expect(loadOpenedLetterIds(storage)).toEqual([]);

    markLetterOpened('ozlediginde', storage);
    markLetterOpened('ozlediginde', storage);
    markLetterOpened('uykun-kactiginda', storage);

    expect(loadOpenedLetterIds(storage)).toEqual(['ozlediginde', 'uykun-kactiginda']);
  });

  it('draws unseen love jar reasons first and avoids repeating current card', () => {
    expect(LOVE_REASONS.length).toBeGreaterThanOrEqual(30);
    const seen = LOVE_REASONS.slice(0, 29).map((r) => r.id);
    const drawn = drawNextLoveReason(1, seen, () => 0);
    expect(drawn.id).toBe(30);

    // Once all seen, never returns currentId
    const allSeen = LOVE_REASONS.map((r) => r.id);
    const next = drawNextLoveReason(30, allSeen, () => 0);
    expect(next.id).not.toBe(30);
  });

  it('adds, persists, and deletes wish journal notes cleanly', () => {
    const storage = createMemoryStorage();
    expect(loadWishNotes(storage)).toEqual([]);

    const afterAdd = addWishNote('Sıcak kahve eşliğinde yağmur izlemek', 'mutluluk', new Date(2026, 11, 4), storage);
    expect(afterAdd).toHaveLength(1);
    expect(afterAdd[0].category).toBe('mutluluk');

    // Ignores empty whitespace notes
    const afterEmpty = addWishNote('   ', 'dilek', new Date(2026, 11, 4), storage);
    expect(afterEmpty).toHaveLength(1);

    const afterDelete = deleteWishNote(afterAdd[0].id, storage);
    expect(afterDelete).toHaveLength(0);
  });

  it('ships valid PWA manifest, icon, and service worker files in public/', () => {
    const pub = resolve(process.cwd(), 'public');
    const manifestPath = resolve(pub, 'manifest.webmanifest');
    expect(existsSync(manifestPath)).toBe(true);
    expect(existsSync(resolve(pub, 'sw.js'))).toBe(true);
    expect(existsSync(resolve(pub, 'icons/garden-icon.svg'))).toBe(true);

    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    expect(manifest.display).toBe('standalone');
    expect(manifest.icons.length).toBeGreaterThan(0);
  });
});
