// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: yayın alan adı (GitHub Actions / Vercel'de ortam değişkeni olarak verilebilir).
const site = (process.env.SITE_URL || 'https://www.moderngelisim.org.tr').replace(/\/$/, '');

// Türkçe ↔ İngilizce yol önekleri (src/i18n/routes.ts ile aynı). Sitemap'te hreflang eşleri için.
const pairs = [
  ['/hakkimizda/', '/en/about/'], ['/ne-yapiyoruz/', '/en/what-we-do/'], ['/projeler/', '/en/projects/'],
  ['/takvim/', '/en/calendar/'], ['/firsatlar/', '/en/opportunities/'], ['/haberler/', '/en/news/'],
  ['/is-birlikleri/', '/en/partnerships/'], ['/iletisim/', '/en/contact/'], ['/kvkk/', '/en/privacy-notice/'],
];
function alternates(pathname) {
  if (pathname === '/' || pathname === '/en/') return { tr: '/', en: '/en/' };
  for (const [tr, en] of pairs) {
    if (pathname.startsWith(tr)) return { tr: pathname, en: en + pathname.slice(tr.length) };
    if (pathname.startsWith(en)) return { tr: tr + pathname.slice(en.length), en: pathname };
  }
  return null;
}

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      serialize(item) {
        const alt = alternates(new URL(item.url).pathname);
        if (alt) {
          item.links = [
            { lang: 'tr-TR', url: site + alt.tr },
            { lang: 'en-GB', url: site + alt.en },
            { lang: 'x-default', url: site + alt.tr },
          ];
        }
        return item;
      },
    }),
  ],
});
