export interface OpenWhenLetter {
  id: string;
  label: string;
  sealSymbol: string;
  sealColor: string;
  flowerName: string;
  openingLine: string;
  body: string[];
  closingNote: string;
}

export const OPEN_WHEN_LETTERS: OpenWhenLetter[] = [
  {
    id: 'ozlediginde',
    label: 'Beni özlediğinde aç',
    sealSymbol: 'Şakayık',
    sealColor: '#b96977',
    flowerName: 'Pembe Şakayık',
    openingLine: 'Şu an yanında olmasam bile, kalbimin tam ortasındasın.',
    body: [
      'Bu zarfı açtıysan demek ki aramızdaki mesafe bugün sana biraz fazla gelmiş. Bilmeni isterim ki aynı özlem şu an benim içimde de usulca dolaşıyor.',
      'Gözlerini birkaç saniye kapat ve son sarıldığımız anı hatırla; ne kadar güvende, ne kadar sakin hissettiğimizi… Çok yakında yine yan yana olacağız ve o an geldiğinde hiçbir şeye acele etmeyeceğiz.',
      'Şimdilik bu satırlar benden sana uzanan sıcak bir el olsun. İstediğin an beni ara ya da tek bir kelime yaz; sesini duymak günümün en güzel anı olur.',
    ],
    closingNote: 'Her mesafede, her saatte kalbim seninle.',
  },
  {
    id: 'uykun-kactiginda',
    label: 'Uykun kaçtığında aç',
    sealSymbol: 'Lavanta',
    sealColor: '#7b6fa0',
    flowerName: 'Gece Lavantası',
    openingLine: 'Gece sessizleştiğinde düşünceler bazen biraz yüksek sesle konuşur.',
    body: [
      'Eğer saat geç olduysa ve zihnin bir türlü susmuyorsa, şu an hiçbir sorunu çözmek zorunda olmadığını kendine hatırlat. Gece düşünmek için değil, dinlenmek içindir.',
      'Alttaki müzik oynatıcıdan "Gece Melodisi"ni aç, ışığı kıs ve 1 dakikalık çiçek nefesiyle omuzlarını serbest bırak. Yarının konuları yarına kalsın.',
      'Gözlerini yumduğunda etrafında sakin bir lavanta bahçesi olduğunu hayal et. Güvendesin, seviliyorsun ve huzurlu bir uykuyu sonuna kadar hak ediyorsun.',
    ],
    closingNote: 'Tatlı rüyalar, yarın güneş senin için yeniden doğacak.',
  },
  {
    id: 'cok-yoruldugunda',
    label: 'Çok yorulduğunda aç',
    sealSymbol: 'Papatya',
    sealColor: '#9e8558',
    flowerName: 'Kır Papatyası',
    openingLine: 'Bugün gerçekten çok emek verdin; şimdi durma sırası sende.',
    body: [
      'Bazen her şeye yetişmeye çalışırken kendi kalbini ve bedenini en sona bırakıyorsun. Ama şunu hiç unutma: Sen bir makine değil, özen ve şefkat hak eden çok zarif bir insansın.',
      'Kendine sıcak bir bitki çayı ya da sevdiğin bir içecek yap, rahat bir yere yaslan ve sadece nefes al. Yarım kalan ne varsa bekleyebilir; senin iyi olman her şeyden daha önemli.',
      'Keşke şu an yanında olup sana sessizce sarılabilseydim. Bu mektup şimdilik o dinlendirici sarılmanın yerine geçsin.',
    ],
    closingNote: 'Yavaşladığında hiçbir şey kaybetmezsin, aksine kendini kazanırsın.',
  },
  {
    id: 'yetersiz-hissettiginde',
    label: 'Kendini yetersiz hissettiğinde aç',
    sealSymbol: 'Manolya',
    sealColor: '#a66d91',
    flowerName: 'Beyaz Manolya',
    openingLine: 'Kendine bazen gereğinden fazla sert davranıyorsun, oysa ne kadar kıymetlisin.',
    body: [
      'İçindeki o eleştirel ses bugün biraz fazla konuştuysa, şimdi onu nazikçe susturalım ve sana benim gözlerimden bakalım.',
      'Senin inceliğin, zekân, zor zamanlarda bile vazgeçmeyen sessiz gücün ve insanlara kattığın sıcaklık o kadar nadir ki… Mükemmel olmak zorunda değilsin; olduğun halinle zaten fazlasıyla değerlisin.',
      'Bugüne kadar aştığın her zorluğu, öğrendiğin her şeyi ve büyüttüğün o güzel kalbi hatırla. Ben sana her zaman inanıyorum.',
    ],
    closingNote: 'Olduğun gibi güzelsin, olduğun gibi yeterlisin.',
  },
  {
    id: 'gulumsemek-istediginde',
    label: 'Sadece gülümsemek istediğinde aç',
    sealSymbol: 'Ayçiçeği',
    sealColor: '#c48b3b',
    flowerName: 'Altın Ayçiçeği',
    openingLine: 'Küçük bir hatırlatma: Gülüşün bu dünyanın en güzel manzarası.',
    body: [
      'Gözlerinin içi güldüğünde etrafındaki her şey bir anda daha aydınlık oluyor. Bazen hiç sebep yokken bile bu güzelliği kendine hatırlatmak iyi gelir.',
      'Birlikte güldüğümüz o en saçma anı, en tatlı kahve molamızı ya da bir sonraki güzel planımızı düşün. Hayatın en güzel günlerinin birçoğunu henüz yaşamadık bile!',
      'Şimdi ufak da olsa bir tebessüm et; çünkü şu an bile birinin dünyasını güzelleştiren en özel insansın.',
    ],
    closingNote: 'Gülüşün hiç solmasın, hep çiçek açsın.',
  },
  {
    id: 'icin-daraldiginda',
    label: 'İçin biraz daraldığında aç',
    sealSymbol: 'Okaliptüs',
    sealColor: '#4e7a65',
    flowerName: 'Taze Okaliptüs',
    openingLine: 'Derin bir nefes al; bu sıkışıklık geçici, sakinlik hep burada.',
    body: [
      'Bazen insanın içi sebepsizce ya da üst üste gelen küçük şeylerden dolayı daralır. Böyle anlarda hemen iyi hissetmeye zorlama kendini; sadece bu hissin geçici olduğunu bil.',
      'Omuzlarını indir, çeneni gevşet ve odada gördüğün sakin bir noktaya bak. İstersen hemen aşağıdaki nefes çiçeğini aç ve 1 dakikalığına dünyayı sessize al.',
      'Ne zaman konuşmak istersen ya da sadece sessizce yanında biri olsun istersen, bir mesaj uzağındayım. Her fırtınadan sonra gökyüzü mutlaka açar.',
    ],
    closingNote: 'Yalnız değilsin; nefes al, her şey yoluna girecek.',
  },
];

const OPENED_KEY = 'asya_garden_opened_letters_v1';

export function loadOpenedLetterIds(storage?: Storage): string[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(OPENED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markLetterOpened(id: string, storage?: Storage): string[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const prev = loadOpenedLetterIds(target);
  const next = prev.includes(id) ? prev : [...prev, id];
  if (target) {
    try {
      target.setItem(OPENED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}
