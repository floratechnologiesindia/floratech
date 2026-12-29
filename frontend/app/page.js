import Link from 'next/link';
import AivertDemo from '../components/AivertDemo';
import ClassboDay from '../components/ClassboDay';
import CtaBand from '../components/CtaBand';
import FaqList from '../components/FaqList';
import GrowingSteps from '../components/GrowingSteps';
import LivingTree from '../components/LivingTree';
import ProjectPlanner from '../components/ProjectPlanner';
import ServiceList from '../components/ServiceList';
import VisitLink from '../components/VisitLink';
import WorkGallery from '../components/WorkGallery';
import WorkIndex from '../components/WorkIndex';
import { getPortfolioList, getServices } from '../lib/api';
import { arrangeCases } from '../lib/portfolio';
import { getProductBySlug } from '../lib/products';
import { serviceLabel } from '../lib/serviceContent';
import { industries, pricingPackages } from '../lib/siteData';
import { buildDetailMetadata } from '../lib/seo';

export const revalidate = 60;

export const metadata = buildDetailMetadata({
  path: '/',
  title: 'Website, Software and AI Development in India',
  description:
    'Flora Technologies builds websites, online stores, learning platforms and AI chatbots for small businesses, educators and researchers in India. Free consultation.',
});

const classbo = getProductBySlug('classbo');
const aivert = getProductBySlug('aivert');

/** Where each tip of the hero tree leads, from left to right. A string is a service slug. */
const treeLinks = [
  'static-dynamic-websites',
  'ecommerce-development',
  'lms-crm-enterprise-platforms',
  'crm-lms-saas-platforms',
  'ai-chatbot-solutions',
  'digital-marketing-seo',
  { href: '/products/aivert', label: 'AiVert, our WhatsApp workspace' },
  { href: '/portfolio', label: 'Our work' },
  { href: '/products/classbo', label: 'Classbo, our coaching app' },
  'phd-scientist-portfolio-websites',
  'blockchain-solutions',
];

const steps = [
  { title: 'Talk', text: 'A free consultation about your business, your customers and what you want the project to do.' },
  { title: 'Plan', text: 'We agree the pages, features, timeline and cost before any work begins.' },
  { title: 'Build', text: 'We design and develop in stages, and you review the work as it takes shape.' },
  { title: 'Launch', text: 'We put it live, check that it works, and stay available for changes and support.' },
];

const faqs = [
  {
    q: 'How much does a website cost?',
    a: 'It depends on the pages and features you need. The Starter plan covers a business website with core pages, a contact form and hosting guidance, and Growth adds SEO, CRM integration and analytics. If neither fits, we can put together a custom plan. You get a quote after a free consultation, before any work begins.',
  },
  {
    q: 'Can I update the website myself?',
    a: 'Yes, if you ask for it. We can set up an admin panel where you edit text, images, products or articles without touching code.',
  },
  {
    q: 'Do you build WhatsApp chatbots?',
    a: 'Yes. We build chatbots for WhatsApp, websites and internal systems. They can answer common questions, collect lead details and hand over to your team.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. We are based in India and work with clients elsewhere online, by email and video call.',
  },
];

export default async function HomePage() {
  const [services, portfolio] = await Promise.all([getServices(), getPortfolioList()]);
  const { shown, rest } = arrangeCases(portfolio);
  const treeItems = treeLinks
    .map((link) => {
      if (typeof link !== 'string') return link;
      const service = services.find((s) => s.slug === link);
      return service && { href: `/services/${service.slug}`, label: serviceLabel(service) };
    })
    .filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1>Websites, software and AI for growing businesses</h1>
            <p className="lead">
              Flora Technologies designs and builds websites, online stores, learning platforms and AI chatbots for
              small businesses, educators and researchers in India and abroad.
            </p>
            <div className="actions">
              <Link href="/contact" className="button button-light">
                Book a free consultation
              </Link>
              <Link href="/portfolio" className="button button-outline-light">
                See our work
              </Link>
            </div>
          </div>
          <LivingTree items={treeItems} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Our own products</h2>
            <p>Software we build and run ourselves, ready to use without a custom project.</p>
          </div>
          <div className="showcase">
            <div>
              <p className="kicker">{aivert.kind}</p>
              <h3>{aivert.name}: try it right here</h3>
              <p>{aivert.summary} Send a message as if you were the customer, and see how a business replies.</p>
              <div className="actions">
                <Link href="/products/aivert" className="button button-primary">
                  See how AiVert works
                </Link>
                <VisitLink url={aivert.url} host={aivert.host} className="button button-outline" />
              </div>
            </div>
            <AivertDemo conversations={aivert.features.filter((f) => f.chat?.[0].from === 'customer')} />
          </div>
        </div>
      </section>

      <section>
        <ClassboDay items={classbo.examples.items}>
          <div className="day-intro">
            <p className="kicker">{classbo.kind}</p>
            <h3>A day with {classbo.name}</h3>
            <p>{classbo.summary}</p>
            <div className="actions">
              <Link href="/products/classbo" className="button button-primary">
                See how Classbo works
              </Link>
              <VisitLink url={classbo.url} host={classbo.host} className="button button-outline" />
            </div>
          </div>
        </ClassboDay>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Work you can visit</h2>
            <p>Read how each project came together, or open the site and judge for yourself.</p>
          </div>
          <WorkGallery items={shown.slice(0, 4)} />
          <WorkIndex items={[...shown.slice(4), ...rest]} />
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>What we do</h2>
            <p>Start with one service, or bring us a project that needs several.</p>
          </div>
          <ServiceList services={services} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="section-head">
            <h2>Who we help</h2>
            <p>The questions differ from one kind of client to the next, so the starting point does too.</p>
          </div>
          <ul className="audience-list">
            {industries.map((item) => (
              <li key={item.slug}>
                <h3>
                  <Link href={`/industries/${item.slug}`}>{item.title}</Link>
                </h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-ruled">
        <div className="wrap">
          <div className="section-head">
            <h2>How a project runs</h2>
          </div>
          <GrowingSteps steps={steps} />
        </div>
      </section>

      <section className="section section-dark" id="plan">
        <div className="wrap">
          <div className="section-head">
            <h2>Grow your project</h2>
            <p>Pick what you need. Each choice grows a branch, and we suggest the closest plan.</p>
          </div>
          <ProjectPlanner />
        </div>
      </section>

      <section className="section section-tint" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <h2>Pricing</h2>
            <p>Choose the plan closest to your project, or ask for a custom one. We quote for each project after a free consultation.</p>
          </div>
          <div className="pricing">
            {pricingPackages.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p className="fit">{p.fit}</p>
                <ul>
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href="/contact" className="button button-outline">
                  {p.cta || `Ask about ${p.name}`}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="section-head">
            <h2>Common questions</h2>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
