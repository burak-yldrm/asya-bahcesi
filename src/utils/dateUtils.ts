/**
 * Yerel saat dilimine göre tarih yardımcıları (Türkçe)
 */

const TURKISH_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
] as const;

const TURKISH_DAYS = [
  'Pazar',
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
] as const;

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function toMonthDay(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

export function formatTurkishDate(date: Date): string {
  const dayNum = date.getDate();
  const monthName = TURKISH_MONTHS[date.getMonth()];
  const year = date.getFullYear();
  const weekday = TURKISH_DAYS[date.getDay()];
  return `${dayNum} ${monthName} ${year}, ${weekday}`;
}

export function formatShortTurkishDate(month: number, day: number): string {
  const monthName = TURKISH_MONTHS[Math.max(0, Math.min(11, month - 1))];
  return `${day} ${monthName}`;
}

export function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff =
    date.getTime() -
    start.getTime() +
    (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export interface TimeGreeting {
  greeting: string;
  subtitle: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
}

export function getTimeOfDayGreeting(date: Date): TimeGreeting {
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return {
      greeting: 'Günaydın',
      subtitle: 'Sabah ışığı gibi taze ve huzurlu bir gün olsun.',
      period: 'morning',
    };
  }
  if (hour >= 12 && hour < 18) {
    return {
      greeting: 'İyi günler',
      subtitle: 'Günün koşturmacasında küçük bir nefes molası.',
      period: 'afternoon',
    };
  }
  if (hour >= 18 && hour < 23) {
    return {
      greeting: 'İyi akşamlar',
      subtitle: 'Günün yorgunluğunu kapıda bırak, burası senin sakin köşen.',
      period: 'evening',
    };
  }
  return {
    greeting: 'İyi geceler',
    subtitle: 'Yıldızların altında dingin ve yumuşacık bir gece.',
    period: 'night',
  };
}
