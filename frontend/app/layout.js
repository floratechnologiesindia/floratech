import './globals.css';
import localFont from 'next/font/local';
import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '../components/JsonLd';
import SiteNav from '../components/SiteNav';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  contactMailto,
  contactTelHref,
  contactWhatsAppHref,
} from '../lib/contactInfo';
import { getServices } from '../lib/api';
import { orderServices, serviceLabel } from '../lib/serviceContent';
import { products } from '../lib/products';
import { industries } from '../lib/siteData';
import { DEFAULT_OG_IMAGE, getSiteUrl, siteJsonLd } from '../lib/seo';

const display = localFont({
  src: './fonts/marcellus-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-display',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const body = localFont({
  src: './fonts/figtree-latin-wght-normal.woff2',
  weight: '300 900',
  variable: '--font-body',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// Only needed for the rupee sign, so it is not preloaded.
const bodyExt = localFont({
  src: './fonts/figtree-latin-ext-wght-normal.woff2',
  weight: '300 900',
  variable: '--font-body-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+20A0-20C0' }],
});

const siteUrl = getSiteUrl();
const description =
  'Flora Technologies builds websites, online stores, learning platforms and AI chatbots for small businesses, startups, educators and researchers in India.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Flora Technologies | Websites, software and AI for growing businesses',
  description,
  applicationName: 'Flora Technologies',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/flora-logo-only.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  authors: [{ name: 'Flora Technologies', url: siteUrl }],
  publisher: 'Flora Technologies',
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Flora Technologies',
    title: 'Flora Technologies',
    description,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
};

export const viewport = { themeColor: '#16392a' };

export default async function RootLayout({ children }) {
  const services = orderServices(await getServices());

  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${bodyExt.variable}`}>
      <body>
        <JsonLd data={siteJsonLd({ email: CONTACT_EMAIL, phoneE164: CONTACT_PHONE_E164 })} />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap site-header-inner">
            <Link href="/" className="brand" aria-label="Flora Technologies, home">
              <Image src="/flora-logo-only.svg" alt="" width={44} height={42} priority unoptimized />
              <span className="brand-name">
                Flora <span>Technologies</span>
              </span>
            </Link>
            <SiteNav />
          </div>
        </header>
        <main id="content">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-about">
              <p className="footer-name">Flora Technologies</p>
              <p>Naturally Intelligent. Websites, software and AI for growing businesses, made in India.</p>
            </div>
            <nav aria-label="Services">
              <h2>Services</h2>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{serviceLabel(s)}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Company">
              <h2>Company</h2>
              <ul>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/portfolio">Work</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                {industries.map((i) => (
                  <li key={i.slug}>
                    <Link href={`/industries/${i.slug}`}>{i.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2>Contact</h2>
              <ul>
                <li><a href={contactTelHref}>{CONTACT_PHONE_DISPLAY}</a></li>
                <li><a href={contactWhatsAppHref}>WhatsApp</a></li>
                <li><a href={contactMailto} className="break">{CONTACT_EMAIL}</a></li>
                <li><Link href="/contact">Contact form</Link></li>
              </ul>
              <nav aria-label="Products" className="footer-products">
                <h2>Products</h2>
                <ul>
                  {products.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`}>{p.name}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <div className="wrap footer-base">
            <p>© {new Date().getFullYear()} Flora Technologies. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
