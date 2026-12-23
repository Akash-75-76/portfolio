import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/content';
import { siteUrl } from '@/lib/admin';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getSite();
  return [{ url: siteUrl }, ...projects.filter((p) => p.featured).map((p) => ({ url: `${siteUrl}/work/${p.slug}` }))];
}
