export const services = [
  {
    title: 'Static & Dynamic Websites',
    slug: 'static-dynamic-websites',
    summary: 'Modern business websites that are fast, secure, and conversion-focused.',
    details: 'We build responsive websites with polished visuals, SEO optimization, and easy content management for MSMEs and global clients.',
    features: ['Mobile-first design', 'Fast loading pages', 'SEO optimized content', 'Custom CMS-ready structure']
  },
  {
    title: 'E-commerce Development',
    slug: 'ecommerce-development',
    summary: 'Scalable online stores built for sales and customer trust.',
    details: 'From product onboarding to secure checkout, our e-commerce platforms support catalogs, subscriptions, and native payment integrations.',
    features: ['Payment gateways', 'Inventory automation', 'Customer accounts', 'Performance optimization']
  },
  {
    title: 'CRM / LMS / SaaS Platforms',
    slug: 'crm-lms-saas-platforms',
    summary: 'Tailored workflows to manage customers, courses, and subscriptions.',
    details: 'Custom SaaS products and business automation platforms designed to scale operations and improve user engagement.',
    features: ['Workflow automation', 'Team dashboards', 'User roles', 'Reporting & analytics']
  },
  {
    title: 'Learning Management Systems, CRM & Business Platforms',
    slug: 'lms-crm-enterprise-platforms',
    summary: 'Purpose-built LMS and CRM solutions with integrations your teams actually use every day.',
    details:
      'We design and build learning management systems for training academies and enterprises, customer relationship platforms for sales and support, and connected business modules—auth, roles, billing, and third-party integrations—so operations stay in sync.',
    features: [
      'LMS: courses, assessments, and learner progress',
      'CRM: pipelines, contacts, and activity tracking',
      'SSO, roles, and audit-friendly permissions',
      'APIs and integrations with your existing stack',
    ],
  },
  {
    title: 'AI & Chatbot Solutions',
    slug: 'ai-chatbot-solutions',
    summary: 'Intelligent assistants that automate sales, support, and lead capture.',
    details: 'We create chatbot experiences for websites, WhatsApp, and internal systems that deliver personalized service round the clock.',
    features: ['WhatsApp integration', 'Lead qualification', 'Conversational flows', 'AI-driven responses']
  },
  {
    title: 'Blockchain Solutions',
    slug: 'blockchain-solutions',
    summary: 'Secure decentralized applications for modern business use cases.',
    details: 'Build audit-ready blockchain tools for supply chain, asset tracking, digital contracts, and tokenized business models.',
    features: ['Smart contracts', 'Transparent workflows', 'Immutable data', 'Web3 integration']
  },
  {
    title: 'Digital Marketing & SEO',
    slug: 'digital-marketing-seo',
    summary: 'Growth marketing that increases organic traffic and lead flow.',
    details: 'Our SEO and digital campaigns are designed to improve visibility, generate qualified leads, and support your business goals.',
    features: ['SEO strategy', 'Content marketing', 'PPC campaigns', 'Analytics reporting']
  },
  {
    title: 'Portfolio Websites for PhD Scholars & Scientists',
    slug: 'phd-scientist-portfolio-websites',
    summary: 'Globally accessible academic portfolios that showcase research, publications, and impact.',
    details:
      'We build publication-ready portfolio sites for PhD scholars, scientists, and academicians—structured to highlight papers, conferences, grants, and collaborations with a professional, trustworthy presence.',
    features: [
      'Publications & citation layout',
      'Research themes & projects',
      'Conference and awards sections',
      'Global reach and SEO for researchers',
    ],
  },
];

