import type { APIRoute } from 'astro';
import { byLang } from '../../../lib/content';
import { buildIcs } from '../../../lib/ics';
import { detailPath } from '../../../i18n/routes';

export async function getStaticPaths() {
  const items = (await byLang('events', 'en')).filter((e) => !e.data.sample); // örnek etkinlikler yayımlanmaz
  return items.map((entry) => ({ params: { slug: entry.slug }, props: { entry } }));
}
export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props as { entry: Awaited<ReturnType<typeof byLang<'events'>>>[number] };
  const d = entry.data;
  const body = buildIcs({
    uid: 'en-' + entry.slug, title: d.title, start: d.start, end: d.end, location: d.location,
    description: entry.body?.trim() || d.title, url: new URL(detailPath('events', entry.slug, 'en'), site).toString(),
  });
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
