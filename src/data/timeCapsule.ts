import { parseLocalIsoDate } from '../utils/relationshipUtils';

export interface TimeCapsule {
  id: string;
  title: string;
  sealedDate: string; // 'YYYY-MM-DD'
  unlockDate: string; // 'YYYY-MM-DD'
  flowerName: string;
  teaser: string;
  letter: string[];
  closing: string;
  isUserCreated?: boolean;
}

/**
 * GELECEĞE TARİH KİLİTLİ ZAMAN KAPSÜLÜ
 * -----------------------------------
 * unlockDate gelene kadar kilitli kalır ve canlı geri sayım gösterir.
 * Tarih geldiğinde mührü kendiliğinden açılır.
 */
export const DEFAULT_TIME_CAPSULE: TimeCapsule = {
  id: 'gelecek-yildonumu-kapsulu',
  title: 'Yıldönümümüze Saklanan Mektup',
  sealedDate: '2026-12-15',
  unlockDate: '2027-03-23', // 23 Mart 2027 — 4. Yıldönümümüz
  flowerName: 'Mühürlü Altın Şakayık',
  teaser:
    'Bu mektup, 23 Mart yıldönümümüz gelene kadar balmumu mühür altında saklanıyor. O gün geldiğinde kendiliğinden açılacak.',
  letter: [
    'Eğer bu satırları okuyorsan, sabırla beklediğimiz 23 Mart yıldönümümüz nihayet gelmiş demektir. Bu mektubu aylar öncesinden, sana duyduğum sevginin zaman geçse de eksilmeyeceğini — tam aksine daha da derinleşeceğini — bilerek mühürledim.',
    '23 Mart 2023’ten bugüne birlikte neler yaşadığımızı, hangi kahveleri içtiğimizi, nelere güldüğümüzü ve hangi zorlukları el ele aştığımızı düşün… Hepsi kalbimin en kıymetli sayfasında duruyor.',
    'Gelecek bize ne getirirse getirsin, gözlerinin içindeki o ışığın hep yanımda olmasını diliyorum. İyi ki varsın, iyi ki zamanı seninle biriktiriyorum.',
  ],
  closing: 'Zaman geçer, çiçekler mevsim değiştirir; ama sana olan sevgim hep taze kalır.',
};

const USER_CAPSULES_KEY = 'asya_garden_user_capsules_v1';

export function isCapsuleUnlocked(capsule: TimeCapsule, now: Date): boolean {
  const unlockAt = parseLocalIsoDate(capsule.unlockDate);
  return now.getTime() >= unlockAt.getTime();
}

export function getCapsuleUnlockDate(capsule: TimeCapsule): Date {
  return parseLocalIsoDate(capsule.unlockDate);
}

export function loadUserCapsules(storage?: Storage): TimeCapsule[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(USER_CAPSULES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TimeCapsule =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.unlockDate === 'string' &&
        Array.isArray(item.letter)
    );
  } catch {
    return [];
  }
}

export function addUserCapsule(
  params: { title: string; unlockDate: string; message: string },
  now: Date = new Date(),
  storage?: Storage
): TimeCapsule[] {
  const title = params.title.trim();
  const message = params.message.trim();
  if (!title || !message || !params.unlockDate) return loadUserCapsules(storage);

  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const existing = loadUserCapsules(target);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');

  const nextCapsule: TimeCapsule = {
    id: `capsule-${now.getTime()}`,
    title,
    sealedDate: `${y}-${m}-${d}`,
    unlockDate: params.unlockDate,
    flowerName: 'Zaman Çiçeği',
    teaser: 'Gelecekteki bir gün için senin mühürlediğin özel zaman kapsülü.',
    letter: message
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean),
    closing: 'Gelecekteki bize sevgiyle…',
    isUserCreated: true,
  };

  const next = [nextCapsule, ...existing].slice(0, 12);
  if (target) {
    try {
      target.setItem(USER_CAPSULES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}