export const industries = [
  {
    title: 'Small and medium businesses',
    slug: 'msmes',
    metaTitle: 'Websites and software for MSMEs in India',
    description:
      'Websites, online stores and simple automation for MSMEs, at a price and pace that suits a growing business.',
    detail: [
      'Most of your customers will look you up before they call. We build websites that explain what you sell, load quickly on a phone and make it easy to call, message or visit.',
      'When enquiries pick up, we can add what the business needs next: a product catalogue, online payments, a CRM to keep track of leads, or a WhatsApp chatbot that answers common questions.',
    ],
    needs: [
      'A business website or product catalogue',
      'An online store with payments',
      'WhatsApp enquiries and automated replies',
      'Local and national search visibility',
    ],
    services: ['static-dynamic-websites', 'ecommerce-development', 'digital-marketing-seo'],
    work: ['harini-air-cool-zone', 'dinesh-associates', 'icred-technologys', 'nutrifreaks-crm'],
  },
  {
    title: 'Startups',
    slug: 'startups',
    metaTitle: 'MVP and SaaS development for startups',
    description: 'Landing pages, MVPs and SaaS products for founders who need to test an idea and build on it.',
    detail: [
      'Early on, the goal is to learn from real users. We help you decide what the first version needs, build it, and leave a codebase your team can keep working on.',
      'That can be a landing page to gauge interest, a working MVP with accounts and billing, or integrations that connect your product to the tools your customers already use.',
    ],
    needs: [
      'A landing page to test demand',
      'An MVP with user accounts and roles',
      'Dashboards, billing and integrations',
      'AI features inside your product',
    ],
    services: ['crm-lms-saas-platforms', 'ai-chatbot-solutions', 'static-dynamic-websites'],
    work: ['examsdaily'],
  },
  {
    title: 'Researchers and scientists',
    slug: 'researchers',
    metaTitle: 'Academic portfolio websites for researchers',
    description:
      'Portfolio websites for PhD scholars, scientists and academics that present publications, projects and contact details clearly.',
    detail: [
      'Committees, funders and collaborators search for your name. A site of your own lets you decide what they find: your research themes, your publications and how to reach you.',
      'We structure the content with you, so that a specialist can go straight to the papers and a non-specialist can still understand why the work matters.',
    ],
    needs: [
      'Publications and citations in one place',
      'Research themes explained in plain language',
      'Talks, grants, awards and collaborations',
      'A site that appears when people search your name',
    ],
    services: ['phd-scientist-portfolio-websites', 'digital-marketing-seo'],
    work: ['karthikeyan-ramanujam-portfolio'],
  },
  {
    title: 'Blockchain teams',
    slug: 'blockchain-technologies',
    metaTitle: 'Blockchain development for business',
    description: 'Smart contracts, asset tracking and tamper-evident records for organisations with a real need for them.',
    detail: [
      'Blockchain is useful when several parties need to trust the same record without one of them owning it. We start by checking that your case is one of those.',
      'If it is, we design the contracts, the data model and the interface people will use, so that the result works for staff and customers as well as developers.',
    ],
    needs: [
      'Smart contracts for agreements between parties',
      'Supply chain and asset tracking',
      'Tamper-evident records',
      'Web3 integration for an existing product',
    ],
    services: ['blockchain-solutions', 'crm-lms-saas-platforms'],
    work: [],
  },
];

