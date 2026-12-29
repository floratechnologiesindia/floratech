import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import CtaBand from '../../../components/CtaBand';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import SharedShot from '../../../components/SharedShot';
import { getPortfolioBySlug, getPortfolioList } from '../../../lib/api';
import { presentCase, sectorLabel } from '../../../lib/portfolio';
import { buildDetailMetadata, getSiteUrl, portfolioCaseJsonLd } from '../../../lib/seo';

export const revalidate = 60;

export async function generateStaticParams() {
  const list = await getPortfolioList();
  return list.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = await getPortfolioBySlug(slug);
  if (!found) return { title: 'Case study not found | Flora Technologies', robots: { index: false } };
  const item = presentCase(found);
  return buildDetailMetadata({
    path: `/portfolio/${item.slug}`,
    title: `${item.title} case study`,
    metaTitle: item.metaTitle || undefined,
    description: item.summary,
    imageUrl: item.screenshot || undefined,
    imageAlt: `Home page of the ${item.title} website`,
    metaDescription: item.metaDescription || undefined,
    noIndex: item.noIndex,
  });
}

export default async function PortfolioDetail({ params }) {
  const { slug } = await params;
  const [found, list] = await Promise.all([getPortfolioBySlug(slug), getPortfolioList()]);
  if (!found) return notFound();

  const item = presentCase(found);
  const index = list.findIndex((p) => p.slug === item.slug);
  const next = list.length > 1 ? list[(index + 1) % list.length] : null;

  return (
    <>
      <JsonLd data={portfolioCaseJsonLd(item, getSiteUrl())} />
      <PageHeader
        trail={[
          { name: 'Work', path: '/portfolio' },
          { name: item.title, path: `/portfolio/${item.slug}` },
        ]}
        title={item.title}
        lead={item.summary}
      >
        {item.liveUrl && (
          <a href={item.liveUrl} className="button button-primary" target="_blank" rel="noopener">
            Visit {item.liveHost}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        )}
      </PageHeader>

      <section className="section">
        {item.screenshot && (
          <div className="wrap">
            <SharedShot name={item.slug}>
              <div className="work-shot case-shot">
                <Image
                  src={item.screenshot}
                  alt={`Home page of the ${item.title} website`}
                  width={1350}
                  height={648}
                  preload
                  sizes="(max-width: 1280px) 100vw, 1184px"
                />
              </div>
            </SharedShot>
          </div>
        )}
        <div className="wrap split split-main">
          <div className="prose">
            {item.challenges && (
              <>
                <h2>The challenge</h2>
                <p>{item.challenges}</p>
              </>
            )}
            {item.solution && (
              <>
                <h2>What we built</h2>
                <p>{item.solution}</p>
              </>
            )}
            {item.result && (
              <>
                <h2>The outcome</h2>
                <p>{item.result}</p>
              </>
            )}
          </div>
          <aside className="facts">
            <dl>
              {item.client && (
                <div>
                  <dt>Client</dt>
                  <dd>{item.client}</dd>
                </div>
              )}
              {item.industry && (
                <div>
                  <dt>Sector</dt>
                  <dd>{sectorLabel(item.industry)}</dd>
                </div>
              )}
              {item.liveUrl && (
                <div>
                  <dt>Website</dt>
                  <dd>
                    <a href={item.liveUrl} target="_blank" rel="noopener">
                      {item.liveHost}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </section>

      {next && (
        <section className="section section-ruled next-case">
          <div className="wrap">
            <p>Next project</p>
            <h2>
              <Link href={`/portfolio/${next.slug}`}>{next.title}</Link>
            </h2>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
