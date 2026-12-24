import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import CtaBand from '../../../components/CtaBand';
import FaqList from '../../../components/FaqList';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import { getProductBySlug, products } from '../../../lib/products';
import { buildDetailMetadata, productJsonLd } from '../../../lib/seo';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product not found | Flora Technologies', robots: { index: false } };
  return buildDetailMetadata({
    path: `/products/${product.slug}`,
    title: product.name,
    metaTitle: product.metaTitle,
    description: product.summary,
    metaDescription: product.metaDescription,
    imageUrl: product.screenshot,
    imageAlt: `Home page of ${product.name}`,
  });
}

export default function ProductDetail({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <PageHeader
        trail={[
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
        title={product.name}
        lead={product.summary}
      >
        <a href={product.url} className="button button-primary" target="_blank" rel="noopener">
          Visit {product.host}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </PageHeader>

      <section className="section">
        <div className="wrap">
          <div className="work-shot case-shot">
            <Image
              src={product.screenshot}
              alt={`Home page of ${product.name}`}
              width={1350}
              height={648}
              priority
              sizes="(max-width: 1280px) 100vw, 1184px"
            />
          </div>
        </div>
        <div className="wrap split split-main">
          <div className="prose">
            <h2>Why we built it</h2>
            {product.intro.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <aside className="facts">
            <dl>
              <div>
                <dt>Price</dt>
                <dd>{product.price}</dd>
                {product.priceNote && <dd className="facts-note">{product.priceNote}</dd>}
              </div>
              <div>
                <dt>Free trial</dt>
                <dd>{product.trial}</dd>
              </div>
              <div>
                <dt>Works on</dt>
                <dd>{product.platforms}</dd>
              </div>
              <div>
                <dt>Plans</dt>
                <dd>
                  <a href={product.pricingUrl} target="_blank" rel="noopener">
                    See current pricing
                    <span className="visually-hidden"> on {product.host} (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>What it does</h2>
          </div>
          <ul className="service-list">
            {product.features.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-spaced">
          <div className="facts">
            <h2>Made for</h2>
            <ul>
              {product.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="facts">
            <h2>Common questions</h2>
            <FaqList items={product.faqs} />
          </div>
        </div>
      </section>

      {others.map((other) => (
        <section key={other.slug} className="section section-ruled next-case">
          <div className="wrap">
            <p>Also from Flora Technologies</p>
            <h2>
              <Link href={`/products/${other.slug}`}>{other.name}</Link>
            </h2>
            <p>{other.summary}</p>
          </div>
        </section>
      ))}
      <CtaBand
        title={`Questions about ${product.name}?`}
        text="We make it, so ask us directly. We can show you how it works and help you choose a plan."
      />
    </>
  );
}
