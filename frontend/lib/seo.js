/** @param {string | undefined} base */
export function getSiteUrl(base) {
  const raw = base || process.env.NEXT_PUBLIC_SITE_URL || 'https://www.floratechnologies.in';
  return raw.replace(/\/$/, '');
}

/** @param {string} path */
export function absoluteUrl(path) {
  const base = getSiteUrl();
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

const BRAND = 'Flora Technologies';

/** Used for link previews on any page without its own image. */
export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Flora Technologies: websites, software and AI for growing businesses',
};

/** Add the brand to a page title unless the CMS title already has it. */
export function withBrand(title) {
  return title.includes(BRAND) ? title : `${title} | ${BRAND}`;
}

/**
 * @param {string | undefined} text
 * @param {number} max
 */
export function truncateMetaDescription(text, max = 160) {
  if (!text || typeof text !== 'string') return '';
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

/**
 * @param {{
 *   path: string;
 *   title: string;
 *   metaTitle?: string;
 *   description?: string;
 *   metaDescription?: string;
 *   imageUrl?: string;
 *   imageAlt?: string;
 *   ogType?: 'website' | 'article';
 *   publishedTime?: string | Date | null;
 *   modifiedTime?: string | Date | null;
 *   noIndex?: boolean;
 * }} opts
 */
export function buildDetailMetadata(opts) {
  const {
    path,
    title,
    metaTitle,
    description = '',
    metaDescription,
    imageUrl,
    imageAlt,
    ogType = 'website',
    publishedTime,
    modifiedTime,
    noIndex = false,
  } = opts;

  const canonical = absoluteUrl(path);
  const desc = truncateMetaDescription(metaDescription || description);
  const pageTitle = withBrand(metaTitle || title);
  const ogTitle = metaTitle || title;

  /** @type {import('next').Metadata} */
  const meta = {
    title: pageTitle,
    description: desc || undefined,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : { index: true, follow: true },
    openGraph: {
      title: ogTitle,
      description: desc || undefined,
      url: canonical,
      siteName: 'Flora Technologies',
      type: ogType,
      locale: 'en_IN',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: desc || undefined,
    },
  };

  meta.openGraph.images = [imageUrl ? { url: imageUrl, alt: imageAlt || ogTitle } : DEFAULT_OG_IMAGE];
  meta.twitter.images = [imageUrl || DEFAULT_OG_IMAGE.url];

  if (ogType === 'article' && publishedTime) {
    meta.openGraph.publishedTime = new Date(publishedTime).toISOString();
    if (modifiedTime) {
      meta.openGraph.modifiedTime = new Date(modifiedTime).toISOString();
    }
  }

  return meta;
}

const orgRef = () => ({ '@id': `${getSiteUrl()}/#organization` });

/** Site-wide identity graph. Uses Organization, not LocalBusiness, until there is a street address to publish. */
export function siteJsonLd({ email, phoneE164 }) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: BRAND,
        url: `${siteUrl}/`,
        slogan: 'Naturally Intelligent',
        logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png`, width: 512, height: 512 },
        description:
          'Flora Technologies builds websites, online stores, learning platforms, custom software and AI chatbots for small businesses, startups, educators and researchers.',
        email,
        telephone: `+${phoneE164}`,
        address: { '@type': 'PostalAddress', addressCountry: 'IN' },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: `+${phoneE164}`,
          email,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: BRAND,
        url: `${siteUrl}/`,
        inLanguage: 'en-IN',
        publisher: orgRef(),
      },
    ],
  };
}

/** @param {{ name: string; path: string }[]} trail */
export function breadcrumbJsonLd(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * @param {object} post
 * @param {string} siteUrl
 */
export function blogPostingJsonLd(post, siteUrl) {
  const url = `${siteUrl}/blog/${post.slug}`;
  const img = post.featuredImage;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: truncateMetaDescription(post.metaDescription || post.excerpt, 200),
    datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
    dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
    author: orgRef(),
    publisher: orgRef(),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    ...(img && {
      image: [img],
    }),
  };
}

/**
 * @param {object} service
 * @param {string} siteUrl
 */
export function serviceJsonLd(service, siteUrl) {
  const url = `${siteUrl}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: truncateMetaDescription(service.metaDescription || service.summary, 240),
    provider: orgRef(),
    areaServed: { '@type': 'Country', name: 'India' },
    url,
    ...(service.imageUrl && { image: service.imageUrl }),
  };
}

/** @param {object} product An entry from lib/products.js */
export function productJsonLd(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    description: product.metaDescription,
    applicationCategory: product.applicationCategory,
    operatingSystem: product.operatingSystem,
    url: product.url,
    mainEntityOfPage: absoluteUrl(`/products/${product.slug}`),
    image: absoluteUrl(product.screenshot),
    publisher: orgRef(),
  };
}

/**
 * @param {object} item
 * @param {string} siteUrl
 */
export function portfolioCaseJsonLd(item, siteUrl) {
  const url = `${siteUrl}/portfolio/${item.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: item.title,
    description: truncateMetaDescription(item.metaDescription || item.summary, 240),
    url,
    creator: orgRef(),
    ...(item.screenshot && { image: absoluteUrl(item.screenshot) }),
    ...(item.liveUrl && { sameAs: item.liveUrl }),
  };
}