/** Shown when the API is unreachable, including during the Docker build. Keep to real client work. */
export const portfolio = [
  // showWithoutCms: listed even when the CMS has no entry for the slug. A CMS entry with the same slug wins.
  {
    title: 'Harini Air Cool Zone',
    slug: 'harini-air-cool-zone',
    showWithoutCms: true,
    client: 'Harini Air Cool Zone',
    industry: 'MSME',
    summary:
      'Business website for a Madurai company that sells, installs and services air conditioning for buses and coaches.\n\nLive site: https://hacz.in',
    solution:
      'A website that presents the sales, installation and maintenance services, a product range covering rooftop AC units, compressors, fans, blowers and controls, and the kinds of fleet the company works with. Each product has an "Ask for price" button, and the enquiry form opens WhatsApp with the message already written.',
    results:
      'Bus and coach operators can look through the products, ask for a price on WhatsApp and get directions to the shop at the Omni Bus Stand in Mattuthavani.',
    tags: ['website', 'catalogue', 'msme'],
    metaTitle: 'Harini Air Cool Zone case study',
    metaDescription:
      'Case study: website and product range for Harini Air Cool Zone, a bus and coach air conditioning company in Madurai.',
  },
  {
    title: 'Dinesh Associates',
    slug: 'dinesh-associates',
    showWithoutCms: true,
    client: 'Dinesh Associates',
    industry: 'Real estate',
    summary:
      'Website for a Madurai property firm offering valuations, construction and real estate services.\n\nLive site: https://dineshassociates.com',
    solution:
      'A website that sets out the three services in detail, from bank loan valuations to house construction and property buying help. It also explains how the firm works step by step and includes a gallery, a location map and an enquiry form that opens WhatsApp.',
    results:
      'Property owners and buyers can see what the firm handles, and then call, send a WhatsApp message or get directions to the office on Bye Pass Road.',
    tags: ['website', 'real estate'],
    metaTitle: 'Dinesh Associates case study',
    metaDescription:
      'Case study: website for Dinesh Associates, a property valuation, construction and real estate firm in Madurai.',
  },
  {
    title: 'Option BigBoss',
    slug: 'option-bigboss',
    showWithoutCms: true,
    client: 'Option BigBoss',
    industry: 'Education',
    summary:
      'Course website for a stock market education provider teaching price action, market structure and trading psychology.\n\nLive site: https://optionbigboss.in',
    solution:
      'A website with pages for the Price Action and SMC courses, the PRIME membership community and common questions. Enquiries go to WhatsApp, and the site carries an educational disclaimer alongside its refund and privacy policies.',
    results:
      'Learners can compare the two courses, see what each one covers and enquire on WhatsApp or join the free Telegram channel.',
    tags: ['website', 'education'],
    metaTitle: 'Option BigBoss case study',
    metaDescription:
      'Case study: course website for Option BigBoss, a stock market education provider with price action and SMC courses.',
  },
  {
    title: 'I Cred Technologys',
    slug: 'icred-technologys',
    client: 'I Cred Technologys',
    industry: 'MSME',
    summary:
      'Business website and product catalogue for an Erode-based fittings supplier covering DTH dish mounts, TV wall brackets, and RO plant fittings.\n\nLive site: https://icredtechnologys.com',
    challenges:
      'The business needed a clear online presence to explain product categories, support local buyers across Tamil Nadu, and make contact paths (phone, email, WhatsApp) obvious.',
    solution:
      'Built a fast product-focused website with catalogue browsing, category messaging for DTH/TV/RO fittings, about and contact flows, and admin-managed product listings.',
    results:
      'Customers can discover fittings online, understand installation-friendly options, and reach the Avalpoondurai, Erode team directly. Live at https://icredtechnologys.com.',
    tags: ['website', 'catalogue', 'msme'],
    metaTitle: 'I Cred Technologys case study',
    metaDescription:
      'Case study: electronics home fittings website and product catalogue for I Cred Technologys in Erode, Tamil Nadu.',
  },
  {
    title: 'NutriFreaks',
    slug: 'nutrifreaks-crm',
    client: 'NutriFreaks',
    industry: 'Health & Nutrition',
    summary:
      'Digital presence for customized meal plans delivered to the doorstep, with consultation booking and nutrition-focused content.\n\nLive site: https://nutrifreaks.com',
    challenges:
      'NutriFreaks needed a trustworthy wellness brand site that explains personalized meal plans, dietician follow-ups, and subscription flexibility while converting visitors into consultations.',
    solution:
      'Delivered a conversion-oriented website with meal-plan storytelling, free consultation CTAs, education content (facts & myths), and clear journeys for personalized nutrition onboarding.',
    results:
      'Prospects can explore plans, book consultations, and understand the NutriFreaks difference online. Live at https://nutrifreaks.com.',
    tags: ['website', 'nutrition', 'crm'],
    metaTitle: 'NutriFreaks case study',
    metaDescription:
      'Case study: personalized meal-plan and nutrition website for NutriFreaks.',
  },
  {
    title: 'EngLeash Academy',
    slug: 'engleash-academy-lms',
    client: 'EngLeash Academy',
    industry: 'Education',
    summary:
      'All-in-one English learning hub for Spoken English, IELTS, TOEFL, PTE, OET, and additional language training from Madurai.\n\nLive site: https://engleashacademy.com',
    challenges:
      'The academy needed a digital hub that presents courses, free learning resources, demos, and training services in one discoverable experience for students.',
    solution:
      'Built a learning-focused website covering course catalogue, institute story, student proof, free resources, and booking/login paths for EngLeash programs.',
    results:
      'Learners can explore communicative English and exam-prep offerings, watch demos, and start training online. Live at https://engleashacademy.com.',
    tags: ['website', 'lms', 'education'],
    metaTitle: 'EngLeash Academy case study',
    metaDescription:
      'Case study: English language learning website for EngLeash Academy covering IELTS, TOEFL, PTE, and spoken English.',
  },
  {
    title: 'Dr. Karthikeyan Research Portfolio',
    slug: 'karthikeyan-ramanujam-portfolio',
    client: 'Dr. Karthikeyan Ramanujam',
    industry: 'Research',
    summary:
      'Academic research portfolio advancing circadian biology, sleep science, and mental health—with publications and research themes presented clearly.\n\nLive site: https://karthikeyanramanujam.net',
    challenges:
      'Research impact and publications needed a professional, globally accessible hub that explains circadian rhythm and sleep-science focus areas.',
    solution:
      'Designed a scholarly portfolio site with research themes, publications navigation, and messaging around biological rhythms, sleep, metabolism, and neurological disorders.',
    results:
      'Collaborators and readers can explore Dr. Karthikeyan’s research focus and publications from one authoritative site. Live at https://karthikeyanramanujam.net.',
    tags: ['portfolio', 'research', 'academia'],
    metaTitle: 'Dr. Karthikeyan Portfolio case study',
    metaDescription:
      'Case study: circadian rhythm and sleep research portfolio website for Dr. Karthikeyan Ramanujam.',
  },
  {
    title: 'ExamsDaily',
    slug: 'examsdaily',
    client: 'MATHY EXAMSDAILY PRIVATE LIMITED',
    industry: 'EdTech',
    summary:
      'Large-scale exam preparation platform with courses, test packs, mock tests, quizzes, and multilingual learning for competitive exams.\n\nLive site: https://examsdaily.in',
    challenges:
      'ExamsDaily needed a student-facing product experience that packages courses, test series, live learning, and practice workflows for high-volume competitive exam preparation.',
    solution:
      'Supported a complete exam-prep destination covering courses, test packs, mock tests, quizzes, score analysis, and multilingual study journeys for aspirants.',
    results:
      'Students can learn, practice, and improve through structured digital preparation flows. Live at https://examsdaily.in.',
    tags: ['lms', 'edtech', 'saas'],
    metaTitle: 'ExamsDaily case study',
    metaDescription:
      'Case study: competitive exam preparation platform for ExamsDaily with courses, mocks, and test series.',
  },
  {
    title: 'NGPM & SMPM Trust',
    slug: 'ngpm-smpm-trust',
    client: 'NGPM & SMPM',
    industry: 'Nonprofit',
    summary:
      'Mission website for Nehemiah New Generation Partakers Movement Trust (NGPM) and Salvation Mission Partaker Movement (SMPM), covering outreach, education, and community transformation.\n\nLive site: https://www.ngpmandsmpm.org',
    challenges:
      'The trust needed a bilingual, credible digital home to share mission impact, sermons/magazines/events, leadership, and donation pathways across India and neighbouring countries.',
    solution:
      'Built an information-rich nonprofit site with mission stats, vision 2030, about/ethos, neighbour-country vision, content sections, and clear contact/donation guidance.',
    results:
      'Supporters can learn the mission story, explore updates, and engage through prayer, giving, and partnership. Live at https://www.ngpmandsmpm.org.',
    tags: ['website', 'nonprofit', 'mission'],
    metaTitle: 'NGPM & SMPM Trust case study',
    metaDescription:
      'Case study: mission and nonprofit website for NGPM and SMPM covering outreach, education, and community care.',
  },
];

