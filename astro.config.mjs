// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: yayın alan adı. Vercel'de ortam değişkeni olarak da verilebilir.
const site = process.env.SITE_URL || 'https://www.moderngelisim.org.tr';

export default defineConfig({
  site,
  output: 'static',
  // HostGator (Apache) ve Vercel'de /hakkimizda/ → /hakkimizda/index.html olarak çalışır.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-GB' } },
    }),
  ],
});
