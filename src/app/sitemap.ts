import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/work', '/services', '/creator', '/about', '/contact', ...projects.map((p) => `/work/${p.slug}`)].map(
    (p) => ({ url: site.url + p })
  );
}
