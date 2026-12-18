import { describe, expect, it } from 'vitest';
import {
  DAILY_POETIC_NOTES,
  SPECIAL_DAYS,
  getCountdownParts,
  getDailyPoeticNote,
  getNextUpcomingSpecialDay,
  getSortedUpcomingSpecialDays,
  getSpecialDayForDate,
  getSpecialDaysForDate,
  getUpcomingSpecialDayGroups,
  type SpecialDay,
} from '../specialDays';

describe('specialDays engine', () => {
  it('matches exact yearly special days like Sevgililer Günü (14 Şubat)', () => {
    const valentines = new Date(2026, 1, 14, 10, 0, 0);
    const found = getSpecialDayForDate(valentines);
    expect(found).not.toBeNull();
    expect(found?.id).toBe('sevgililer-gunu');
    expect(found?.quote.length).toBeGreaterThan(10);
  });

  it('matches Doğum Günü (1 Kasım) and Yıldönümü (23 Mart) accurately', () => {
    const birthday = new Date(2026, 10, 1, 12, 0, 0); // Nov 1
    const anniversary = new Date(2027, 2, 23, 12, 0, 0); // Mar 23
    expect(getSpecialDayForDate(birthday)?.id).toBe('dogum-gunu');
    expect(getSpecialDayForDate(anniversary)?.id).toBe('yildonumu');
  });

  it('returns empty array on an ordinary day', () => {
    const ordinary = new Date(2026, 6, 7, 15, 0, 0);
    expect(getSpecialDaysForDate(ordinary)).toEqual([]);
    expect(getSpecialDayForDate(ordinary)).toBeNull();
  });

  it('returns ALL simultaneous special days when multiple occur on the same date', () => {
    const overlappingList: SpecialDay[] = [
      ...SPECIAL_DAYS,
      {
        id: 'ayni-gun-dogum',
        monthDay: '02-14',
        title: 'Doğum Günün Kutlu Olsun',
        badge: '14 Şubat • Doğum Günü',
        flowerName: 'Pembe Şakayık',
        quote: 'En güzel gün iki kez kutlanır.',
        letter: 'İki mutluluk bir arada.',
        accentTone: 'gold',
      },
      {
        id: 'aylik-14',
        monthDay: null,
        monthlyDay: 14,
        title: 'Aylık Yıldönümümüz',
        badge: 'Her Ayın 14’ü',
        flowerName: 'Papatya',
        quote: 'Her ay biraz daha güzel.',
        letter: 'Nice aylara.',
        accentTone: 'lavender',
      },
    ];

    const feb14 = new Date(2026, 1, 14, 18, 0, 0);
    const matches = getSpecialDaysForDate(feb14, overlappingList);
    expect(matches).toHaveLength(3);
    expect(matches.map((m) => m.id)).toEqual([
      'sevgililer-gunu',
      'ayni-gun-dogum',
      'aylik-14',
    ]);
  });

  it('groups upcoming simultaneous special days under a single countdown target date', () => {
    const overlappingList: SpecialDay[] = [
      ...SPECIAL_DAYS,
      {
        id: 'kis-yildonumu',
        monthDay: '12-21',
        title: 'Özel Kış Yıldönümümüz',
        badge: '21 Aralık • Yıldönümü',
        flowerName: 'Beyaz Gül',
        quote: 'İki güzel anlam aynı günde buluşuyor.',
        letter: 'Nice güzel kışlara.',
        accentTone: 'gold',
      },
    ];

    const dec4 = new Date(2026, 11, 4, 21, 0, 0);
    const groups = getUpcomingSpecialDayGroups(dec4, overlappingList, false);
    expect(groups.length).toBeGreaterThan(0);
    expect(groups[0].dateKey).toBe('2026-12-21');
    expect(groups[0].daysUntil).toBe(17);
    expect(groups[0].specialDays).toHaveLength(2);
    expect(groups[0].specialDays.map((d) => d.id)).toEqual([
      'kis-gundonumu',
      'kis-yildonumu',
    ]);
  });

  it('computes exact live countdown parts (days, hours, minutes, seconds)', () => {
    const now = new Date(2026, 11, 4, 21, 30, 15);
    const target = new Date(2026, 11, 21, 0, 0, 0);
    const parts = getCountdownParts(now, target);

    // Dec 4 21:30:15 -> Dec 21 00:00:00 = 16 days, 2 hours, 29 minutes, 45 seconds
    expect(parts.days).toBe(16);
    expect(parts.hours).toBe(2);
    expect(parts.minutes).toBe(29);
    expect(parts.seconds).toBe(45);
    expect(parts.totalMs).toBeGreaterThan(0);
  });

  it('clamps countdown parts to zero when target has already passed', () => {
    const now = new Date(2026, 11, 22, 10, 0, 0);
    const target = new Date(2026, 11, 21, 0, 0, 0);
    expect(getCountdownParts(now, target)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
    });
  });

  it('computes the next upcoming special day and wraps across year boundary', () => {
    const feb10 = new Date(2026, 1, 10, 18, 30, 0);
    const upcoming = getNextUpcomingSpecialDay(feb10);
    expect(upcoming?.specialDay.id).toBe('sevgililer-gunu');
    expect(upcoming?.daysUntil).toBe(4);
    expect(upcoming?.formattedDate).toBe('14 Şubat');

    const dec25 = new Date(2026, 11, 25, 10, 0, 0);
    const nextYear = getNextUpcomingSpecialDay(dec25);
    expect(nextYear?.specialDay.id).toBe('yeni-yil');
    expect(nextYear?.daysUntil).toBe(7);
  });

  it('sorts all special days in ascending proximity order', () => {
    const dec4 = new Date(2026, 11, 4, 20, 0, 0);
    const sorted = getSortedUpcomingSpecialDays(dec4);
    expect(sorted.length).toBe(SPECIAL_DAYS.length);
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].daysUntil).toBeGreaterThanOrEqual(sorted[i - 1].daysUntil);
    }
  });

  it('rotates daily poetic notes deterministically day by day', () => {
    const d1 = new Date(2026, 3, 10);
    const d1Later = new Date(2026, 3, 10, 23, 50);
    const d2 = new Date(2026, 3, 11);

    expect(getDailyPoeticNote(d1)).toEqual(getDailyPoeticNote(d1Later));
    expect(getDailyPoeticNote(d1)).not.toEqual(getDailyPoeticNote(d2));
    expect(DAILY_POETIC_NOTES.length).toBeGreaterThanOrEqual(10);
  });
});
