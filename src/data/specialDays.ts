import {
  formatShortTurkishDate,
  getDayOfYear,
  toDateKey,
  toMonthDay,
} from '../utils/dateUtils';

export interface SpecialDay {
  id: string;
  /** 'MM-DD' biçiminde sabit yıllık tarih (örn. '02-14') veya aylık yıldönümü için null */
  monthDay: string | null;
  /** Her ayın belirli günü için (örn. her ayın 14'ü). Sadece sabit tarihli değilse kullanılır */
  monthlyDay?: number;
  title: string;
  badge: string;
  flowerName: string;
  quote: string;
  letter: string;
  accentTone: 'rose' | 'gold' | 'sage' | 'lavender';
}

export interface DailyPoeticNote {
  quote: string;
  flower: string;
  meaning: string;
}

export interface UpcomingSpecialDay {
  specialDay: SpecialDay;
  targetDate: Date;
  dateKey: string;
  daysUntil: number;
  formattedDate: string;
}

export interface UpcomingSpecialDayGroup {
  dateKey: string;
  targetDate: Date;
  daysUntil: number;
  formattedDate: string;
  specialDays: SpecialDay[];
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

/**
 * ÖZEL GÜNLER LİSTESİ
 * -------------------
 * Doğum günü, yıldönümü ve diğer özel gün tarihlerini buradan dilediğin gibi
 * güncelleyebilir veya yeni günler ekleyebilirsin.
 * Aynı tarihe birden fazla özel gün denk geldiğinde (örneğin doğum günü + sevgililer günü
 * veya aylık yıldönümü + başka bir özel gün) sistem hepsini birlikte gösterir.
 *
 * Format: 'AA-GG' (örneğin 18 Mayıs için '05-18').
 */
export const SPECIAL_DAYS: SpecialDay[] = [
  {
    id: 'sevgililer-gunu',
    monthDay: '02-14',
    title: 'Sevgililer Günümüz Kutlu Olsun',
    badge: '14 Şubat • Özel Gün',
    flowerName: 'Kırmızı Şakayık & Gül',
    quote: 'Seninle geçen her sıradan gün, kalbimin en güzel bayramına dönüşüyor.',
    letter:
      'Sadece bugün değil, gözlerinin içi güldüğü her an benim için kutlanmaya değer. İyi ki hayatımın en zarif çiçeği, en huzurlu durağısın. Bugün de, yarın da, tüm mevsimlerde yanındayım.',
    accentTone: 'rose',
  },
  {
    id: 'kadinlar-gunu',
    monthDay: '03-08',
    title: '8 Mart Dünya Kadınlar Günün Kutlu Olsun',
    badge: '8 Mart • Özel Gün',
    flowerName: 'Mimoza & Beyaz Yasemin',
    quote: 'Zarifliğin, güçlü duruşun ve kalbindeki incelikle dünyayı güzelleştiriyorsun.',
    letter:
      'Hayata kattığın renk, dokunduğun her şeye verdiğin özen ve kendi ışığınla parlayan ruhun bana her gün ilham veriyor. Hayallerinin hep çiçek açtığı, özgür ve mutlu bir ömür seninle olsun.',
    accentTone: 'gold',
  },
  {
    id: 'ilkbahar',
    monthDay: '03-21',
    title: 'Bahar Geldi, Tıpkı Gülüşün Gibi',
    badge: '21 Mart • İlkbaharın İlk Günü',
    flowerName: 'Kiraz Çiçeği & Papatya',
    quote: 'Doğanın uyandığı bu ilk bahar gününde, benim en güzel mevsimim yine sensin.',
    letter:
      'Dallarda tomurcuklar açarken aklıma hep senin neşen geliyor. Bu bahar sana bolca huzur, sıcak güneş ışıkları ve birlikte biriktireceğimiz en tatlı anıları getirsin.',
    accentTone: 'sage',
  },
  {
    id: 'dogum-gunu',
    monthDay: '11-01', // 1 Kasım 2004
    title: 'İyi Ki Doğdun, İyi Ki Varsın',
    badge: '1 Kasım • Doğum Günü',
    flowerName: 'Pembe Şakayık & Altın Başak',
    quote: '1 Kasım 2004… Dünyanın en güzel tesadüfü, bu gün senin bu hayata gelişinmiş.',
    letter:
      'Yeni yaşında kalbindeki tüm dileklerin teker teker çiçek açmasını diliyorum. Gülüşün hiç solmasın, gözlerin hep umutla parlasın. Seninle büyümek, seninle yaş almak hayatımın en büyük şansı.',
    accentTone: 'gold',
  },
  {
    id: 'yildonumu',
    monthDay: '03-23', // 23 Mart 2023
    title: 'Yıldönümümüz Kutlu Olsun',
    badge: '23 Mart • Yıldönümümüz',
    flowerName: 'Lavanta & Beyaz Gül',
    quote:
      '23 Mart 2023’ten beri attığımız her adımda, seni ilk günkü heyecanla ve her gün biraz daha derin seviyorum.',
    letter:
      'Zaman seninle hem su gibi akıyor hem de her anı hafızamda tablo gibi kalıyor. Paylaştığımız kahkahalar, sustuğumuzda bile anlaştığımız o sakin anlar… Nice güzel yıllara el ele.',
    accentTone: 'lavender',
  },
  {
    id: 'yeni-yil',
    monthDay: '01-01',
    title: 'Yeni Yılımız Huzurla Başlasın',
    badge: '1 Ocak • Yeni Yıl',
    flowerName: 'Kardelen & Çam Dalı',
    quote: 'Yeni bir yılın ilk sayfasında en güzel satır yine senin adınla başlıyor.',
    letter:
      'Önümüzdeki 365 günün sana sağlık, sakinlik, bol kahkaha ve kalbinin istediği tüm güzellikleri getirmesini diliyorum. Her mevsimde elin elimde olsun.',
    accentTone: 'sage',
  },
  {
    id: 'kis-gundonumu',
    monthDay: '12-21',
    title: 'En Uzun Gecede En Sıcak Işığım',
    badge: '21 Aralık • Kış Gündönümü',
    flowerName: 'Kış Yasemini & Tarçın Çiçeği',
    quote: 'Yılın en uzun gecesinde bile, aklıma düştüğün an içim güneş gibi ısınıyor.',
    letter:
      'Dışarıda kış serinliği varken, senin varlığın kalbimin en sıcak mevsimi. Bugünden sonra günler uzarken bizim güzel anılarımız da hep çoğalsın.',
    accentTone: 'rose',
  },
];

/**
 * Sıradan günlerde her gün değişen şiirsel çiçek notları
 */
export const DAILY_POETIC_NOTES: DailyPoeticNote[] = [
  {
    quote: 'Bir çiçeğin güneşe dönmesi gibi, kalbim her sabah senin huzuruna dönüyor.',
    flower: 'Papatya',
    meaning: 'Saflık ve dingin iç huzur',
  },
  {
    quote: 'Acele etme; en zarif çiçekler bile kendi zamanında, sessizce açar.',
    flower: 'Manolya',
    meaning: 'Asalet ve sabırlı güzellik',
  },
  {
    quote: 'Bugün dünya ne kadar gürültülü olursa olsun, burada sadece sakinlik ve sevgi var.',
    flower: 'Lavanta',
    meaning: 'Dinginlik ve şefkat',
  },
  {
    quote: 'Senin küçük bir tebessümün, bütün bir günün rengini bahara çevirmeye yetiyor.',
    flower: 'Pembe Şakayık',
    meaning: 'İncelik ve derin sevgi',
  },
  {
    quote: 'Bazen hiçbir şey yapmadan sadece derin bir nefes almak, kendine verebileceğin en güzel hediyedir.',
    flower: 'Okaliptüs',
    meaning: 'Tazelik ve yenilenme',
  },
  {
    quote: 'Gözlerinin değdiği her yer biraz daha sıcak, biraz daha anlamlı oluyor.',
    flower: 'Beyaz Yasemin',
    meaning: 'Zarif bağlılık ve ışık',
  },
  {
    quote: 'En zor kışın ardından bile toprağı delen kardelen gibi, içindeki güç hep seninle.',
    flower: 'Kardelen',
    meaning: 'Umut ve yeniden doğuş',
  },
  {
    quote: 'Bugün kendine, en sevdiğin insana davrandığın kadar nazik davran.',
    flower: 'Gül Kurusu',
    meaning: 'Şefkat ve kalıcı zarafet',
  },
  {
    quote: 'Küçük mutlulukları fark edebilen kalbin, hayatın en nadir hazinesi.',
    flower: 'Kır Menekşesi',
    meaning: 'İnce düşünce ve tevazü',
  },
  {
    quote: 'Güneş bulutların ardında kalsa bile, senin kendi ışığın yolu aydınlatmaya yeter.',
    flower: 'Ayçiçeği',
    meaning: 'Neşe ve sıcak enerji',
  },
  {
    quote: 'Her yeni gün, kalbine yeni bir umut tohumu ekmek için taze bir başlangıç.',
    flower: 'Sümbül',
    meaning: 'Samimiyet ve içtenlik',
  },
  {
    quote: 'Seninle aynı gökyüzünün altında olmak bile günü güzelleştiren sessiz bir mucize.',
    flower: 'Mavi Ortanca',
    meaning: 'Derin anlayış ve huzur',
  },
];

/**
 * Verilen tarihe denk gelen TÜM özel günleri döndürür.
 * Aynı tarihte birden fazla özel gün (ör. doğum günü + sevgililer günü veya
 * sabit tarih + aylık yıldönümü) olduğunda hepsi eksiksiz listelenir.
 */
export function getSpecialDaysForDate(
  date: Date,
  specialDays: SpecialDay[] = SPECIAL_DAYS
): SpecialDay[] {
  const md = toMonthDay(date);
  const dayOfMonth = date.getDate();

  return specialDays.filter((day) => {
    if (day.monthDay !== null) {
      return day.monthDay === md;
    }
    return typeof day.monthlyDay === 'number' && day.monthlyDay === dayOfMonth;
  });
}

/**
 * Geriye dönük uyumluluk için verilen tarihteki ilk özel günü döndürür.
 */
export function getSpecialDayForDate(
  date: Date,
  specialDays: SpecialDay[] = SPECIAL_DAYS
): SpecialDay | null {
  return getSpecialDaysForDate(date, specialDays)[0] ?? null;
}

/**
 * Sıradan bir gün için deterministik olarak güne özel şiirsel notu döndürür.
 */
export function getDailyPoeticNote(date: Date): DailyPoeticNote {
  const index = (date.getFullYear() * 366 + getDayOfYear(date)) % DAILY_POETIC_NOTES.length;
  return DAILY_POETIC_NOTES[Math.abs(index)];
}

/**
 * Bir özel günün verilen tarihten sonraki (veya includeToday=true ise bugün dahil)
 * en yakın gerçekleşme tarihini (yerel 00:00:00) hesaplar.
 */
function getNextOccurrenceDate(
  day: SpecialDay,
  todayMidnight: Date,
  includeToday: boolean
): Date | null {
  const minDiff = includeToday ? 0 : 1;
  const msPerDay = 1000 * 60 * 60 * 24;

  if (day.monthDay) {
    const [mStr, dStr] = day.monthDay.split('-');
    const month = Number(mStr);
    const dayNum = Number(dStr);
    if (!Number.isFinite(month) || !Number.isFinite(dayNum)) return null;

    let candidate = new Date(todayMidnight.getFullYear(), month - 1, dayNum);
    const diffDays = Math.round((candidate.getTime() - todayMidnight.getTime()) / msPerDay);
    if (diffDays < minDiff) {
      candidate = new Date(todayMidnight.getFullYear() + 1, month - 1, dayNum);
    }
    return candidate;
  }

  if (typeof day.monthlyDay === 'number' && day.monthlyDay >= 1 && day.monthlyDay <= 31) {
    // Find next valid month containing that day (clamped to end of month if shorter, e.g. Feb 28)
    for (let monthOffset = 0; monthOffset <= 12; monthOffset++) {
      const year = todayMidnight.getFullYear();
      const targetMonth = todayMidnight.getMonth() + monthOffset;
      const daysInTargetMonth = new Date(year, targetMonth + 1, 0).getDate();
      const clampedDay = Math.min(day.monthlyDay, daysInTargetMonth);
      const candidate = new Date(year, targetMonth, clampedDay);
      const diffDays = Math.round((candidate.getTime() - todayMidnight.getTime()) / msPerDay);
      if (diffDays >= minDiff) {
        return candidate;
      }
    }
  }

  return null;
}

/**
 * Tüm özel günleri yaklaşma sırasına göre sıralar (sabit yıllık ve aylık günler dahil).
 */
export function getSortedUpcomingSpecialDays(
  date: Date,
  specialDays: SpecialDay[] = SPECIAL_DAYS,
  includeToday = true
): UpcomingSpecialDay[] {
  const todayMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const msPerDay = 1000 * 60 * 60 * 24;

  const list: UpcomingSpecialDay[] = [];

  for (const day of specialDays) {
    const targetDate = getNextOccurrenceDate(day, todayMidnight, includeToday);
    if (!targetDate) continue;

    const diffDays = Math.round((targetDate.getTime() - todayMidnight.getTime()) / msPerDay);
    list.push({
      specialDay: day,
      targetDate,
      dateKey: toDateKey(targetDate),
      daysUntil: diffDays,
      formattedDate: formatShortTurkishDate(targetDate.getMonth() + 1, targetDate.getDate()),
    });
  }

  return list.sort((a, b) => a.daysUntil - b.daysUntil);
}

/**
 * Yaklaşan özel günleri hedef tarihine göre gruplar.
 * Aynı güne birden fazla özel gün denk geliyorsa hepsi tek grupta birlikte döner!
 */
export function getUpcomingSpecialDayGroups(
  date: Date,
  specialDays: SpecialDay[] = SPECIAL_DAYS,
  includeToday = false
): UpcomingSpecialDayGroup[] {
  const items = getSortedUpcomingSpecialDays(date, specialDays, includeToday);
  const groupMap = new Map<string, UpcomingSpecialDayGroup>();

  for (const item of items) {
    const existing = groupMap.get(item.dateKey);
    if (existing) {
      existing.specialDays.push(item.specialDay);
    } else {
      groupMap.set(item.dateKey, {
        dateKey: item.dateKey,
        targetDate: item.targetDate,
        daysUntil: item.daysUntil,
        formattedDate: item.formattedDate,
        specialDays: [item.specialDay],
      });
    }
  }

  return Array.from(groupMap.values()).sort((a, b) => a.daysUntil - b.daysUntil);
}

/**
 * Verilen tarihten sonraki en yakın özel günü (tekil) döndürür.
 */
export function getNextUpcomingSpecialDay(
  date: Date,
  specialDays: SpecialDay[] = SPECIAL_DAYS
): UpcomingSpecialDay | null {
  const sorted = getSortedUpcomingSpecialDays(date, specialDays, false);
  return sorted[0] ?? null;
}

/**
 * Verilen şimdiki an ile hedef tarih arasındaki Gün / Saat / Dakika / Saniye
 * canlı geri sayım parçalarını hesaplar.
 */
export function getCountdownParts(now: Date, targetDate: Date): CountdownParts {
  const totalMs = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, totalMs };
}
