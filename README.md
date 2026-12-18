# Asya’nın Bahçesi — Kişisel Çiçekli Web Sayfası

Kız arkadaşın için özenle tasarlanmış; girişte huzurlu müzik çalan, çiçekli botanik temalı, özel günlerde o güne özel sözler gösteren ve her gün yenilenen ruh hali kartlarına sahip tam responsive (mobil, tablet, masaüstü) web sayfası.

## Özellikler

- **Huzurlu Müzik Motoru**: Girişte tek dokunuşla yumuşakça açılan Web Audio API tabanlı 3 farklı sakin melodi (*Sabah Çiyi*, *Yağmurlu Bahçe*, *Gece Melodisi*) + ses seviyesi kontrolü. İstersen kendi MP3 dosyanı da kolayca ekleyebilirsin.
- **Özel Günler Sistemi**: Doğum günü, yıldönümü, 14 Şubat, 8 Mart, İlkbaharın İlk Günü, Yeni Yıl ve Kış Gündönümü gibi tarihlerde ekran otomatik olarak o güne özel çiçekli mektup moduna geçer. Sağ üstteki **Özel Günler** panelinden tüm tarihleri görebilir ve anında önizleyebilirsin.
- **Her Gün Değişen Ruh Hali Kartları**: 8 farklı ruh hali (*Huzurlu, Mutlu & Enerjik, Romantik & Özlemli, Yorgun, Duygusal & Hassas, Stresli & Bunalmış, İlham Dolu, Morali Bozuk*) ve her biri için takvim gününe göre otomatik yenilenen çiçekli kartlar, küçük günlük öneriler ve kaydedilen **Çiçek Günlüğü**.
- **Tam Responsive & Erişilebilir**: Telefon, tablet ve geniş ekran masaüstünde kusursuz görünüm; uçuşan çiçek yaprakları açılıp kapatılabilir ve sistemin azaltılmış hareket ayarına (`prefers-reduced-motion`) saygı duyar.

## Kişiselleştirme

1. **İsim ve Karşılama Notu**: `src/config/personalize.ts` dosyasını açıp `partnerName`, `gardenTitle` ve `signatureName` alanlarını düzenleyebilirsin.
2. **Özel Gün Tarihleri ve Sözleri**: `src/data/specialDays.ts` dosyasındaki `SPECIAL_DAYS` listesinden doğum günü (`dogum-gunu`) ve yıldönümü (`yildonumu`) tarihlerini `'AA-GG'` formatında güncelleyebilir veya yeni özel günler ekleyebilirsin.
3. **Kendi Müziğini Eklemek (İsteğe Bağlı)**: Bir MP3 dosyasını `public/music/sarki.mp3` olarak kaydet ve `src/config/personalize.ts` içindeki `customAudioUrl` değerini `'/music/sarki.mp3'` yap.

## Geliştirme ve Test Komutları

```bash
npm install
npm run dev      # Geliştirme sunucusunu başlatır
npm run test     # Birim testlerini çalıştırır
npm run build    # TypeScript kontrolü ve üretim derlemesi alır
```
