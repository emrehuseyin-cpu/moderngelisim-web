// Sayfa anahtarı → her dildeki yol. Dil düğmesi bu tabloyla aynı sayfanın karşılığını bulur.
export const languages = { tr: 'Türkçe', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'tr';

export const routes = {
  home:         { tr: '/',               en: '/en/' },
  about:        { tr: '/hakkimizda/',    en: '/en/about/' },
  whatWeDo:     { tr: '/ne-yapiyoruz/',  en: '/en/what-we-do/' },
  projects:     { tr: '/projeler/',      en: '/en/projects/' },
  calendar:     { tr: '/takvim/',        en: '/en/calendar/' },
  opportunities:{ tr: '/firsatlar/',     en: '/en/opportunities/' },
  news:         { tr: '/haberler/',      en: '/en/news/' },
  partnerships: { tr: '/is-birlikleri/', en: '/en/partnerships/' },
  contact:      { tr: '/iletisim/',      en: '/en/contact/' },
  transparency: { tr: '/seffaflik/',     en: '/en/transparency/' },
  privacy:      { tr: '/kvkk/',          en: '/en/privacy-notice/' },
} as const satisfies Record<string, Record<Lang, string>>;
export type RouteKey = keyof typeof routes;

// Detay sayfaları: koleksiyon → liste sayfası anahtarı. Detay yolu = liste yolu + slug + '/'
export const detailBase = {
  projects: 'projects',
  events: 'calendar',
  news: 'news',
} as const;

export const navOrder: RouteKey[] = [
  'about', 'whatWeDo', 'projects', 'calendar', 'opportunities', 'news', 'partnerships', 'contact',
];

export function path(key: RouteKey, lang: Lang) {
  return routes[key][lang];
}
export function detailPath(kind: keyof typeof detailBase, slug: string, lang: Lang) {
  return routes[detailBase[kind]][lang] + slug + '/';
}
