import { notFound } from 'next/navigation';
import Link from 'next/link';
import CtaBand from '../../../components/CtaBand';
import FaqList from '../../../components/FaqList';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import ProductGallery from '../../../components/ProductGallery';
import WorkIndex from '../../../components/WorkIndex';
import { getPortfolioList, getServiceBySlug, getServices } from '../../../lib/api';
import { presentCase } from '../../../lib/portfolio';
import { getProductsForService } from '../../../lib/products';
import { buildDetailMetadata, getSiteUrl, serviceJsonLd } from '../../../lib/seo';
import { getServiceContent, orderServices, serviceLabel } from '../../../lib/serviceContent';

export const revalidate = 60;

export async function generateStaticParams() {
  const list = await getServices();
  return list.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service not found | Flora Technologies', robots: { index: false } };
  const content = getServiceContent(service.slug);
  // Titles written in the admin panel win over the ones in code.
  return buildDetailMetadata({
    path: `/services/${service.slug}`,
    title: service.title,
    metaTitle: service.metaTitle || content?.metaTitle,
    description: service.summary,
    metaDescription: service.metaDescription || content?.metaDescription,
    noIndex: service.noIndex,
  });
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const [service, services, portfolio] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getPortfolioList(),
  ]);
  if (!service) return notFound();

  const content = getServiceContent(service.slug);
  const work = portfolio.filter((p) => content?.work.includes(p.slug)).map(presentCase);
  const ready = getProductsForService(service.slug);
  const others = orderServices(services).filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd(service, getSiteUrl())} />
      <PageHeader
        trail={[
          { name: 'Services', path: '/services' },
          { name: serviceLabel(service), path: `/services/${service.slug}` },
        ]}
        title={service.title}
        lead={service.summary}
      />

      <section className="section">
        <div className="wrap split split-main">
          <div className="prose">
            <h2>What we build</h2>
            <p>{service.details}</p>
            {content?.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <Link href="/contact" className="button button-primary">
              Discuss your project
            </Link>
          </div>
          <aside className="facts">
            {service.features.length > 0 && (
              <>
                <h2>What is included</h2>
                <ul>
                  {service.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </>
            )}
            {content && (
              <>
                <h2>A good fit for</h2>
                <ul>
                  {content.suits.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>
      </section>

      {ready.length > 0 && (
        <section className="section section-ruled">
          <div className="wrap split">
            <div className="section-head">
              <h2>Ready to use</h2>
              <p>We also make a product for this. It may be all you need.</p>
            </div>
            <ProductGallery items={ready} />
          </div>
        </section>
      )}

      {work.length > 0 && (
        <section className="section section-tint">
          <div className="wrap">
            <div className="section-head">
              <h2>Related work</h2>
            </div>
            <WorkIndex items={work} />
          </div>
        </section>
      )}

      {content && (
        <section className="section">
          <div className="wrap split">
            <div className="section-head">
              <h2>Common questions</h2>
            </div>
            <FaqList items={content.faqs} />
          </div>
        </section>
      )}

      <section className="section section-ruled">
        <div className="wrap split">
          <h2>Other services</h2>
          <ul className="link-list">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{serviceLabel(s)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
