import Link from 'next/link';
import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import { industries } from '../../lib/siteData';
import { buildDetailMetadata } from '../../lib/seo';

export const metadata = buildDetailMetadata({
  path: '/industries',
  title: 'Who We Help: MSMEs, Startups and Researchers',
  description:
    'How Flora Technologies works with small and medium businesses, startups, researchers and blockchain teams, and what each usually needs first.',
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: 'Who we help', path: '/industries' }]}
        title="Who we help"
        lead="A shop owner, a founder and a scientist need different things from a website. Find the one closest to you."
      />
      <section className="section">
        <div className="wrap">
          <ul className="audience-list audience-list-wide">
            {industries.map((item) => (
              <li key={item.slug}>
                <h2>
                  <Link href={`/industries/${item.slug}`}>{item.title}</Link>
                </h2>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
