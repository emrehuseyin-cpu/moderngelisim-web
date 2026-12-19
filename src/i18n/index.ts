import tr from './tr.json';
import en from './en.json';
import type { Lang } from './routes';

const dict = { tr, en } as const;
const get = (d: unknown, key: string) =>
  key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), d);

/**
 * Metin sözlüğü. Anahtarlar sayfa adıyla başlar: t('ana-sayfa.h1a'), t('ortak.slogan'), t('ui.skip').
 * Bulunamayan anahtar olduğu gibi döner; böylece eksik çeviri sayfada görünür.
 */
export function useT(lang: Lang) {
  const d = dict[lang];
  const t = (key: string): string => {
    const v = get(d, key);
    return typeof v === 'string' ? v : key;
  };
  t.raw = <T = unknown>(key: string): T => get(d, key) as T;
  return t;
}

const pad = (n: number) => String(n).padStart(2, '0');
const IST = 'Europe/Istanbul';
function parts(date: Date) {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: IST, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(date).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month - 1, d: +p.day, hh: +p.hour, mm: +p.minute };
}
export { parts as dateParts };

/** Saat: TR "18.30", EN "6:30 pm" (tasarımdaki biçim). */
export function formatTime(date: Date, lang: Lang) {
  const { hh, mm } = parts(date);
  if (lang === 'tr') return `${pad(hh)}.${pad(mm)}`;
  const h12 = hh % 12 || 12;
  return `${h12}:${pad(mm)} ${hh < 12 ? 'am' : 'pm'}`;
}
/** Uzun tarih: "9 Ocak 2027" / "9 January 2027". Metin verilirse aynen döner ("[TARİH]"). */
export function formatDate(v: Date | string, lang: Lang, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!(v instanceof Date)) return v;
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { timeZone: IST, ...opts }).format(v);
}
/** Kısa son başvuru tarihi: "15 Şub" / "15 Feb". */
export function formatShort(v: Date | string, lang: Lang) {
  return formatDate(v, lang, { day: 'numeric', month: 'short' });
}