export const blogPosts = [
  {
    title: 'Best Website Solutions for MSMEs in India',
    slug: 'best-website-solutions-msmes-india',
    excerpt: 'How MSMEs can win online with mobile-friendly, SEO-optimized sites built for conversion.',
    content: 'MSMEs in India need websites that load fast, build trust, and convert visitors into customers. A clear value proposition, strong local SEO, and mobile-first design are essential to stand out in a competitive market. At Flora Technologies, we build scalable digital experiences that help you grow with measurable business impact.'
  },
  {
    title: 'How AI Chatbots Can Grow Your Business',
    slug: 'how-ai-chatbots-can-grow-your-business',
    excerpt: 'AI chatbots automate lead generation, support, and customer journeys for modern SMEs and startups.',
    content: 'Chatbots enable business growth by responding instantly, capturing leads, and guiding visitors through service paths. When integrated with your website and WhatsApp, they can nurture prospects and reduce manual support effort. Flora Technologies designs chatbot experiences that reflect your brand voice and business goals.'
  }
];

export const pricingPackages = [
  {
    name: 'Starter',
    price: '₹45,000',
    fit: 'For a business that needs a professional website.',
    items: ['Business website', 'Core pages', 'Contact form integration', 'Hosting guidance'],
  },
  {
    name: 'Growth',
    price: '₹95,000',
    fit: 'For a business that wants its website to bring in enquiries.',
    items: ['Website with SEO', 'CRM integration', 'Marketing setup', 'Analytics'],
  },
  {
    name: 'Advanced',
    price: '₹1,90,000',
    fit: 'For a business ready to automate its day-to-day work.',
    items: ['Workflow automation', 'AI chatbot', 'SaaS module', 'Conversion optimisation'],
  },
];

export function getIndustryBySlug(slug) {
  return industries.find((i) => i.slug === slug) || null;
}
