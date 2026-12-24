import { getServices, getPortfolioList, getBlogPosts } from '../lib/api';
import { products } from '../lib/products';
import { industries } from '../lib/siteData';
import { getSiteUrl } from '../lib/seo';

function toLastMod(...candidates) {
  for (const c of candidates) {
    if (!c) continue;
    const d = c instanceof Date ? c : new Date(c);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return undefined;
}

// Rebuild with the CMS so new pages are listed without a deploy.
export const revalidate = 3600;

export default async function sitemap() {
  const siteUrl = getSiteUrl();
  const [services, portfolio, posts] = await Promise.all([getServices(), getPortfolioList(), getBlogPosts()]);

  const entries = [
    '/',
    '/services',
    '/products',
    '/portfolio',
    '/industries',
    '/about',
    '/blog',
    '/contact',
  ].map((path) => ({
    url: `${siteUrl}${path}`,
  }));

  products.forEach((p) => {
    entries.push({
      url: `${siteUrl}/products/${p.slug}`,
    });
  });

  industries.forEach((i) => {
    entries.push({
      url: `${siteUrl}/industries/${i.slug}`,
    });
  });

  services
    .filter((s) => !s.noIndex)
    .forEach((s) => {
      entries.push({
        url: `${siteUrl}/services/${s.slug}`,
        lastModified: toLastMod(s.updatedAt, s.createdAt),
      });
    });

  portfolio
    .filter((item) => !item.noIndex)
    .forEach((item) => {
      entries.push({
        url: `${siteUrl}/portfolio/${item.slug}`,
        lastModified: toLastMod(item.updatedAt, item.createdAt),
      });
    });

  posts
    .filter((post) => !post.noIndex)
    .forEach((post) => {
      entries.push({
        url: `${siteUrl}/blog/${post.slug}`,
        lastModified: toLastMod(post.updatedAt, post.publishedAt),
      });
    });

  return entries;
}
