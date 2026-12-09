import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.studioromanabaiocco.it';

const pages: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/studio', priority: 0.8 },
  { path: '/servizi/consulenza', priority: 0.8 },
  { path: '/servizi/paghe', priority: 0.8 },
  { path: '/servizi/amministrazione', priority: 0.8 },
  { path: '/modulistica', priority: 0.7 },
  { path: '/contatti', priority: 0.7 },
  { path: '/privacy', priority: 0.3 },
];

// Generated at build time, so lastmod follows each deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pages.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }));
}
