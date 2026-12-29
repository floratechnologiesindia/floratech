/**
 * Longer page copy for each service, keyed by slug. The title, summary, details and
 * features still come from the CMS; this adds the sections the CMS has no fields for.
 * A service without an entry here still renders from its CMS fields.
 */
export const serviceContent = {
  'static-dynamic-websites': {
    // [text seeded into the CMS, wording to show instead]
    title: ['Static & Dynamic Websites', 'Website Development'],
    summary: [
      'Modern business websites that are fast, secure, and conversion-focused.',
      'Fast, mobile-friendly websites that explain your business clearly and turn visitors into enquiries.',
    ],
    navLabel: 'Website development',
    metaTitle: 'Website development for small businesses in India',
    metaDescription:
      'Fast, mobile-friendly business websites with SEO built in and content you can edit yourself. Book a free consultation.',
    body: [
      'A good business website answers three questions quickly: what you do, whether you can be trusted, and how to get in touch. We plan the pages around those questions before we design anything.',
      'You get a site that works well on a phone, loads quickly and has the search basics in place from the first day. If you want to update text, products or news yourself, we set up an admin panel for it.',
    ],
    suits: ['New businesses that need a first website', 'Companies replacing a slow or dated site', 'Trusts and institutions that publish updates'],
    faqs: [
      {
        q: 'What is the difference between a static and a dynamic website?',
        a: 'A static website has fixed pages, which suits a small site that rarely changes. A dynamic website pulls its content from a database, so you can add products, articles or events from an admin panel.',
      },
      {
        q: 'How much does a business website cost?',
        a: 'It depends on the pages and features you need. The Starter plan covers a business website with core pages, a contact form and hosting guidance, and Growth adds SEO, CRM integration and analytics. We can also put together a custom plan. You get a quote after a free consultation.',
      },
    ],
    work: ['icred-technologys', 'nutrifreaks-crm', 'ngpm-smpm-trust'],
  },
  'ecommerce-development': {
    // [text seeded into the CMS, wording to show instead]
    title: ['E-commerce Development', 'E-commerce Development'],
    summary: [
      'Scalable online stores built for sales and customer trust.',
      'Online stores with a clear catalogue, secure checkout and stock control.',
    ],
    navLabel: 'E-commerce',
    metaTitle: 'E-commerce website development in India',
    metaDescription:
      'Online stores with product catalogues, payment gateways, customer accounts and stock management, built for Indian retailers and brands.',
    body: [
      'Selling online means more than listing products. Customers need to find the right item, trust the shop and pay without trouble, and you need to know what sold and what is left in stock.',
      'We build the storefront and the tools behind it together: catalogue, checkout, payment gateway, customer accounts and stock updates.',
    ],
    suits: ['Retailers moving from shop or WhatsApp sales to an online store', 'Brands that sell directly to customers', 'Jewellery, food and speciality catalogues'],
    faqs: [
      {
        q: 'Can customers pay by UPI and card?',
        a: 'Yes, through a payment gateway that supports them. We help you choose one and integrate it into the checkout.',
      },
      {
        q: 'Can I start with a catalogue and add payments later?',
        a: 'Yes. A catalogue with enquiry buttons is a sensible first step, and we can build it so that checkout can be added when you need it.',
      },
    ],
    work: ['rbs-silver-jewellery', 'icred-technologys'],
  },
  'crm-lms-saas-platforms': {
    // [text seeded into the CMS, wording to show instead]
    title: ['CRM / LMS / SaaS Platforms', 'SaaS and Custom Software'],
    summary: [
      'Tailored workflows to manage customers, courses, and subscriptions.',
      'Web applications built around how your team works, or around the product you want to sell.',
    ],
    navLabel: 'SaaS and custom software',
    metaTitle: 'SaaS and custom software development',
    metaDescription:
      'Custom web applications and SaaS products with user roles, dashboards, workflow automation and reporting, built around how your team works.',
    body: [
      'When a spreadsheet or an off-the-shelf tool no longer fits, custom software can follow the way your team already works. We map the workflow first, then build the smallest version that improves it.',
      'The same approach applies if the software is your product. We build the accounts, roles, dashboards and reports that a subscription service depends on.',
    ],
    suits: ['Teams that have outgrown spreadsheets', 'Founders building a SaaS product', 'Businesses with a workflow no standard tool covers'],
    faqs: [
      {
        q: 'Should I buy existing software or build my own?',
        a: 'If a standard tool covers most of what you need, buying is usually cheaper. Building makes sense when the workflow is specific to you or when the software is the product you sell. We can talk this through in the free consultation.',
      },
      {
        q: 'Can it connect to the tools we already use?',
        a: 'Usually, yes. If a tool offers an API, we can exchange data with it.',
      },
    ],
    work: ['examsdaily', 'theeng-student-portal'],
  },
  'lms-crm-enterprise-platforms': {
    // [text seeded into the CMS, wording to show instead]
    title: ['Learning Management Systems, CRM & Business Platforms', 'LMS and CRM Platforms'],
    summary: [
      'Purpose-built LMS and CRM solutions with integrations your teams actually use every day.',
      'Learning platforms for academies, and CRMs that keep every lead and follow-up in one place.',
    ],
    navLabel: 'LMS and CRM platforms',
    metaTitle: 'LMS and CRM development for academies and teams',
    metaDescription:
      'Learning management systems with courses, tests and progress tracking, and CRMs with pipelines and contact history. See our work for Indian education companies.',
    body: [
      'For academies, we build learning platforms where students take courses, sit tests and see their progress, while staff manage content and enrolment in the same place.',
      'For sales and support teams, we build CRMs that keep every contact, conversation and follow-up together, with permissions that match who should see what.',
    ],
    suits: ['Coaching centres and training academies', 'Exam preparation companies', 'Sales and support teams tracking leads by hand'],
    faqs: [
      {
        q: 'Can the platform run mock tests and quizzes?',
        a: 'Yes. Tests, quizzes and learner progress are core parts of the learning platforms we build.',
      },
      {
        q: 'Can students and teachers have different access?',
        a: 'Yes. Each role gets its own permissions, so students, teachers and administrators see only what they need.',
      },
    ],
    work: ['examsdaily', 'engleash-academy-lms', 'theeng-student-portal'],
  },
  'ai-chatbot-solutions': {
    // [text seeded into the CMS, wording to show instead]
    title: ['AI & Chatbot Solutions', 'AI and Chatbot Development'],
    summary: [
      'Intelligent assistants that automate sales, support, and lead capture.',
      'Chatbots for your website and WhatsApp that answer questions and collect leads at any hour.',
    ],
    navLabel: 'AI and chatbots',
    metaTitle: 'AI chatbot development for websites and WhatsApp',
    metaDescription:
      'AI chatbots for your website and WhatsApp that answer common questions, qualify leads and hand over to your team when a person is needed.',
    body: [
      'Many enquiries ask the same few things: price, availability, timings, location. A chatbot can answer those at any hour and collect the details of people who want to go further.',
      'We write the conversation with you, connect it to your website, WhatsApp or internal systems, and make sure it passes the conversation to a person when it should.',
    ],
    suits: ['Businesses that miss enquiries outside working hours', 'Academies and clinics answering the same questions daily', 'Teams that want an internal assistant'],
    faqs: [
      {
        q: 'Does the chatbot work on WhatsApp?',
        a: 'Yes. We build chatbots for WhatsApp as well as for websites and internal systems.',
      },
      {
        q: 'What happens when the chatbot cannot answer?',
        a: 'It should say so, take the person’s details and pass the conversation to your team. We design that handover as part of the project.',
      },
    ],
    work: [],
  },
  'blockchain-solutions': {
    // [text seeded into the CMS, wording to show instead]
    title: ['Blockchain Solutions', 'Blockchain Development'],
    summary: [
      'Secure decentralized applications for modern business use cases.',
      'Smart contracts and shared records for organisations that need to trust the same data.',
    ],
    navLabel: 'Blockchain',
    metaTitle: 'Blockchain and smart contract development',
    metaDescription:
      'Smart contracts, supply chain and asset tracking, and tamper-evident records for businesses, with an honest check on whether blockchain fits.',
    body: [
      'Blockchain earns its place when several organisations need to share a record that none of them can quietly change. Asset tracking, supply chains and multi-party agreements are typical cases.',
      'We begin with whether it is the right tool. If a normal database would do the job for less, we will say so.',
    ],
    suits: ['Supply chains with several independent parties', 'Asset registers that must be auditable', 'Products that need Web3 integration'],
    faqs: [
      {
        q: 'Do I need a blockchain or a normal database?',
        a: 'If one organisation owns and controls the data, a normal database is simpler and cheaper. Blockchain helps when several parties must trust the same record without relying on one of them.',
      },
    ],
    work: [],
  },
  'digital-marketing-seo': {
    // [text seeded into the CMS, wording to show instead]
    title: ['Digital Marketing & SEO', 'SEO and Digital Marketing'],
    summary: [
      'Growth marketing that increases organic traffic and lead flow.',
      'Search, content and paid campaigns that help the right customers find you.',
    ],
    navLabel: 'SEO and digital marketing',
    metaTitle: 'SEO and digital marketing services for MSMEs',
    metaDescription:
      'Search engine optimisation, content, paid campaigns and clear reporting that help the right customers find your business online.',
    body: [
      'We start with what your customers type into Google and whether your site answers it. From there we fix technical problems, improve the pages that matter most and plan the content that is missing.',
      'Paid campaigns can bring visitors while search rankings build. Either way, you get reports that show enquiries as well as traffic.',
    ],
    suits: ['Businesses that do not appear for what they sell', 'New websites that need their first visitors', 'Companies spending on ads without clear results'],
    faqs: [
      {
        q: 'How long does SEO take to work?',
        a: 'Technical fixes can be picked up within weeks. Competitive searches usually take several months of steady work, and no one can guarantee a particular position.',
      },
      {
        q: 'Do you run Google Ads as well?',
        a: 'Yes. We set up and manage pay-per-click campaigns alongside SEO and content.',
      },
    ],
    work: [],
  },
  'phd-scientist-portfolio-websites': {
    // [text seeded into the CMS, wording to show instead]
    title: ['Portfolio Websites for PhD Scholars & Scientists', 'Portfolio Websites for PhD Scholars and Scientists'],
    summary: [
      'Globally accessible academic portfolios that showcase research, publications, and impact.',
      'A permanent home for your publications, research themes, talks and awards.',
    ],
    navLabel: 'Academic portfolios',
    metaTitle: 'Portfolio websites for PhD scholars and scientists',
    metaDescription:
      'Academic portfolio websites that present your publications, research themes, talks and awards clearly to committees, funders and collaborators.',
    body: [
      'University profile pages are often limited and disappear when you move. A site of your own stays with you and gives your publications, projects and talks a permanent address.',
      'We organise the material with you, from research themes to the publication list, so that both specialists and general readers can find what they came for.',
    ],
    suits: ['PhD scholars preparing for postdoc or faculty applications', 'Scientists seeking collaborators or funding', 'Research groups that need a shared home'],
    faqs: [
      {
        q: 'What should an academic portfolio include?',
        a: 'A short biography, your research themes, a publication list with links, talks and awards, and a clear way to contact you. Teaching, projects and media coverage are useful additions.',
      },
      {
        q: 'Do you work with researchers outside India?',
        a: 'Yes. The work can be done entirely online, by email and video call.',
      },
    ],
    work: ['karthikeyan-ramanujam-portfolio'],
  },
};

export function getServiceContent(slug) {
  return serviceContent[slug] || null;
}

export function serviceLabel(service) {
  return serviceContent[service.slug]?.navLabel || service.title;
}

/**
 * Show the rewritten title and summary while the CMS still holds its original seeded text.
 * As soon as someone edits either field in the admin panel, their version is used.
 */
export function refineService(service) {
  const content = service && serviceContent[service.slug];
  if (!content) return service;
  const pick = (field) => (service[field] === content[field][0] ? content[field][1] : service[field]);
  return { ...service, title: pick('title'), summary: pick('summary') };
}

/** Reading order for service lists. Services the CMS adds later go last. */
const SERVICE_ORDER = [
  'static-dynamic-websites',
  'ecommerce-development',
  'lms-crm-enterprise-platforms',
  'crm-lms-saas-platforms',
  'ai-chatbot-solutions',
  'digital-marketing-seo',
  'phd-scientist-portfolio-websites',
  'blockchain-solutions',
];

export function orderServices(services) {
  const rank = (s) => {
    const i = SERVICE_ORDER.indexOf(s.slug);
    return i === -1 ? SERVICE_ORDER.length : i;
  };
  return [...services].sort((a, b) => rank(a) - rank(b));
}
