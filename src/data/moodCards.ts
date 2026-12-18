import { getDayOfYear } from '../utils/dateUtils';

export type MoodId =
  | 'huzurlu'
  | 'mutlu'
  | 'romantik'
  | 'yorgun'
  | 'duygusal'
  | 'stresli'
  | 'ilhamli'
  | 'kirgin';

export interface DailyMoodCardContent {
  title: string;
  message: string;
  ritual: string;
  affirmation: string;
}

export interface MoodDefinition {
  id: MoodId;
  label: string;
  shortDesc: string;
  flowerName: string;
  flowerMeaning: string;
  accentColor: string;
  softBg: string;
  borderTint: string;
  cards: DailyMoodCardContent[];
}

export const MOODS: MoodDefinition[] = [
  {
    id: 'huzurlu',
    label: 'Huzurlu',
    shortDesc: 'Sakin, dingin ve dengede',
    flowerName: 'Lavanta',
    flowerMeaning: 'Sükûnet ve duru bir zihin',
    accentColor: '#7B6FA0',
    softBg: '#F4F1F8',
    borderTint: 'rgba(123, 111, 160, 0.28)',
    cards: [
      {
        title: 'Sakin Suların Zarafeti',
        message:
          'İçindeki bu dinginlik dünyanın en nadir hazinesi. Bugün hiçbir şeye yetişmek zorunda değilsin; sadece bu güzel huzurun tadını çıkar ve akışa gülümse.',
        ritual: 'Pencereyi hafifçe arala, temiz havayı içine çek ve 1 dakika boyunca sadece dışarıdaki sesleri dinle.',
        affirmation: 'Zihnim duru, kalbim evinde.',
      },
      {
        title: 'Yavaşlamanın Güzelliği',
        message:
          'Huzurlu olduğunda etrafındaki her şey de seninle birlikte güzelleşiyor. Bu sakin enerjini koru; sevdiğin bir içecekle günün en yumuşak anını kendine ayır.',
        ritual: 'En sevdiğin fincana sıcak bir çay ya da kahve koyup ekransız 10 dakika keyif yap.',
        affirmation: 'Şu an, tam olması gerektiği gibi.',
      },
      {
        title: 'Sessiz Bahçenin Işığı',
        message:
          'Kalbinin sakin attığı bu günlerde hayatın küçük mucizeleri daha net görünür. Bugün yoluna çıkan küçük güzellikleri fark et ve kalbinde sakla.',
        ritual: 'Bugün seni gülümseten küçücük bir detayı aklında not et.',
        affirmation: 'Huzur içimde filizleniyor.',
      },
      {
        title: 'Dengede Kalmanın İnceliği',
        message:
          'İçindeki bu yumuşak denge sana çok yakışıyor. Kendinle barışık olduğun bu anlar, en güzel yarınların tohumudur.',
        ritual: 'Omuzlarını serbest bırak, çeneni gevşet ve uzun, sakin bir nefes ver.',
        affirmation: 'Sakinliğim benim gücüm.',
      },
      {
        title: 'Lavanta Kokulu Bir Gün',
        message:
          'Telaşsız, sade ve dupduru bir ruh hali… Bugün zaman senin için biraz daha yavaş aksın ve her saniyesi sana iyi gelsin.',
        ritual: 'Sevdiğin sakin bir müziği fonda bırakıp sadece anın tadını çıkar.',
        affirmation: 'Kendime ayırdığım her an kıymetli.',
      },
      {
        title: 'İçsel Bahar',
        message:
          'İçinde rüzgarsız, güneşli bir bahar sabahı var bugün. Bu güzel hissi kimsenin acele ettirmesine izin verme.',
        ritual: 'Ellerini kalbinin üzerine koyup kendine sessizce teşekkür et.',
        affirmation: 'İçimdeki huzur bana rehberlik ediyor.',
      },
      {
        title: 'Yumuşak Gökyüzü',
        message:
          'Bulutsuz bir gökyüzü gibi berraksın bugün. Huzurun daim olsun; ne zaman istersen gelip soluklanacağın bu bahçe hep burada.',
        ritual: 'Gökyüzüne ya da yakındaki bir bitkiye 30 saniye boyunca acele etmeden bak.',
        affirmation: 'Dinginlik içinde parlıyorum.',
      },
    ],
  },
  {
    id: 'mutlu',
    label: 'Mutlu & Enerjik',
    shortDesc: 'Neşeli, ışıl ışıl ve canlı',
    flowerName: 'Ayçiçeği',
    flowerMeaning: 'Sıcaklık, neşe ve yaşam enerjisi',
    accentColor: '#C48B3B',
    softBg: '#FBF5EA',
    borderTint: 'rgba(196, 139, 59, 0.30)',
    cards: [
      {
        title: 'Güneş Seninle Doğdu',
        message:
          'Gülüşünün etrafa yaydığı bu sıcak enerji o kadar güzel ki! Bugün içinde kıpır kıpır olan bu neşeyi sonuna kadar yaşa ve sevdiğin bir şeyle taçlandır.',
        ritual: 'Seni en çok neşelendiren şarkıyı aç ve birkaç saniye de olsa ritmine eşlik et.',
        affirmation: 'Neşem etrafıma ışık saçıyor.',
      },
      {
        title: 'Işığın Çoğaldığı Gün',
        message:
          'Mutlu olduğunda gözlerinin içi başka bir parlıyor. Bugün aklında ertelediğin tatlı bir plan varsa başlamak için şahane bir gün!',
        ritual: 'Bugünün güzel enerjisini hatırlamak için kendine küçük bir fotoğraf ya da not bırak.',
        affirmation: 'Hayatın güzelliklerini coşkuyla karşılıyorum.',
      },
      {
        title: 'Altın Saatler',
        message:
          'İçindeki bu canlılık, en güzel çiçeklerin güneşle buluşması gibi. Kendini mutlu eden şeylerden asla vazgeçme; bu halin dünyaya çok yakışıyor.',
        ritual: 'Sevdiğin bir tatlı ya da meyveyle kendini küçük bir şekilde ödüllendir.',
        affirmation: 'Mutluluğu hak ediyor ve doyasıya yaşıyorum.',
      },
      {
        title: 'Bahar Neşesi',
        message:
          'Adımların bugün biraz daha hafif, kalbin biraz daha ferah. Bu güzel enerjini paylaşmak istediğinde ilk dinleyen ben olmak isterim.',
        ritual: 'Aynada kendine kocaman gülümse ve bugün için güzel bir dilek tut.',
        affirmation: 'Enerjim yüksek, kalbim neşeyle dolu.',
      },
      {
        title: 'Renkli Bir Kanat Çırpışı',
        message:
          'Ruhundaki bu coşku kelebekler gibi özgür. Küçük şeylerden böylesine güzel mutluluk çıkarabilen kalbine hayranım.',
        ritual: 'Kısa bir yürüyüşe çık ya da sevdiğin bir köşede güneş ışığının tadını çıkar.',
        affirmation: 'Bugün her şey bana tatlı bir sürpriz sunuyor.',
      },
      {
        title: 'Parlayan Kalp',
        message:
          'Senin neşen bulaşıcı; sadece varlığın bile bir odayı aydınlatmaya yetiyor. Bugün kendini şımartmaktan çekinme!',
        ritual: 'Bana günün en güzel anını kısacık yazmayı unutma, paylaşalım.',
        affirmation: 'Işığım her geçen gün daha da güzelleşiyor.',
      },
      {
        title: 'Çiçek Açan Kahkahalar',
        message:
          'Güldüğün an zaman duruyor sanki. Bugün de bol kahkahalı, hafif ve keyifli saatler seninle olsun.',
        ritual: 'Seni güldüren güzel bir anıyı hatırlayıp gülümse.',
        affirmation: 'Hayatımda neşe ve bereket çoğalıyor.',
      },
    ],
  },
  {
    id: 'romantik',
    label: 'Romantik & Özlemli',
    shortDesc: 'Sevgi dolu, sıcak ve özleyen',
    flowerName: 'Pembe Şakayık',
    flowerMeaning: 'Derin sevgi ve zarif bağ',
    accentColor: '#C47382',
    softBg: '#FAF0F2',
    borderTint: 'rgba(196, 115, 130, 0.30)',
    cards: [
      {
        title: 'Aynı Gökyüzünün Altında',
        message:
          'Özlem bazen mesafeden değil, birini çok güzel sevmekten doğar. Şu an yanında olmasam bile kalbimin en sakin yerinde hep sen varsın.',
        ritual: 'Gözlerini kapatıp birlikte en sevdiğimiz anı 15 saniye boyunca yeniden hisset.',
        affirmation: 'Sevgi mesafeleri incelikle aşar.',
      },
      {
        title: 'Kalbimin En Sıcak Köşesi',
        message:
          'Seni düşündüğümde içimden geçen hissi tarif etmek zor ama tek bir cümleyle: İyi ki yollarımız kesişmiş ve iyi ki sensin.',
        ritual: 'İstersen bana şu an aklından geçen tek bir kelimeyi gönder.',
        affirmation: 'Sevildiğimi her an kalbimde hissediyorum.',
      },
      {
        title: 'Birlikte Yazılan Hikâye',
        message:
          'Seninle paylaştığımız her küçük an — bir kahve, bir bakış, uzun bir yürüyüş — benim için paha biçilemez bir hatıra.',
        ritual: 'Bir sonraki buluşmamızda yapmak istediğin tatlı bir şeyi hayal et.',
        affirmation: 'Kalbim sevgiyle büyüyor ve çiçek açıyor.',
      },
      {
        title: 'Şakayık Yaprakları Gibi',
        message:
          'Bazı insanlar hayata mevsim gibi gelir, senin gelişinle benim tüm mevsimlerim bahara döndü. Özlediğinde bu satırların sıcaklığına sarıl.',
        ritual: 'Kendine sıkıca sarıl; o sarılma benden sana gelen bir emanet olsun.',
        affirmation: 'Sevgiyle çevriliyim ve güvendeyim.',
      },
      {
        title: 'Sessiz Bir Mektup',
        message:
          'Kelimeler bazen yetmese de bil ki her gün seni biraz daha ince, biraz daha derinden seviyorum. Varlığın en güzel şiir.',
        ritual: 'İkimizi hatırlatan bir şarkıyı açıp birkaç dakika dinle.',
        affirmation: 'Güzel sevgi kalbimi yumuşatıyor.',
      },
      {
        title: 'Gözlerinin Işığı',
        message:
          'Birini özlemek, ona duyduğun sevginin yankısıdır. Çok yakında yine yan yana olacağız ve o anın tadını doyasıya çıkaracağız.',
        ritual: 'Birlikte çekildiğimiz sevdiğin bir fotoğrafa bakıp gülümse.',
        affirmation: 'Sevgi her zaman en güzel köprüdür.',
      },
      {
        title: 'Zarif Bir Bağ',
        message:
          'Dünyanın bütün telaşı içinde seninle kurduğumuz bu sıcacık dünya benim en kıymetli sığınağım. İyi ki benimlesin.',
        ritual: 'Bana küçük bir ses kaydı ya da kalp bırak, günüm güzelleşsin.',
        affirmation: 'Kalbimde sevginin en duru hali var.',
      },
    ],
  },
  {
    id: 'yorgun',
    label: 'Yorgun',
    shortDesc: 'Dinlenmeye ve şefkate ihtiyacı var',
    flowerName: 'Papatya',
    flowerMeaning: 'Şefkat, dinlenme ve sade huzur',
    accentColor: '#9E8558',
    softBg: '#F9F6EE',
    borderTint: 'rgba(158, 133, 88, 0.28)',
    cards: [
      {
        title: 'Şimdi Dinlenme Vakti',
        message:
          'Bugün elinden geleni fazlasıyla yaptın. Her şeyi mükemmel yetiştirmek zorunda değilsin; şimdi biraz durmak, yaslanmak ve nefes almak senin en doğal hakkın.',
        ritual: 'Telefonu biraz kenara bırak, ayaklarını uzat ve 15 dakika hiçbir şey yapmadan dinlen.',
        affirmation: 'Dinlenmek tembellik değil, kendime gösterdiğim sevgidir.',
      },
      {
        title: 'Yumuşacık Bir Mola',
        message:
          'Bedenin ve zihnin senden küçük bir şefkat istiyor bugün. Yarın her şey daha berrak görünecek; şimdi sadece rahatla ve yüklerini indir.',
        ritual: 'Sıcak bir papatya ya da melisa çayı demle ve yavaşça yudumla.',
        affirmation: 'Kendime dinlenme izni veriyorum.',
      },
      {
        title: 'Omuzlarındaki Yükü Bırak',
        message:
          'Yorulduğunda güçlü görünmek zorunda değilsin. Bazen sadece yumuşak bir battaniyenin altına girip dünyanın dışarıda dönmesine izin vermek en doğrusudur.',
        ritual: 'Işıkları biraz kıs, rahat kıyafetlerini giy ve yüzünü ılık suyla tazele.',
        affirmation: 'Yavaşladıkça yenileniyorum.',
      },
      {
        title: 'Papatya Sakinliği',
        message:
          'En güzel bahçeler bile geceleri dinlenerek büyür. Bu yorgunluk geçici; birkaç saatlik gerçek bir dinlenme ruhuna yeniden tazelik verecek.',
        ritual: 'Gözlerini 2 dakika kapatıp 4 saniye nefes al, 6 saniyede yavaşça ver.',
        affirmation: 'Bedenim ve ruhum şefkatle tazeleniyor.',
      },
      {
        title: 'Bugünlük Bu Kadar Yeter',
        message:
          'Yapılacaklar listesi bekleyebilir, ama senin huzurun beklemesin. Bugün kendini en baş sıraya koy ve sadece iyi hissetmeye odaklan.',
        ritual: 'Yarın yapabileceğin bir işi gönül rahatlığıyla bugünden ertele.',
        affirmation: 'Olduğum halimle fazlasıyla yeterliyim.',
      },
      {
        title: 'Sıcak Bir Sığınak',
        message:
          'Keşke şu an yanında olup sana sıcak bir çay hazırlayıp omuzlarına hafifçe masaj yapabilseydim. Şimdilik bu kart sana benden sıcacık bir kucaklama olsun.',
        ritual: 'Bu akşam biraz daha erken uykuya hazırlanarak kendine iyilik yap.',
        affirmation: 'Huzurlu bir dinlenme tüm yorgunluğumu alıyor.',
      },
      {
        title: 'Hafifleme Zamanı',
        message:
          'Kendine karşı çok çalışkansın ama aynı özeni dinlenirken de göstermelisin. Şimdi sadece müziği dinle ve zihnini serbest bırak.',
        ritual: 'Boynunu yavaşça sağa ve sola esnetip derin bir nefes ver.',
        affirmation: 'Her nefesle biraz daha hafifliyorum.',
      },
    ],
  },
  {
    id: 'duygusal',
    label: 'Duygusal & Hassas',
    shortDesc: 'İçine dönük, ince ve kırılgan',
    flowerName: 'Sümbül',
    flowerMeaning: 'İçtenlik ve derin duygular',
    accentColor: '#6D86A6',
    softBg: '#F1F5FA',
    borderTint: 'rgba(109, 134, 166, 0.28)',
    cards: [
      {
        title: 'Hassas Kalbin Güzelliği',
        message:
          'Duygularını derinden hissetmen bir zayıflık değil, kalbinin ne kadar canlı ve ince olduğunun kanıtı. Bugün ne hissediyorsan hepsi çok kıymetli ve geçerli.',
        ritual: 'İçinden geliyorsa hissettiklerini filtresizce birkaç satır yazıp kağıda bırak.',
        affirmation: 'Duygularımı şefkatle karşılıyorum.',
      },
      {
        title: 'Yağmurdan Sonraki Toprak',
        message:
          'Bazen gözlerin dolabilir, bazen sebebi belirsiz bir hüzün çökebilir. Tıpkı yağmurun toprağı beslemesi gibi, bu anlar da kalbini arındırır.',
        ritual: 'Kendine sıcak bir içecek al ve yumuşak bir battaniyeye sarıl.',
        affirmation: 'Hissetmek beni daha gerçek ve daha güçlü kılıyor.',
      },
      {
        title: 'Yalnız Değilsin',
        message:
          'İçin biraz kabardığında her şeyi tek başına taşımak zorunda değilsin. Anlatmak istersen dinlemeye, sadece susmak istersen sessizce yanında durmaya hazırım.',
        ritual: 'İstediğin an beni ara ya da yaz; hiçbir şeyi açıklamak zorunda bile değilsin.',
        affirmation: 'Güvendeyim ve derinden seviliyorum.',
      },
      {
        title: 'Nazik Bir Kucaklama',
        message:
          'Bugün kalbin ince bir porselen gibi özen istiyor. Seni yoran konulardan, sert seslerden biraz uzaklaş ve kendine yumuşak bir alan aç.',
        ritual: 'Sosyal medyadan kısa bir mola verip sadece sakin müzik dinle.',
        affirmation: 'Kalbime bugün ekstra nezaket gösteriyorum.',
      },
      {
        title: 'İçindeki Çocuğa Şefkat',
        message:
          'Bazen sadece anlaşılmaya ve sarılmaya ihtiyaç duyarız. Bugün kendine en yakın dostun gibi konuş; her şeyin geçeceğini fısılda.',
        ritual: 'İki elini avuçlarınla ısıtıp yanaklarına koy ve derin bir nefes al.',
        affirmation: 'Kendimin en nazik sığınağıyım.',
      },
      {
        title: 'Bulutlar Geçicidir',
        message:
          'Gökyüzünden geçen bulutlar gökyüzünün kendisini değiştirmez. Bu hassas dalga da nazikçe gelip geçecek, geriye senin duru kalbin kalacak.',
        ritual: 'Sevdiğin, sana hep iyi gelen eski bir filmi ya da diziyi aç.',
        affirmation: 'Her duygu geçer, içimdeki ışık kalır.',
      },
      {
        title: 'Derinlerin Zarafeti',
        message:
          'İnceliğin ve derinliğin seni bu kadar özel yapan şeylerden biri. Bugün güçlü olmaya çalışmadan, sadece olduğun gibi kal.',
        ritual: 'Bir bardak su iç ve omuzlarını serbest bırakıp birkaç dakika müziğe kulak ver.',
        affirmation: 'Olduğum gibi kabul ediliyor ve seviliyorum.',
      },
    ],
  },
  {
    id: 'stresli',
    label: 'Stresli & Bunalmış',
    shortDesc: 'Zihni dolu, nefes almaya ihtiyacı var',
    flowerName: 'Okaliptüs',
    flowerMeaning: 'Ferahlık, arınma ve rahat nefes',
    accentColor: '#4E7A65',
    softBg: '#EFF6F2',
    borderTint: 'rgba(78, 122, 101, 0.28)',
    cards: [
      {
        title: 'Şimdi Sadece Tek Bir Nefes',
        message:
          'Zihnindeki tüm düşünceleri aynı anda çözmek zorunda değilsin. Şu an, bu odada ve bu saniyede güvendesin. Sadece tek bir küçük adıma odaklan, gerisi sırayla gelir.',
        ritual: '4 saniye nefes al, 4 saniye tut, 6 saniyede yavaşça ver. Bunu 3 kez tekrarla.',
        affirmation: 'Her şeyi aynı anda çözmek zorunda değilim.',
      },
      {
        title: 'Zihnini Ferahlat',
        message:
          'Bunalmış hissettiğinde her şey olduğundan daha büyük görünür. Bir adım geri çekilip baktığında, daha önce neler aştığını hatırlayacaksın. Bunu da aşacaksın.',
        ritual: 'Aklındaki 3 şeyi kağıda yaz ve sadece en küçük birini seç; diğerlerini şimdilik kapat.',
        affirmation: 'Adım adım ilerlediğimde her şey kolaylaşır.',
      },
      {
        title: 'Okaliptüs Ferahlığı',
        message:
          'Göğsündeki o sıkışıklık geçecek. Bilgisayarından, bildirimlerden ve gürültüden 5 dakikalık bir mola ver; zihnin yeniden berraklaşsın.',
        ritual: 'Bileklerini soğuk suyla yıka ve pencereden uzak bir noktaya 30 saniye bak.',
        affirmation: 'Nefesimle birlikte zihnim de ferahlıyor.',
      },
      {
        title: 'Mükemmel Olmak Zorunda Değil',
        message:
          'Kendine bu kadar yüklenme. Yaptığın kadarı yeterli, çaban kıymetli. Bazen "iyi" olmak "mükemmel" olmaktan çok daha sağlıklıdır.',
        ritual: 'Ellerini yumruk yapıp 3 saniye sık, sonra tamamen gevşetip serbest bırak.',
        affirmation: 'Kontrol edemediklerimi sevgiyle serbest bırakıyorum.',
      },
      {
        title: 'Sakin Liman',
        message:
          'Fırtına ne kadar gürültülü olursa olsun, senin sakin bir limanın var. Ben buradayım, bu bahçe burada. Derin bir nefes al; hiçbir şey senin huzurundan daha acil değil.',
        ritual: 'Müzik oynatıcıdan "Yağmurlu Bahçe" melodisini açıp 2 dakika gözlerini dinlendir.',
        affirmation: 'Zihnimin gürültüsü yerini dinginliğe bırakıyor.',
      },
      {
        title: 'Küçük Adımların Gücü',
        message:
          'Büyük bir dağı tek adımda çıkamazsın ama küçük adımlarla zirveye ulaşırsın. Bugün sadece bir sonraki küçük adımı at ve kendine aferin de.',
        ritual: 'Bir bardak serin su iç ve oturuşunu dikleştirip omuzlarını geriye bırak.',
        affirmation: 'Sakin kaldıkça en doğru çözümleri buluyorum.',
      },
      {
        title: 'Dur ve Yerleş',
        message:
          'Zihnin geleceğe koşturduğunda stres artar; şimdiye döndüğünde her şey yumuşar. Ayaklarının yere bastığını hisset, bu ana dön.',
        ritual: 'Etrafında gördüğün 3 güzel rengi ve duyduğun 2 sakin sesi fark et.',
        affirmation: 'Şu andayım, sakinim ve güvendeyim.',
      },
    ],
  },
  {
    id: 'ilhamli',
    label: 'İlham Dolu',
    shortDesc: 'Hayalperest, yaratıcı ve umutlu',
    flowerName: 'Manolya',
    flowerMeaning: 'Yaratıcılık, zarafet ve yeni ufuklar',
    accentColor: '#B0749B',
    softBg: '#F9F1F6',
    borderTint: 'rgba(176, 116, 155, 0.28)',
    cards: [
      {
        title: 'Hayallerinin Tohumu',
        message:
          'İçindeki bu kıvılcım o kadar güzel ki! Bugün aklına gelen fikirleri küçük görme; en büyük güzellikler hep küçücük bir merakla başlar.',
        ritual: 'Aklından geçen bir fikri, hayali ya da cümleyi hemen bir yere not al.',
        affirmation: 'Hayal gücüm beni güzel yollara taşıyor.',
      },
      {
        title: 'Manolya Zarafeti',
        message:
          'Yaratıcı ve umutlu olduğunda bakışların bambaşka parlıyor. İçinden gelen o güzel enerjiyi takip et; bugün ürettiğin her şeyde senin zarif izin olacak.',
        ritual: '15 dakikalığına sadece meraktan bir şey çiz, yaz, araştır ya da tasarla.',
        affirmation: 'İçimdeki yaratıcı akışa güveniyorum.',
      },
      {
        title: 'Yeni Ufuklar',
        message:
          'Kalbinde yeni kapılar açılıyor gibi bugün. Kendine sınır koymadan hayal kur; senin yapabileceklerinin sınırı düşündüğünden çok daha geniş.',
        ritual: 'Önümüzdeki aylarda deneyimlemek istediğin 2 güzel şeyi hayal et.',
        affirmation: 'Umutla baktığım her yer çiçek açıyor.',
      },
      {
        title: 'Kendi Rengini Boya',
        message:
          'Dünyaya kendi gözlerinden bakma biçimin çok özgün. Bugün bu ilham dalgasını yakala ve keyfini çıkararak küçük bir başlangıç yap.',
        ritual: 'Çalışma ya da yaşam alanına seni motive eden minik bir dokunuş ekle.',
        affirmation: 'Özgünlüğüm en büyük güzelliğim.',
      },
      {
        title: 'Fikirlerin Çiçeklendiği Gün',
        message:
          'Her şeyin kusursuz başlaması gerekmez, sadece başlamak yeterlidir. Hayallerine her zaman en çok inanan kişi olarak arkandayım.',
        ritual: 'Ertelediğin yaratıcı bir fikir için bugün sadece ilk 5 dakikalık adımı at.',
        affirmation: 'Merakım ve cesaretim el ele yürüyor.',
      },
      {
        title: 'Yıldız Tozu',
        message:
          'Zihninde güzel düşünceler dans ediyor bugün. Bu ilhamı koru, besle ve paylaşmak istediğinde anlat; seni dinlemeyi çok seviyorum.',
        ritual: 'Seni ilhamlandıran bir fotoğraf, şiir ya da şarkı bulup kaydet.',
        affirmation: 'Yeni güzellikler üretmek bana mutluluk veriyor.',
      },
      {
        title: 'Umutlu Yarınlar',
        message:
          'İçindeki umut, en güzel baharın habercisidir. Bugün kurduğun hayallerin birer birer gerçeğe dönüştüğü günleri birlikte göreceğiz.',
        ritual: 'Gelecekteki kendine bir cümlelik güzel bir dilek fısılda.',
        affirmation: 'Hayallerim gerçeğe dönüşmek için yolunu buluyor.',
      },
    ],
  },
  {
    id: 'kirgin',
    label: 'Morali Bozuk',
    shortDesc: 'Teselliye ve sıcaklığa ihtiyacı var',
    flowerName: 'Kardelen',
    flowerMeaning: 'Teselli, umut ve yeniden doğuş',
    accentColor: '#6A8B82',
    softBg: '#F0F5F4',
    borderTint: 'rgba(106, 139, 130, 0.28)',
    cards: [
      {
        title: 'Karın Altından Açan Umut',
        message:
          'Canını sıkan şey her neyse, kalbinin yorulmasına hiç kıyamam. Bugün gülümsemek zorunda değilsin; sadece bil ki ne olursa olsun senin tarafındayım ve çok değerlisin.',
        ritual: 'Kendine sevdiğin küçük bir konfor yarat — sıcak bir duş, yumuşak bir kazak ya da sevdiğin bir çay.',
        affirmation: 'Bu zor an da geçecek, ben çok kıymetliyim.',
      },
      {
        title: 'Senin Yanındayım',
        message:
          'Bazen günler beklediğimiz gibi gitmez ve insanın içi buruklaşır. Böyle günlerde kendini suçlama; bazen sadece şanssız bir gündür ve yarın yepyeni bir sayfa açılır.',
        ritual: 'İçini dökmek istersen bana yaz, birlikte hafifletelim.',
        affirmation: 'Zor günlerde bile sevgiyle sarılıyorum.',
      },
      {
        title: 'Kalbini İncitme',
        message:
          'Dışarıda canını sıkan ne olduysa kapının dışında bırak. Burada sadece şefkat var. Senin ince kalbin her zaman en güzel muameleyi hak ediyor.',
        ritual: 'Sevdiğin huzurlu bir videoyu ya da konfor dizini açıp kafanı dağıt.',
        affirmation: 'Kalbimin değerini biliyor ve onu koruyorum.',
      },
      {
        title: 'Kardelen Cesareti',
        message:
          'Kardelen en soğuk günde bile başını kaldırır çünkü baharın yaklaştığını bilir. Şu an biraz üzgün olsan da, yakında yeniden o güzel gülüşünle parlayacaksın.',
        ritual: '3 derin nefes al ve her nefeste canını sıkan yükü biraz daha dışarı bırak.',
        affirmation: 'İçimdeki umut her fırtınadan daha güçlü.',
      },
      {
        title: 'Sana Kocaman Bir Sarılma',
        message:
          'Keşke bütün sıkıntılarını bir dokunuşla alıp götürebilsem. Şimdilik şunu hiç unutma: Senin mutluluğun benim için dünyadaki her şeyden daha önemli.',
        ritual: 'Bugün kendinden hiçbir beklentiye girme; sadece iyi hissettiren minik bir şey yap.',
        affirmation: 'Kendime şefkat gösterdiğimde yaram iyileşir.',
      },
      {
        title: 'Yarın Daha Hafif Olacak',
        message:
          'Bugün ağır gelen o his, birkaç gün sonra geriye dönüp baktığında çok daha küçük görünecek. Kendine zaman tanı, acele etme.',
        ritual: 'Bir bardak ılık su ya da bitki çayı içip birkaç dakika sessizce müziği dinle.',
        affirmation: 'Zaman ve sevgi her şeyi yumuşatır.',
      },
      {
        title: 'Değerin Hiç Değişmez',
        message:
          'Hiçbir kötü gün, hiçbir kırıcı söz senin ne kadar güzel, zeki ve özel biri olduğunu değiştiremez. Başını dik tut; kalbim hep seninle.',
        ritual: 'Aynaya bakıp kendine sevdiğin bir özelliğini hatırlat.',
        affirmation: 'Değerim sarsılmaz, ışığım hep benimle.',
      },
    ],
  },
];

export function getMoodById(moodId: MoodId): MoodDefinition {
  return MOODS.find((m) => m.id === moodId) ?? MOODS[0];
}

/**
 * Her takvim gününde her ruh hali için deterministik ama günden güne değişen
 * benzersiz bir kart seçer. Aynı gün içinde sabit kalır, ertesi gün otomatik değişir.
 */
export function getDailyCardForMood(
  moodId: MoodId,
  date: Date
): { card: DailyMoodCardContent; cardNumber: number; totalCards: number } {
  const mood = getMoodById(moodId);
  const moodOffset = MOODS.findIndex((m) => m.id === mood.id);
  const daySerial = date.getFullYear() * 366 + getDayOfYear(date);
  const index = Math.abs(daySerial + moodOffset * 3) % mood.cards.length;

  return {
    card: mood.cards[index],
    cardNumber: index + 1,
    totalCards: mood.cards.length,
  };
}
