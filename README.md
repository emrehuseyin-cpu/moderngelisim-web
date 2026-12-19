# Modern Gelişim Derneği — web sitesi

Astro ile yapılmış, iki dilli (Türkçe / İngilizce), statik bir site. Türkçe sayfalar `/` altında, İngilizce sayfalar `/en/` altında. Dil düğmesi, açık olan sayfanın öbür dildeki karşılığına gider.

- Doldurulması gereken yer tutucuların listesi: [`DOLDURULACAKLAR.md`](DOLDURULACAKLAR.md)

## 1. Kurulum (bilgisayarınızda)

Gerekenler: [Node.js](https://nodejs.org) 22.23 veya üstü.

```bash
npm install        # ilk seferde, bağımlılıkları kurar
npm run dev        # http://localhost:4321 adresinde canlı önizleme
npm run build      # yayına hazır çıktıyı dist/ klasörüne üretir
npm run preview    # dist/ klasörünü yerelde gösterir
```

## 2. Klasörler

| Yol | Ne var |
|---|---|
| `src/content/` | Düzenli güncellenen içerik: `projects`, `events`, `calls`, `news`, `partners`, `team` |
| `src/i18n/tr.json`, `en.json` | Sayfalardaki sabit metinler (başlıklar, açıklamalar, düğmeler) |
| `src/i18n/routes.ts` | Sayfa adresleri (iki dil) |
| `src/styles/tokens.css` | Renkler, yazı tipleri, boşluklar, köşe yuvarlaklıkları |
| `src/legal/kvkk.tr.md`, `kvkk.en.md` | KVKK Aydınlatma Metni |
| `src/site.config.ts` | Form ve bülten ayarları, harita konumu |
| `public/` | Olduğu gibi yayına giden dosyalar: görseller, `api/contact.php`, `.htaccess`, `robots.txt` |
| `src/views/`, `src/components/` | Sayfa ve bileşen kodu |

## 3. İçerik ekleme

Her kayıt **iki dosyadır**: Türkçesi `tr/`, İngilizcesi `en/` klasöründe, **aynı dosya adıyla**. Dosya adı sayfa adresinde görünür; küçük harf, Türkçe karakter ve boşluk olmadan yazın (ör. `geri-donusum-atolyesi.md`).

En kolay yol: aynı klasördeki bir dosyayı kopyalayıp `---` çizgileri arasındaki alanları değiştirmek. `#` ile başlayan kısımlar açıklamadır, silebilirsiniz.

### Yeni etkinlik (takvim)
`src/content/events/tr/2027-04-10-okuma-aksami.md`:
```markdown
---
title: "Okuma akşamı"
start: 2027-04-10T18:30:00+03:00
end: 2027-04-10T20:30:00+03:00      # isteğe bağlı
location: "Kütüphane, Tepebaşı"
area: kultur                         # egitim | dayanisma | kultur | cevre
---
Etkinliğin kısa açıklaması buraya.
```
Aynısını İngilizce olarak `src/content/events/en/2027-04-10-okuma-aksami.md` dosyasına yazın. Etkinlik takvimde alan rengiyle görünür, ana sayfada "Yaklaşan etkinlikler"e girer, kendi sayfası ve **takvime ekle (.ics)** dosyası otomatik oluşur. Ocak–Mart 2027 kayıtları (`sample: true`) örnektir; gerçek etkinlikler girilince silin.

### Yeni açık çağrı (Fırsatlar)
`src/content/calls/tr/<ad>.md`:
```markdown
---
title: "Gençlik değişimi: İklim ve biz"
scope: international        # local (Eskişehir'de) | international (Uluslararası)
kind: "Gençlik değişimi"
deadline: 2027-02-15        # son başvuru tarihi
place: "Bonn, Almanya"
dates: "10–17 Nisan 2027"
applyUrl: "https://forms.gle/..."   # isteğe bağlı; yoksa "Başvur" İletişim formuna gider
---
```
Ana sayfada her sütunda son başvuru tarihi en yakın iki çağrı görünür.

### Yeni haber veya duyuru
`src/content/news/tr/<ad>.md`:
```markdown
---
title: "Haberin başlığı"
type: news                  # news (haber) | announcement (duyuru)
date: 2027-01-05
summary: "Bir iki cümlelik özet."
featured: false             # true yapılan en yeni kayıt "öne çıkan haber" olur
image: "/images/haberler/ornek.webp"   # isteğe bağlı
imageAlt: "Görselde ne olduğu"
---
Haberin metni. Paragraflar arasında bir boş satır bırakın.
```

### Yeni proje
`src/content/projects/tr/<ad>.md` — örnek olarak `green-mind.md` dosyasını kopyalayın. Önemli alanlar:
- `kind`: `local` (yerel), `intl` (uluslararası) ya da `mixed` (karma) — kartın rengini belirler.
- `tag` ve `summary`: ana sayfa karuselindeki kart için.
- `steps`: proje adımları; her adımın `type` değeri `local` (yerel faaliyet), `intl` (uluslararası hareketlilik) ya da `out` (proje çıktısı).
- `order`: sıralama (küçük sayı önce).

### Kurumlar ve ekip
- `src/content/partners/tr/<ad>.json`: `scope` `local` ya da `international`. Yerel kurumda `showOnHome: true` ana sayfadaki kartpostalda gösterir. Logo için `public/images/logolar/` altına dosya koyup `"logo": "/images/logolar/kurum.webp"` yazın.
- `src/content/team/tr/<ad>.json`: `name`, `role`, `photo` (ör. `"/images/ekip/ad.webp"`), `order`.

### Görseller
Fotoğrafları `public/images/` altına **WebP** biçiminde (en fazla ~1600 px genişlik) koyun. Görsel eklenmeyen yerlerde pastel renkli yer tutucular görünür.

### Sayfa metinleri
Başlık ve açıklamalar `src/i18n/tr.json` ve `en.json` dosyalarında, sayfa adına göre gruplanmıştır (`ana-sayfa`, `hakkimizda`, …). Anahtarları değiştirmeden yalnızca metni düzenleyin.

## 4. Formlar

Ayarlar `src/site.config.ts` dosyasında:
- **HostGator (varsayılan):** `contact.provider: 'php'`. E-postalar `public/api/contact.php` ile gönderilir. Dosyanın başındaki alıcı adreslerini kontrol edin. `$FROM` adresi alan adınıza ait olmalı (ör. `no-reply@moderngelisim.org.tr`).
- **Vercel ya da PHP'siz sunucu:** [Formspree](https://formspree.io)'de form açın, `provider: 'formspree'` ve `formspreeId` değerini girin.
- **Bülten:** şimdilik adresler e-posta olarak gelir (`newsletter.provider: 'form'`). Mailchimp ya da Brevo kullanmak için `provider` ve servisin "embedded form" adresini (`actionUrl`) girin.

Bot koruması: formlarda görünmeyen bir tuzak alanı (honeypot) ve 3 saniyeden hızlı gönderimleri eleyen bir kontrol var.

## 5. Yayına alma

### A. GitHub + cPanel (önerilen)
1. Kod GitHub deposunun `main` dalına gönderilir.
2. `.github/workflows/deploy.yml` siteyi GitHub'da derler ve `dist/` içeriğini `deploy` dalına koyar (`.cpanel.yml` dahil).
3. `deploy/.cpanel.yml` içindeki `DEPLOYPATH` sitenin belge kökü olmalı (şu an `/home1/uejnbpte/moderngelisim.org.tr/`).
4. cPanel → **Git™ Version Control** → **Create**: depo adresini girin (özel depo için cPanel'in SSH anahtarını GitHub'da "Deploy key" olarak ekleyin), sonra **Manage** → **Basic Information** bölümünden dalı `deploy` seçin.
5. Otomatik yayın: cPanel → **Security** → **Manage API Tokens** ile bir anahtar oluşturun. GitHub'da depo → **Settings** → **Secrets and variables** → **Actions** altına `CPANEL_HOST` (sunucu adı, örn. `gator1234.hostgator.com`), `CPANEL_USER` (`uejnbpte`) ve `CPANEL_TOKEN` (anahtar) ekleyin. Bundan sonra `main`'e her gönderimde site kendiliğinden yayınlanır.
6. Secret'lar yoksa yayın elle yapılır: **Pull or Deploy** → **Update from Remote**, ardından **Deploy HEAD Commit**.

### B. FTP ile elle
`npm run build` çalıştırın ve `dist/` klasörünün **içindekileri** (klasörün kendisini değil) FTP ile `public_html/` içine yükleyin. `.htaccess` gizli dosyadır; FTP programınızda gizli dosyaları göster seçeneğini açın.

### C. Vercel
Depoyu Vercel'e bağlayın: Framework **Astro**, Build `npm run build`, Output `dist`. Ortam değişkeni `SITE_URL` = yayın adresi. Vercel PHP çalıştırmaz; formlar için Formspree'yi seçin (bkz. 4).

Alan adı değişirse: `SITE_URL` (workflow içinde ve Vercel'de) ve `public/robots.txt` içindeki sitemap adresi.

## 6. Kalite notları
- Erişilebilirlik: gerçek düğme/bağlantı/etiketler, görünür odak halkası, `lang` özniteliği, karusel/takvim/filtre/SSS klavyeyle kullanılabilir, hareket azaltma tercihinde kayma animasyonları kapalı.
- SEO: her sayfada başlık, açıklama, Open Graph görseli, `hreflang` (tr/en), `sitemap-index.xml`, `robots.txt`, dernek için JSON-LD (`NGO`).
- Lighthouse (yerel ölçüm, mobil): tüm sayfalarda performans 94–100, erişilebilirlik / en iyi uygulamalar / SEO 100.
