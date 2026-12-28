import { detailPath, type Lang } from '../i18n/routes';
import { byLang } from './content';

/**
 * Proje kayıtlarından uluslararası ağ bilgisi: ortak ülkeler (proje sayısıyla), ortak kuruluşlar, ilk yıl.
 * Künye alanlarından okunur: "Katılımcı ülkeler", "Koordinatör", "Ortaklar".
 */
export async function network(lang: Lang) {
  const projects = (await byLang('projects', lang)).filter((p) => p.data.kind !== 'local');
  const fact = (p: any, labels: string[]) => p.data.facts.find((f: any) => labels.includes(f.label))?.value as string | undefined;
  const countries = new Map<string, number>();
  const orgs = new Map<string, string>();
  const byCountry = new Map<string, { title: string; href: string; years: string }[]>();
  for (const p of projects) {
    fact(p, ['Katılımcı ülkeler', 'Participating countries'])?.split(' · ').forEach((c) => {
      if (c === 'Türkiye') return;
      countries.set(c, (countries.get(c) ?? 0) + 1);
      if (!byCountry.has(c)) byCountry.set(c, []);
      byCountry.get(c)!.push({ title: p.data.title, href: detailPath('projects', p.slug, lang), years: p.data.years });
    });
    const co = fact(p, ['Koordinatör', 'Coordinator']);
    if (co) { const m = co.match(/^(.*) \((.*)\)$/); if (m) orgs.set(m[1].trim(), m[2]); }
    fact(p, ['Ortaklar', 'Partners'])?.split(' · ').forEach((x) => { const m = x.match(/^(.*?) \(([^,)]*)/); if (m) orgs.set(m[1].trim(), m[2]); });
  }
  const years = projects.map((p) => parseInt(p.data.years, 10)).filter((n) => !isNaN(n));
  return {
    projectCount: projects.length,
    countries: [...countries].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], lang)),
    orgs: [...orgs].sort((a, b) => a[0].localeCompare(b[0], lang)),
    projectsBy: Object.fromEntries([...byCountry].map(([c, l]) => [c, l.sort((a, b) => b.years.localeCompare(a.years))])),
    firstYear: years.length ? Math.min(...years) : null,
  };
}

/** Harita paneli ve ülke etiketleri için ortak kimlik: "pm-romanya" gibi. */
export const countryId = (name: string) => 'pm-' + name.normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
