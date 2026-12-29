import { notFound } from 'next/navigation';
import Link from 'next/link';
import CtaBand from '../../../components/CtaBand';
import PageHeader from '../../../components/PageHeader';
import ServiceList from '../../../components/ServiceList';
import WorkIndex from '../../../components/WorkIndex';
import { getPortfolioList, getServices } from '../../../lib/api';
import { presentCase } from '../../../lib/portfolio';
import { getIndustryBySlug, industries } from '../../../lib/siteData';
import { buildDetailMetadata } from '../../../lib/seo';

export const revalidate = 60;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getIndustryBySlug(slug);
  if (!item) return { title: 'Page not found | Flora Technologies', robots: { index: false } };
  return buildDetailMetadata({
    path: `/industries/${item.slug}`,
    title: item.title,
    metaTitle: item.metaTitle,
    description: item.description,
  });
}

export default async function IndustryDetail({ params }) {
  const { slug } = await params;
  const item = getIndustryBySlug(slug);
  if (!item) return notFound();

  const [allServices, portfolio] = await Promise.all([getServices(), getPortfolioList()]);
  const services = allServices.filter((s) => item.services.includes(s.slug));
  const work = portfolio.filter((p) => item.work.includes(p.slug)).map(presentCase);

  return (
    <>
      <PageHeader
        trail={[
          { name: 'Who we help', path: '/industries' },
          { name: item.title, path: `/industries/${item.slug}` },
        ]}
        title={item.title}
        lead={item.description}
      />
      <section className="section">
        <div className="wrap split split-main">
          <div className="prose">
            <h2>How we help</h2>
            {item.detail.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <Link href="/contact" className="button button-primary">
              Book a free consultation
            </Link>
          </div>
          <aside className="facts">
            <h2>What clients usually ask for</h2>
            <ul>
              {item.needs.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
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
      {services.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>Services to start with</h2>
            </div>
            <ServiceList services={services} />
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
