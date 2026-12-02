import { siteUrl } from '../lib/site';

const paths = ['/', '/work', '/services', '/about', '/assessment', '/contact', '/privacy'];

export default function sitemap() {
  const lastModified = new Date('2026-12-02');
  return paths.map((path) => ({
    url: new URL(path, siteUrl).href,
    lastModified,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
