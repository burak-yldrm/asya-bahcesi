/**
 * KİŞİSELLEŞTİRME AYARLARI
 * ------------------------
 * İsim, imza, ilişki başlangıç tarihi, giriş kilidi ve isteğe bağlı özel müzik
 * dosyasını tek yerden kolayca düzenleyebilirsin.
 */

export const PERSONALIZE = {
  /** Kız arkadaşının adı (ekranda hitap olarak kullanılır) */
  partnerName: 'Asya',

  /** Bahçenin üst başlığı */
  gardenTitle: 'Asya’nın Bahçesi',

  /** İmzada görünecek adın / sevgi sözcüğün */
  signatureName: 'Seni çok seven Emre',

  /** Karşılama ekranındaki kısa sıcak not */
  welcomeNote:
    'Kendini nasıl hissedersen hisset, burada her zaman sana ait sakin bir köşe, hafif bir melodi ve taze çiçekler var.',

  /**
   * Birlikte Geçen Zaman başlangıç tarihi ('YYYY-AA-GG' formatında)
   * 23 Mart 2023
   */
  relationshipStartDate: '2023-03-23',

  /**
   * Doğum tarihi ('YYYY-AA-GG' formatında)
   * 1 Kasım 2004
   */
  partnerBirthDate: '2004-11-01',

  /**
   * Kişiye Özel Tarih / Şifre Kilidi
   * - enabled: true ise bahçeye girmeden önce 8 haneli özel tarih kodu ister
   * - passcode: 23032023 (23 Mart 2023)
   */
  lock: {
    enabled: true,
    passcode: '23032023',
    hint: 'İpucu: Yıldönümümüz (GGAAYYYY)',
  },

  /**
   * Canlı Sürpriz Modu:
   * - false (Canlı / Hediye Modu): Özel günler ve Zaman Kapsülü için erken önizleme
   *   butonları ile yaklaşan özel gün sözleri gizlenir; sürprizler yalnızca gerçek
   *   tarihleri geldiğinde açılır.
   * - true (Test Modu): Tüm özel günler ve Zaman Kapsülü önceden önizlenebilir.
   */
  allowPreviews: false,

  /**
   * İsteğe bağlı kendi MP3 dosyanı eklemek istersen:
   * Dosyayı `public/audio/sarki.mp3` olarak koy ve aşağıya `'/audio/sarki.mp3'` yaz.
   */
  customAudioUrl: null as string | null,
  customAudioTitle: 'Bizim Şarkımız',
} as const;
