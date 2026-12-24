import Link from 'next/link';
import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import { buildDetailMetadata } from '../../lib/seo';

export const metadata = buildDetailMetadata({
  path: '/about',
  title: 'About Us',
  description:
    'Flora Technologies is an Indian web, software and AI company that makes advanced technology simple and useful for small businesses, startups and researchers.',
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: 'About', path: '/about' }]}
        title="Technology that grows with your business"
        lead="Flora Technologies is an Indian web, software and AI company. We work with small businesses, startups, academies and researchers."
      />
      <section className="section">
        <div className="wrap split split-main">
          <div className="prose">
            <h2>What “Naturally Intelligent” means</h2>
            <p>
              We believe technology should feel natural to use. A customer should find what they came for without
              thinking about the website, and your team should be able to run it without calling a developer every week.
            </p>
            <p>
              That idea shapes how we work. We start from what your business needs to do, choose the simplest technology
              that does it well, and build so that you can add to it later.
            </p>
            <h2>Our own products</h2>
            <p>
              We also build and run software of our own. <Link href="/products/classbo">Classbo</Link> helps coaching
              classes manage courses, tests and fees, and <Link href="/products/aivert">AiVert</Link> gives teams a
              shared inbox for WhatsApp Business.
            </p>
            <h2>Our mission</h2>
            <p>
              To make advanced technology simple, affordable and useful for growing organisations, and to build digital
              products that help them do better work over the long term.
            </p>
            <Link href="/portfolio" className="button button-primary">
              See our work
            </Link>
          </div>
          <aside className="facts">
            <h2>What we work on</h2>
            <ul>
              <li><Link href="/services/static-dynamic-websites">Business websites</Link></li>
              <li><Link href="/services/ecommerce-development">Online stores</Link></li>
              <li><Link href="/services/lms-crm-enterprise-platforms">Learning platforms and CRMs</Link></li>
              <li><Link href="/services/ai-chatbot-solutions">AI chatbots</Link></li>
              <li><Link href="/services/digital-marketing-seo">SEO and digital marketing</Link></li>
              <li><Link href="/services/phd-scientist-portfolio-websites">Academic portfolios</Link></li>
            </ul>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
