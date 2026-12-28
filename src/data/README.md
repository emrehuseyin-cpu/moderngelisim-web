# hero-photos.json

Ana sayfanın üst bölümünde (hero) Eskişehir panoramasının üzerine yerleşen fotoğraf kolajı.
Boş bırakılırsa yalnızca panorama görünür. En fazla 3 fotoğraf kullanılır. Örnek:

```json
[
  { "src": "/images/hero/atolye.jpg", "alt": "Eskişehir'de bir atölyeden kare" },
  { "src": "/images/hero/degisim.jpg", "alt": "Gençlik değişiminde katılımcılar" },
  { "src": "/images/hero/sergi.jpg", "alt": "Proje sergisinden bir görünüm" }
]
```

Fotoğrafları `public/images/hero/` klasörüne koyun (yatay ya da kare, en az 800 px).


# seffaflik.json — Şeffaflık sayfası

Dernekler Yönetmeliği ve şeffaflık için yayımlanan belgeler. PDF'leri `public/belgeler/` klasörüne koyun.

- `faaliyetRaporlari`: `{ "yil": 2025, "dosya": "/belgeler/faaliyet-raporu-2025.pdf" }` — her yıl için bir satır ekleyin.
- `maliBilgiler`: `tur` → `bilanco` (bilanço + gelir tablosu) ya da `isletme` (işletme hesabı özeti).
- `tuzuk`: güncel tüzük PDF'i ve son değişiklik tarihi (ör. "2024-05-12").
- `yonetimKurulu` / `denetimKurulu`: `gorev` → `baskan`, `baskanYardimcisi`, `sekreter`, `sayman`, `uye`, `yedek`; `ad` → ad soyad.
- `genelKurul`: `{ "tarih": "2025-03-15", "baslik": "Olağan genel kurul kararları", "dosya": "/belgeler/genel-kurul-2025.pdf" }`.
- `banka`: bağış hesabı. IBAN boşsa bu kutu görünmez.

Dosyası boş olan satırlar sitede "yakında" olarak görünür; yeni yıl eklemek için satırı kopyalayın.

# yerel-harita.json — Eskişehir'de neredeyiz

İlçe adı → faaliyet listesi. Bir ilçeye en az bir faaliyet yazınca haritada renklenir.

```json
"Odunpazarı": [
  { "baslik": "Kadın kooperatifiyle el sanatları atölyesi", "baslikEn": "Craft workshop with a women's cooperative", "yer": "Akarbaşı Mah.", "alan": "kultur", "baglanti": "/takvim/" }
]
```

`alan`: `egitim`, `dayanisma`, `kultur`, `cevre`.

# yerel-rakamlar.json — yerel rakamlar

Ana sayfadaki "Eskişehir'de" bölümünde görünen sayılar. `null` olanlar gösterilmez.

# yerel-fotograflar.json — yerel fotoğraf şeridi

`{ "src": "/images/yerel/atolye.jpg", "alt": "Açıklama", "altEn": "Description" }` — en fazla 4. Boşsa fotoğraf yerleri boş çerçeve olarak görünür.

# sosyal.json — sosyal medya

Hesap adreslerinin tamamını yazın (ör. "https://instagram.com/moderngelisim"). Boş olanlar footer'da görünmez.


# alan-fotograflari.json — Ne yapıyoruz fotoğrafları

Her çalışma alanı için bir fotoğraf: `"egitim": "/images/alanlar/atolye.jpg"`. Boşsa çerçeve boş görünür.
