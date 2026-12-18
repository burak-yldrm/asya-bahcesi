/**
 * Birlikte Geçen Zaman Hesaplayıcı
 * Gerçek takvim yılları ve ayları üzerinden tam Yıl / Ay / Gün / Saat + Toplam Gün hesaplar.
 */

export interface RelationshipDuration {
  years: number;
  months: number;
  days: number;
  hours: number;
  totalDays: number;
  isFuture: boolean;
}

export function parseLocalIsoDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y || 2024, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

export function getRelationshipDuration(
  startIsoDate: string,
  now: Date
): RelationshipDuration {
  const start = parseLocalIsoDate(startIsoDate);
  if (now.getTime() < start.getTime()) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      totalDays: 0,
      isFuture: true,
    };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const hours = now.getHours();
  const startMidnight = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const nowMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const totalDays = Math.max(
    0,
    Math.round((nowMidnight.getTime() - startMidnight.getTime()) / (1000 * 60 * 60 * 24))
  );

  return {
    years,
    months,
    days,
    hours,
    totalDays,
    isFuture: false,
  };
}
