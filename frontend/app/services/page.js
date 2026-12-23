import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import ServiceList from '../../components/ServiceList';
import { getServices, REVALIDATE_SECONDS } from '../../lib/api';
import { buildDetailMetadata } from '../../lib/seo';

export const revalidate = REVALIDATE_SECONDS;

export const metadata = buildDetailMetadata({
  path: '/services',
  title: 'Web, Software, AI and SEO Services',
  description:
    'Website development, e-commerce, LMS and CRM platforms, custom software, AI chatbots, SEO and academic portfolios from Flora Technologies, India.',
});

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHeader
        trail={[{ name: 'Services', path: '/services' }]}
        title="Services"
        lead="We design, build and promote digital products, from a first business website to a complete learning platform."
      />
      <section className="section">
        <div className="wrap">
          <ServiceList services={services} headingLevel="h2" />
        </div>
      </section>
      <CtaBand title="Not sure which service you need?" text="Describe the problem and we will suggest a sensible place to start. The first consultation is free." />
    </>
  );
}
