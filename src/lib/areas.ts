// Dört çalışma alanı: anahtar, sıra ve renk. Sıra icerik dosyalarındaki listelerle aynıdır.
export const AREAS = ['egitim', 'dayanisma', 'kultur', 'cevre'] as const;
export type Area = (typeof AREAS)[number];
export const AREA_BG: Record<Area, string> = {
  egitim: '#F7E7A6',
  dayanisma: '#F6C4AE',
  kultur: '#D8CEF2',
  cevre: '#BFD8C2',
};
export const areaIndex = (a: Area) => AREAS.indexOf(a);
