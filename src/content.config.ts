import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * İçerik koleksiyonları. Her kayıt iki dosyadır:
 *   src/content/<koleksiyon>/tr/<ad>.md   ve   src/content/<koleksiyon>/en/<ad>.md
 * Aynı dosya adı = aynı kaydın iki dildeki hali (dil düğmesi buna göre eşleşir).
 */
const area = z.enum(['egitim', 'dayanisma', 'kultur', 'cevre']);
// Tarih alanları: gerçek tarih (2027-02-15) ya da henüz belli değilse metin ("[TARİH]")
const dateOrText = z.union([z.date(), z.string()]);
const md = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });
const json = (name: string) => glob({ pattern: '**/*.json', base: `./src/content/${name}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['local', 'intl', 'mixed']),
    years: z.string(),
    program: z.string(),
    tag: z.string(),
    summary: z.string(),
    description: z.string(),
    area: area.optional(),
    order: z.number().default(100),
    showOnProjectsPage: z.boolean().default(true),
    showOnHome: z.boolean().default(true),
    website: z.string().url().optional(),
    websiteLabel: z.string().optional(),
    // Kapak fotoğrafı (kartlarda ve proje sayfasında) ve galeri. Dosyalar public/images/projeler/<proje>/ altına.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string().default('') })).default([]),
    // Proje çıktıları: kitapçık, video, rehber, sergi vb. url ya da public/ altındaki dosya
    outputs: z.array(z.object({
      title: z.string(),
      type: z.string().optional(),
      description: z.string().optional(),
      url: z.string().optional(),
    })).default([]),
    // Ek bağlantılar: proje sitesi dışındaki sayfalar (sosyal medya, sonuç platformu, basın)
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    steps: z.array(z.object({
      type: z.enum(['local', 'intl', 'out']),
      date: z.string(),
      title: z.string(),
      place: z.string(),
    })).default([]),
  }),
});

const events = defineCollection({
  loader: md('events'),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    location: z.string(),
    area,
    sample: z.boolean().default(false),
  }),
});

const calls = defineCollection({
  loader: md('calls'),
  schema: z.object({
    title: z.string(),
    scope: z.enum(['local', 'international']),
    kind: z.string(),
    deadline: dateOrText,
    place: z.string(),
    dates: z.string(),
    order: z.number().default(100),
    applyUrl: z.string().optional(),
    project: z.string().optional(), // ilgili projenin dosya adı (ör. green-mind)
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: md('news'),
  schema: z.object({
    title: z.string(),
    type: z.enum(['news', 'announcement']),
    date: dateOrText,
    summary: z.string(),
    featured: z.boolean().default(false),
    project: z.string().optional(), // ilgili projenin dosya adı (ör. green-mind)
    order: z.number().default(100),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const partners = defineCollection({
  loader: json('partners'),
  schema: z.object({
    name: z.string(),
    scope: z.enum(['local', 'international']),
    type: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    logo: z.string().optional(),
    url: z.string().optional(),
    order: z.number().default(100),
    showOnHome: z.boolean().default(false),
  }),
});

const team = defineCollection({
  loader: json('team'),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { projects, events, calls, news, partners, team };
