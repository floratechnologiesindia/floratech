import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import ClassboDay from '../../../components/ClassboDay';
import CtaBand from '../../../components/CtaBand';
import FaqList from '../../../components/FaqList';
import JsonLd from '../../../components/JsonLd';
import FeatureRows from '../../../components/FeatureRows';
import PageHeader from '../../../components/PageHeader';
import SharedShot from '../../../components/SharedShot';
import { getProductBySlug, products } from '../../../lib/products';
import { buildDetailMetadata, productJsonLd } from '../../../lib/seo';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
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

export default async function ProductDetail({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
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
        <div className="actions">
          {product.trialUrl && (
            <a href={product.trialUrl} className="button button-primary" target="_blank" rel="noopener">
              Start a free trial
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
          <a
            href={product.url}
            className={`button ${product.trialUrl ? 'button-outline' : 'button-primary'}`}
            target="_blank"
            rel="noopener"
          >
            Visit {product.host}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHeader>

      <section className="section">
        <div className="wrap">
          <SharedShot name={product.slug}>
            <div className="work-shot case-shot">
              <Image
                src={product.screenshot}
                alt={`Home page of ${product.name}`}
                width={1350}
                height={648}
                preload
                sizes="(max-width: 1280px) 100vw, 1184px"
              />
            </div>
          </SharedShot>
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
                <dt>Made for</dt>
                <dd>{product.audience}</dd>
              </div>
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
            <h2>Features</h2>
            {product.imageNote && <p>{product.imageNote}</p>}
          </div>
          <FeatureRows items={product.features} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-spaced">
          <h2>Also included</h2>
          <ul className="extras">
            {product.extras.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-ruled">
        <div className="wrap">
          <div className="section-head">
            <h2>Getting started</h2>
          </div>
          <ol className="steps steps-three">
            {product.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Case study: how we built {product.name}</p>
            <h2>{product.caseStudy.title}</h2>
          </div>
          <div className="case-columns">
            <div>
              <h3>The problem</h3>
              <p>{product.caseStudy.problem}</p>
            </div>
            <div>
              <h3>What we built</h3>
              <p>{product.caseStudy.built}</p>
            </div>
            <div>
              <h3>Where it is today</h3>
              <p>{product.caseStudy.today}</p>
            </div>
          </div>
        </div>
      </section>

      {product.slug === 'classbo' ? (
        <section>
          <ClassboDay items={product.examples.items} headingLevel="h3">
            <div className="section-head">
              <h2>{product.examples.title}</h2>
            </div>
          </ClassboDay>
        </section>
      ) : (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>{product.examples.title}</h2>
            </div>
            <ul className="service-list">
              {product.examples.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section section-ruled">
        <div className="wrap split">
          <div className="section-head">
            <h2>Common questions</h2>
          </div>
          <FaqList items={product.faqs} />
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
