export type DateIdeaVibe = 'all' | 'evde' | 'disarida' | 'yaratici' | 'kacamak';

export interface DateIdea {
  id: string;
  title: string;
  vibe: Exclude<DateIdeaVibe, 'all'>;
  vibeLabel: string;
  duration: string;
  description: string;
  sweetTouch: string;
}

export const DATE_IDEA_VIBES: { id: DateIdeaVibe; label: string }[] = [
  { id: 'all', label: 'Hepsi' },
  { id: 'evde', label: 'Evde Sıcak' },
  { id: 'disarida', label: 'Dışarıda' },
  { id: 'yaratici', label: 'Yaratıcı' },
  { id: 'kacamak', label: 'Mini Kaçamak' },
];

export const DATE_IDEAS: DateIdea[] = [
  {
    id: 'sicak-cikolata-film',
    title: 'Sıcak Çikolata & Nostaljik Film Gecesi',
    vibe: 'evde',
    vibeLabel: 'Evde Sıcak',
    duration: '2–3 saat',
    description:
      'Işıkları kısıp yumuşacık battaniyenin altına giriyoruz; ikimizin de çocukluğundan sevdiği ya da uzun zamandır ertelediği bir filmi açıyoruz.',
    sweetTouch: 'Tarçınlı sıcak çikolata veya bitki çayı eşliğinde.',
  },
  {
    id: 'ev-yapimi-pizza',
    title: 'Birlikte Ev Yapımı Pizza & Müzik',
    vibe: 'evde',
    vibeLabel: 'Evde Sıcak',
    duration: '1.5–2 saat',
    description:
      'Mutfağa girip kendi malzemelerimizle iki farklı pizza hazırlıyoruz; arkada en sevdiğimiz akustik şarkılar çalarken sohbet ediyoruz.',
    sweetTouch: 'Pizzanın kenarını en güzel yapan tatlıyı seçer.',
  },
  {
    id: 'mum-isigi-oyun',
    title: 'Mum Işığında İkili Masa Oyunu',
    vibe: 'evde',
    vibeLabel: 'Evde Sıcak',
    duration: '1–2 saat',
    description:
      'Telefonları sessize alıp bir kenara bırakıyoruz; sadece mum ışığı, çay ve tatlı bir rekabetle ikili kart ya da kutu oyunu oynuyoruz.',
    sweetTouch: 'Kaybeden bir sonraki kahveyi ısmarlar.',
  },
  {
    id: 'birlikte-tatli',
    title: 'Gece Yarısı Tatlı Denemesi',
    vibe: 'evde',
    vibeLabel: 'Evde Sıcak',
    duration: '1 saat',
    description:
      'Daha önce hiç denemediğimiz basit ama nefis bir tatlı (waffle, sufle ya da çikolatalı kurabiye) yapıp sıcacık tadına bakıyoruz.',
    sweetTouch: 'Sonuç mükemmel olmasa bile kahkahası garanti.',
  },
  {
    id: 'sessiz-okuma-saati',
    title: 'Yan Yana Çay & Kitap Saati',
    vibe: 'evde',
    vibeLabel: 'Evde Sıcak',
    duration: '1–1.5 saat',
    description:
      'Aynı odada, yan yana yaslanıp kendi kitaplarımızı okuyoruz; bitince birbirimize okuduğumuz en güzel tek cümleyi paylaşıyoruz.',
    sweetTouch: 'Bazen en güzel sohbet huzurlu bir sessizliktir.',
  },
  {
    id: 'gun-batimi-yuruyusu',
    title: 'Gün Batımı Yürüyüşü & Termosta Çay',
    vibe: 'disarida',
    vibeLabel: 'Dışarıda',
    duration: '1.5 saat',
    description:
      'Hava altın rengine dönerken sevdiğimiz bir parkta ya da sahilde acele etmeden yürüyüp manzaraya karşı sıcak çayımızı yudumluyoruz.',
    sweetTouch: 'O günün ışığını saklamak için tek bir fotoğraf çekiyoruz.',
  },
  {
    id: 'butik-kahveci',
    title: 'Hiç Gitmediğimiz Bir Kahveci Keşfi',
    vibe: 'disarida',
    vibeLabel: 'Dışarıda',
    duration: '1.5–2 saat',
    description:
      'Daha önce oturmadığımız sakin, çiçekli ya da kitaplı bir kafe seçip yeni bir kahve ve tatlı deniyoruz.',
    sweetTouch: 'Birbirimizin siparişini sürpriz olarak seçebiliriz.',
  },
  {
    id: 'park-piknigi',
    title: 'Çiçekli Park Pikniği',
    vibe: 'disarida',
    vibeLabel: 'Dışarıda',
    duration: '2–3 saat',
    description:
      'Küçük bir örtü, taze meyveler, kruvasan ve sevdiğimiz içeceklerle ağaç gölgesinde uzun, telaşsız bir öğleden sonra geçiriyoruz.',
    sweetTouch: 'Yanımıza küçük bir kulaklık paylaşımı alıyoruz.',
  },
  {
    id: 'gece-dondurma',
    title: 'Akşam Serinliğinde Dondurma & Sohbet',
    vibe: 'disarida',
    vibeLabel: 'Dışarıda',
    duration: '1 saat',
    description:
      'Kısa bir akşam yürüyüşüne çıkıp en sevdiğimiz dondurmacıdan iki külah alıyoruz ve şehir ışıkları altında yürüyoruz.',
    sweetTouch: 'Kışın dondurma yerine tarçınlı salep!',
  },
  {
    id: 'uzun-kahvalti',
    title: 'Telaşsız Pazar Kahvaltısı',
    vibe: 'disarida',
    vibeLabel: 'Dışarıda',
    duration: '2 saat',
    description:
      'Sabah acele etmeden güzel bir masaya oturup uzun uzun kahvaltı ediyor, önümüzdeki ay için tatlı planlar yapıyoruz.',
    sweetTouch: 'Sıcak simit, taze demli çay ve bol gülüş.',
  },
  {
    id: 'suluboya-aksami',
    title: 'Birlikte Suluboya & Çizim Akşamı',
    vibe: 'yaratici',
    vibeLabel: 'Yaratıcı',
    duration: '1.5–2 saat',
    description:
      'İki küçük kağıt ve suluboya ile birbirimiz için en sevdiğimiz çiçeği ya da hayalimizdeki tatil yerini çiziyoruz.',
    sweetTouch: 'Yetenek değil, hatıra olması önemli — sonunda değiş tokuş yapıyoruz.',
  },
  {
    id: 'calma-listesi',
    title: 'İkimizin Yeni Çalma Listesini Kurmak',
    vibe: 'yaratici',
    vibeLabel: 'Yaratıcı',
    duration: '1 saat',
    description:
      'Sırayla birer şarkı seçip bu mevsime özel ortak bir çalma listesi hazırlıyoruz; her şarkının neden seçildiğini anlatıyoruz.',
    sweetTouch: 'Yolculuklarda dinleyeceğimiz yeni fon müziğimiz hazır.',
  },
  {
    id: 'ani-albumu',
    title: 'Telefon Galerisinden Anı Seçimi',
    vibe: 'yaratici',
    vibeLabel: 'Yaratıcı',
    duration: '1 saat',
    description:
      'Birlikte çekildiğimiz en sevdiğimiz 10 fotoğrafı seçip baskıya ya da küçük bir anı defterine dönüştürmek için ayırıyoruz.',
    sweetTouch: 'Her fotoğrafın arkasına o gün neye güldüğümüzü yazacağız.',
  },
  {
    id: 'yildiz-izleme',
    title: 'Balkonda veya Tepede Yıldız İzleme',
    vibe: 'yaratici',
    vibeLabel: 'Yaratıcı',
    duration: '1 saat',
    description:
      'Havanın açık olduğu bir akşam üstümüze sıcak bir şey alıp gökyüzünü izliyor, ortak bir dilek tutuyoruz.',
    sweetTouch: 'Sitenin "Gece Melodisi" arka planda usulca çalabilir.',
  },
  {
    id: 'sahaf-turu',
    title: 'Sahaf Turu & Birbirine Kitap Seçmek',
    vibe: 'kacamak',
    vibeLabel: 'Mini Kaçamak',
    duration: '2 saat',
    description:
      'Eski kitapçılarda veya sahaflarda gezip birbirimize "bunu okurken beni hatırla" diyeceğimiz birer kitap seçiyoruz.',
    sweetTouch: 'İlk sayfasına bugünün tarihini ve kısa bir not yazıyoruz.',
  },
  {
    id: 'sergi-gezisi',
    title: 'Sakin Bir Sergi veya Müze Gezisi',
    vibe: 'kacamak',
    vibeLabel: 'Mini Kaçamak',
    duration: '2–3 saat',
    description:
      'Şehirdeki yeni bir sanat sergisini ya da küçük bir müzeyi gezip en çok beğendiğimiz eser üzerine sohbet ediyoruz.',
    sweetTouch: 'Çıkışta yakınlarda güzel bir kahve molası.',
  },
  {
    id: 'manzara-keyfi',
    title: 'Akşamüstü Manzara & Vapur / Kıyı Keyfi',
    vibe: 'kacamak',
    vibeLabel: 'Mini Kaçamak',
    duration: '1.5–2 saat',
    description:
      'Suyun kenarında ya da güzel bir manzara noktasında esintiyi hissedip günün bütün yorgunluğunu rüzgara bırakıyoruz.',
    sweetTouch: 'Sadece anın tadı, sıfır acele.',
  },
  {
    id: 'kucuk-hediye-oyunu',
    title: 'Küçük Bütçeli Sürpriz Seçme Oyunu',
    vibe: 'kacamak',
    vibeLabel: 'Mini Kaçamak',
    duration: '1.5 saat',
    description:
      'Küçük bir bütçe belirleyip 20 dakika içinde birbirimizin en sevdiği renkte minik bir şey (çiçek, kupa, çikolata, defter) seçiyoruz.',
    sweetTouch: 'Sonra bir kafede oturup sürprizleri açıyoruz.',
  },
];

const SAVED_IDEAS_KEY = 'asya_garden_saved_date_ideas_v1';

export function loadSavedDateIdeaIds(storage?: Storage): string[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return [];
  try {
    const raw = target.getItem(SAVED_IDEAS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function toggleSavedDateIdea(id: string, storage?: Storage): string[] {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const prev = loadSavedDateIdeaIds(target);
  const next = prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev];
  if (target) {
    try {
      target.setItem(SAVED_IDEAS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }
  return next;
}

export function drawRandomDateIdea(
  vibe: DateIdeaVibe,
  currentId: string | null,
  randomFn: () => number = Math.random
): DateIdea {
  const filtered =
    vibe === 'all' ? DATE_IDEAS : DATE_IDEAS.filter((idea) => idea.vibe === vibe);
  const pool =
    filtered.length > 1 ? filtered.filter((idea) => idea.id !== currentId) : filtered;
  const idx = Math.floor(randomFn() * pool.length);
  return pool[Math.max(0, Math.min(pool.length - 1, idx))];
}
