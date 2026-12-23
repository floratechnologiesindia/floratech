import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import WorkGallery from '../../components/WorkGallery';
import WorkIndex from '../../components/WorkIndex';
import { getPortfolioList, REVALIDATE_SECONDS } from '../../lib/api';
import { arrangeCases } from '../../lib/portfolio';
import { buildDetailMetadata } from '../../lib/seo';

export const revalidate = REVALIDATE_SECONDS;

export const metadata = buildDetailMetadata({
  path: '/portfolio',
  title: 'Our Work: Websites and Learning Platforms',
  description:
    'Client projects by Flora Technologies: business websites, an online jewellery catalogue, exam and language learning platforms, and a research portfolio.',
});

export default async function PortfolioPage() {
  const { shown, rest } = arrangeCases(await getPortfolioList());
  return (
    <>
      <PageHeader
        trail={[{ name: 'Work', path: '/portfolio' }]}
        title="Our work"
        lead="Websites and platforms we have built for businesses, academies, a scientist and a charitable trust."
      />
      <section className="section">
        <div className="wrap">
          <WorkGallery items={shown} headingLevel="h2" />
          {rest.length > 0 && <WorkIndex items={rest} headingLevel="h2" />}
        </div>
      </section>
      <CtaBand title="Have a project like one of these?" />
    </>
  );
}
