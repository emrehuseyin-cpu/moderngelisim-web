# Modern Gelişim Derneği — web sitesi

Astro ile yapılmış iki dilli (Türkçe / İngilizce) statik site. Türkçe adresler `/`, İngilizce adresler `/en/` altındadır.

> Durum: iskelet. Sayfa görünümleri tasarım dosyaları (`tasarim-kaynagi/`, `onizleme/`, `icerik/`) gelince eklenecek. Bu dosya o aşamada tamamlanacak.

## Kurulum
Node.js 22.23 veya üstü gerekir.
```
npm install
npm run dev      # http://localhost:4321
npm run build    # yayına hazır çıktı: dist/
```

## Klasörler
- `src/styles/tokens.css` — renk, yazı tipi ve boşluk değerleri
- `src/i18n/tr.json`, `src/i18n/en.json` — arayüz metinleri
- `src/i18n/routes.ts` — sayfa adresleri (iki dil)
- `src/content/` — düzenli güncellenen içerik: `projects`, `events`, `calls`, `news`, `partners`, `team`
- `src/site.config.ts` — form gönderim ayarı (PHP ya da Formspree)
- `public/api/contact.php` — HostGator için e-posta gönderici

## İçerik ekleme
Her kayıt iki dosyadır, aynı dosya adıyla: `src/content/<koleksiyon>/tr/<ad>.md` ve `src/content/<koleksiyon>/en/<ad>.md`. En kolay yol mevcut bir örnek dosyayı kopyalayıp üst kısmındaki (`---` arası) alanları değiştirmektir. (Ayrıntılı adımlar eklenecek.)

## Yayına alma
- **HostGator:** `npm run build`, sonra `dist/` klasörünün **içindekileri** FTP ile `public_html/` içine yükleyin.
- **Vercel:** depoyu bağlayın; Framework: Astro, Build: `npm run build`, Output: `dist`. Formlar için `src/site.config.ts` içinde `provider: 'formspree'` seçin (Vercel PHP çalıştırmaz).
