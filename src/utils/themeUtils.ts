/**
 * Otomatik günün saatine göre tema (Gündüz / Akşam / Gece) motoru
 */

export type ActiveTheme = 'day' | 'evening' | 'night';
export type ThemePreference = 'auto' | ActiveTheme;

export interface ThemeMeta {
  id: ActiveTheme;
  label: string;
  description: string;
}

export const THEME_META: Record<ActiveTheme, ThemeMeta> = {
  day: {
    id: 'day',
    label: 'Gündüz',
    description: 'Aydınlık bahçe ışığı (06:00 – 17:59)',
  },
  evening: {
    id: 'evening',
    label: 'Akşam',
    description: 'Sıcak günbatımı tonları (18:00 – 21:59)',
  },
  night: {
    id: 'night',
    label: 'Gece',
    description: 'Yıldızlı sakin gece bahçesi (22:00 – 05:59)',
  },
};

const THEME_PREF_STORAGE_KEY = 'asya_garden_theme_pref_v1';

/**
 * Verilen saate göre otomatik tema döndürür:
 * - 06:00 - 17:59 -> 'day' (Gündüz)
 * - 18:00 - 21:59 -> 'evening' (Akşam)
 * - 22:00 - 05:59 -> 'night' (Gece)
 */
export function getAutoThemeForDate(date: Date): ActiveTheme {
  const hour = date.getHours();
  if (hour >= 6 && hour < 18) return 'day';
  if (hour >= 18 && hour < 22) return 'evening';
  return 'night';
}

export function resolveActiveTheme(preference: ThemePreference, date: Date): ActiveTheme {
  if (preference === 'auto') {
    return getAutoThemeForDate(date);
  }
  return preference;
}

export function loadThemePreference(storage?: Storage): ThemePreference {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return 'auto';
  try {
    const val = target.getItem(THEME_PREF_STORAGE_KEY);
    if (val === 'auto' || val === 'day' || val === 'evening' || val === 'night') {
      return val;
    }
    return 'auto';
  } catch {
    return 'auto';
  }
}

export function saveThemePreference(pref: ThemePreference, storage?: Storage): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(THEME_PREF_STORAGE_KEY, pref);
  } catch {
    // ignore storage quota errors
  }
}
