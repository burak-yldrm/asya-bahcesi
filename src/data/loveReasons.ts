export interface LoveReason {
  id: number;
  text: string;
  flower: string;
}

export const LOVE_REASONS: LoveReason[] = [
  { id: 1, text: 'Gözlerinin içi güldüğünde bütün bir günün yorgunluğunu silip götürdüğün için.', flower: 'Pembe Şakayık' },
  { id: 2, text: 'Küçücük detayları bile incelikle fark eden o zarif kalbin için.', flower: 'Beyaz Yasemin' },
  { id: 3, text: 'Yanındayken hiçbir rol yapmak zorunda kalmadan sadece kendim olabildiğim için.', flower: 'Lavanta' },
  { id: 4, text: 'Sesini duyduğum anda içime dolan o tarifsiz sakinlik için.', flower: 'Papatya' },
  { id: 5, text: 'En sıradan bir yürüyüşü bile en güzel anıya çevirebildiğin için.', flower: 'Kiraz Çiçeği' },
  { id: 6, text: 'Zor anlarda bile içindeki nezaketi ve zarafeti hiç kaybetmediğin için.', flower: 'Manolya' },
  { id: 7, text: 'Sevdiğin bir şeyden bahsederken gözlerinde parlayan o tatlı heyecan için.', flower: 'Ayçiçeği' },
  { id: 8, text: 'Sustuğumuzda bile birbirimizi anlayabildiğimiz o derin bağ için.', flower: 'Mavi Ortanca' },
  { id: 9, text: 'Bana her gün daha iyi, daha özenli bir insan olma ilhamı verdiğin için.', flower: 'Okaliptüs' },
  { id: 10, text: 'Sarıldığında dünyanın bütün gürültüsünü dışarıda bıraktığın için.', flower: 'Gül Kurusu' },
  { id: 11, text: 'İnsanlara ve canlılara gösterdiğin o temiz, samimi merhamet için.', flower: 'Kardelen' },
  { id: 12, text: 'Kendi hayallerinin peşinden zarafetle ve kararlılıkla yürüdüğün için.', flower: 'Sümbül' },
  { id: 13, text: 'En beklenmedik anda beni kahkahalarla güldürebildiğin için.', flower: 'Mimoza' },
  { id: 14, text: 'İçtenliğin, doğallığın ve yapmacıksız güzelliğin için.', flower: 'Kır Menekşesi' },
  { id: 15, text: 'Bir fincan kahveyi bile birlikte içerken bayrama dönüştürdüğün için.', flower: 'Vanilya Çiçeği' },
  { id: 16, text: 'Bana her zaman güvenli bir liman gibi hissettirdiğin için.', flower: 'Zeytin Dalı' },
  { id: 17, text: 'Düşünceli küçük sürprizlerin ve ince hatırlamaların için.', flower: 'Hanımeli' },
  { id: 18, text: 'Kalbinin güzelliği yüzüne, bakışlarına ve her sözüne yansıdığı için.', flower: 'Beyaz Gül' },
  { id: 19, text: 'Birlikte gelecek hayalleri kurmayı bu kadar tatlı ve gerçek kıldığın için.', flower: 'Şakayık' },
  { id: 20, text: 'Zorlandığımda yargılamadan, sadece şefkatle dinlediğin için.', flower: 'Melisa' },
  { id: 21, text: 'Sabahları aklıma gelen ilk güzel düşünce olduğun için.', flower: 'Sabah Sefası' },
  { id: 22, text: 'Kendi ışığınla parlayıp etrafına da ışık saçtığın için.', flower: 'Altın Başak' },
  { id: 23, text: 'Birlikte saçmalamaktan, gülmekten ve çocuklaşmaktan çekinmediğin için.', flower: 'Gelincik' },
  { id: 24, text: 'Bana sevginin ne kadar sakin, derin ve huzurlu olabileceğini gösterdiğin için.', flower: 'Nilüfer' },
  { id: 25, text: 'Her mevsimde, her ruh halinde yanımda olmanın kıymetini hissettirdiğin için.', flower: 'Kamelya' },
  { id: 26, text: 'Estetik bakış açın, zevkin ve hayata kattığın renkler için.', flower: 'Orkide' },
  { id: 27, text: 'Elini tuttuğumda zamanın yavaşlamış gibi hissettirmesi için.', flower: 'Yaban Gülü' },
  { id: 28, text: 'Kırılgan olduğunda bile bana güvenip kalbini açabildiğin için.', flower: 'Kış Yasemini' },
  { id: 29, text: 'Bana hayatın en güzel tesadüfünün sen olduğunu her gün yeniden kanıtladığın için.', flower: 'Yonca' },
  { id: 30, text: 'Başka kimseye benzemeyen o eşsiz, sıcak ve dupduru ruhun için.', flower: 'İris' },
];

const DISCOVERED_KEY = 'asya_garden_love_jar_seen_v1';
const FAVORITES_KEY = 'asya_garden_love_jar_favs_v1';

export function loadNumberSet(key: string, storage?: Storage): number[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function saveNumberSet(key: string, values: number[], storage?: Storage): void {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return;
  try {
    target.setItem(key, JSON.stringify(values));
  } catch {
    // ignore
  }
}

export function loadDiscoveredReasons(storage?: Storage): number[] {
  return loadNumberSet(DISCOVERED_KEY, storage);
}

export function saveDiscoveredReasons(ids: number[], storage?: Storage): void {
  saveNumberSet(DISCOVERED_KEY, ids, storage);
}

export function loadFavoriteReasons(storage?: Storage): number[] {
  return loadNumberSet(FAVORITES_KEY, storage);
}

export function saveFavoriteReasons(ids: number[], storage?: Storage): void {
  saveNumberSet(FAVORITES_KEY, ids, storage);
}

/**
 * Tekrarı önleyen akıllı çekiliş: Önce henüz keşfedilmemiş notlardan çeker,
 * hepsi keşfedildiğinde şu an ekrandakinden farklı bir not seçer.
 */
export function drawNextLoveReason(
  currentId: number | null,
  discoveredIds: number[],
  randomFn: () => number = Math.random
): LoveReason {
  const unseen = LOVE_REASONS.filter((r) => !discoveredIds.includes(r.id) && r.id !== currentId);
  const pool =
    unseen.length > 0
      ? unseen
      : LOVE_REASONS.filter((r) => r.id !== currentId);

  const index = Math.floor(randomFn() * pool.length);
  return pool[Math.max(0, Math.min(pool.length - 1, index))];
}
