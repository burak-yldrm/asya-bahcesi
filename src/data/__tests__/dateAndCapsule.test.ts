import { describe, expect, it } from 'vitest';
import {
  DATE_IDEAS,
  drawRandomDateIdea,
  loadSavedDateIdeaIds,
  toggleSavedDateIdea,
} from '../dateIdeas';
import {
  DEFAULT_TIME_CAPSULE,
  addUserCapsule,
  isCapsuleUnlocked,
  loadUserCapsules,
} from '../timeCapsule';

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

describe('dateIdeas deck and saved plans', () => {
  it('filters by vibe and avoids repeating the current card', () => {
    expect(DATE_IDEAS.length).toBeGreaterThanOrEqual(15);
    const first = drawRandomDateIdea('evde', null, () => 0);
    expect(first.vibe).toBe('evde');

    const second = drawRandomDateIdea('evde', first.id, () => 0);
    expect(second.vibe).toBe('evde');
    expect(second.id).not.toBe(first.id);
  });

  it('toggles saved date plans cleanly in storage', () => {
    const storage = createMemoryStorage();
    expect(loadSavedDateIdeaIds(storage)).toEqual([]);

    const added = toggleSavedDateIdea('gun-batimi-yuruyusu', storage);
    expect(added).toEqual(['gun-batimi-yuruyusu']);

    const removed = toggleSavedDateIdea('gun-batimi-yuruyusu', storage);
    expect(removed).toEqual([]);
  });
});

describe('timeCapsule date-lock engine', () => {
  it('stays locked before unlockDate (23 Mart 2027) and unlocks automatically on/after unlockDate', () => {
    const before = new Date(2027, 2, 22, 23, 59, 59); // Mar 22, 2027
    const onDay = new Date(2027, 2, 23, 0, 0, 0); // Mar 23, 2027
    const after = new Date(2027, 6, 1, 12, 0, 0);

    expect(isCapsuleUnlocked(DEFAULT_TIME_CAPSULE, before)).toBe(false);
    expect(isCapsuleUnlocked(DEFAULT_TIME_CAPSULE, onDay)).toBe(true);
    expect(isCapsuleUnlocked(DEFAULT_TIME_CAPSULE, after)).toBe(true);
  });

  it('creates and persists custom future user time capsules', () => {
    const storage = createMemoryStorage();
    expect(loadUserCapsules(storage)).toEqual([]);

    const list = addUserCapsule(
      {
        title: 'Gelecek Yıla Not',
        unlockDate: '2027-12-05',
        message: 'İlk paragraf\nİkinci paragraf',
      },
      new Date(2026, 11, 5),
      storage
    );

    expect(list).toHaveLength(1);
    expect(list[0].title).toBe('Gelecek Yıla Not');
    expect(list[0].letter).toEqual(['İlk paragraf', 'İkinci paragraf']);
    expect(isCapsuleUnlocked(list[0], new Date(2026, 11, 5))).toBe(false);
    expect(isCapsuleUnlocked(list[0], new Date(2027, 11, 5))).toBe(true);
  });
});
