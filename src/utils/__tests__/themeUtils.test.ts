import { describe, expect, it } from 'vitest';
import {
  getAutoThemeForDate,
  loadThemePreference,
  resolveActiveTheme,
  saveThemePreference,
} from '../themeUtils';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (idx: number) => Array.from(store.keys())[idx] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe('themeUtils automatic day/evening/night schedule', () => {
  it('returns day between 06:00 and 17:59', () => {
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 6, 0))).toBe('day');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 12, 30))).toBe('day');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 17, 59))).toBe('day');
  });

  it('transitions automatically to evening between 18:00 and 21:59', () => {
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 18, 0))).toBe('evening');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 20, 45))).toBe('evening');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 21, 59))).toBe('evening');
  });

  it('transitions automatically to night between 22:00 and 05:59', () => {
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 22, 0))).toBe('night');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 0, 15))).toBe('night');
    expect(getAutoThemeForDate(new Date(2026, 4, 18, 5, 59))).toBe('night');
  });

  it('respects manual overrides and persists preference cleanly', () => {
    const storage = createMemoryStorage();
    const eveningDate = new Date(2026, 11, 4, 20, 30);

    expect(loadThemePreference(storage)).toBe('auto');
    expect(resolveActiveTheme('auto', eveningDate)).toBe('evening');
    expect(resolveActiveTheme('day', eveningDate)).toBe('day');
    expect(resolveActiveTheme('night', eveningDate)).toBe('night');

    saveThemePreference('night', storage);
    expect(loadThemePreference(storage)).toBe('night');
  });
});
