import { getCollection, type CollectionKey } from 'astro:content';
import type { Lang } from '../i18n/routes';

export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}
/** Bir koleksiyonun istenen dildeki kayıtları, slug eklenmiş olarak. */
export async function byLang<C extends CollectionKey>(collection: C, lang: Lang) {
  const all = await getCollection(collection, (e) => e.id.startsWith(lang + '/'));
  return all.map((e) => ({ ...e, slug: splitId(e.id).slug }));
}
export const byOrder = (a: { data: { order?: number } }, b: { data: { order?: number } }) =>
  (a.data.order ?? 100) - (b.data.order ?? 100);

/** Tarih ya da metin: tarihse sıralama için zaman damgası, değilse sona. */
export const ts = (v: Date | string) => (v instanceof Date ? v.getTime() : Number.MAX_SAFE_INTEGER);
