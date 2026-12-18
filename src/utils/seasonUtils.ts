/**
 * Mevsime Göre Otomatik Atmosfer Motoru
 * İlkbahar (Mar-May), Yaz (Haz-Ağu), Sonbahar (Eyl-Kas), Kış (Ara-Şub)
 */

export type ActiveSeason = 'spring' | 'summer' | 'autumn' | 'winter';
export type SeasonPreference = 'auto' | ActiveSeason;

export interface SeasonMeta {
  id: ActiveSeason;
  label: string;
  atmosphereLabel: string;
  description: string;
}

export const SEASON_META: Record<ActiveSeason, SeasonMeta> = {
  spring: {
    id: 'spring',
    label: 'İlkbahar',
    atmosphereLabel: 'Kiraz çiçekleri',
    description: 'Uçuşan kiraz ve şakayık yaprakları',
  },
  summer: {
    id: 'summer',
    label: 'Yaz',
    atmosphereLabel: 'Güneş ışığı & papatya',
    description: 'Sıcak altın ışıltılar ve papatya yaprakları',
  },
  autumn: {
    id: 'autumn',
    label: 'Sonbahar',
    atmosphereLabel: 'Sonbahar yaprakları',
    description: 'Kehribar ve tarçın tonlarında süzülen yapraklar',
  },
  winter: {
    id: 'winter',
    label: 'Kış',
    atmosphereLabel: 'İnce kar taneleri',
    description: 'Yavaşça süzülen zarif kar taneleri',
  },
};

const SEASON_PREF_KEY = 'asya_garden_season_pref_v1';

export function getAutoSeasonForDate(date: Date): ActiveSeason {
  const month = date.getMonth() + 1; // 1..12
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
}

export function resolveActiveSeason(pref: SeasonPreference, date: Date): ActiveSeason {
  if (pref === 'auto') {
    return getAutoSeasonForDate(date);
  }
  return pref;
}

export function loadSeasonPreference(storage?: Storage): SeasonPreference {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return 'auto';
  try {
    const val = target.getItem(SEASON_PREF_KEY);
    if (
      val === 'auto' ||
      val === 'spring' ||
      val === 'summer' ||
      val === 'autumn' ||
      val === 'winter'
    ) {
      return val;
    }
    return 'auto';
  } catch {
    return 'auto';
  }
}

export function saveSeasonPreference(pref: SeasonPreference, storage?: Storage): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(SEASON_PREF_KEY, pref);
  } catch {
    // ignore
  }
}
