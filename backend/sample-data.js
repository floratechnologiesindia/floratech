import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import Admin from './models/Admin.js';
import Service from './models/Service.js';
import Portfolio from './models/Portfolio.js';
import BlogPost from './models/BlogPost.js';
import Lead from './models/Lead.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

const services = [
  {
    title: 'Static & Dynamic Websites',
    slug: 'static-dynamic-websites',
    summary: 'Modern business websites that are fast, secure, and conversion-focused.',
    details:
      'We build responsive websites with polished visuals, SEO optimization, and easy content management for MSMEs and global clients.',
    features: ['Mobile-first design', 'Fast loading pages', 'SEO optimized content', 'Custom CMS-ready structure'],
  },
  {
    title: 'E-commerce Development',
    slug: 'ecommerce-development',
    summary: 'Scalable online stores built for sales and customer trust.',
    details:
      'From product onboarding to secure checkout, our e-commerce platforms support catalogs, subscriptions, and native payment integrations.',
    features: ['Payment gateways', 'Inventory automation', 'Customer accounts', 'Performance optimization'],
  },
  {
    title: 'CRM / LMS / SaaS Platforms',
    slug: 'crm-lms-saas-platforms',
    summary: 'Tailored workflows to manage customers, courses, and subscriptions.',
    details:
      'Custom SaaS products and business automation platforms designed to scale operations and improve user engagement.',
    features: ['Workflow automation', 'Team dashboards', 'User roles', 'Reporting & analytics'],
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
    details:
      'We create chatbot experiences for websites, WhatsApp, and internal systems that deliver personalized service round the clock.',
    features: ['WhatsApp integration', 'Lead qualification', 'Conversational flows', 'AI-driven responses'],
  },
  {
    title: 'Blockchain Solutions',
    slug: 'blockchain-solutions',
    summary: 'Secure decentralized applications for modern business use cases.',
    details:
      'Build audit-ready blockchain tools for supply chain, asset tracking, digital contracts, and tokenized business models.',
    features: ['Smart contracts', 'Transparent workflows', 'Immutable data', 'Web3 integration'],
  },
  {
    title: 'Digital Marketing & SEO',
    slug: 'digital-marketing-seo',
    summary: 'Growth marketing that increases organic traffic and lead flow.',
    details:
      'Our SEO and digital campaigns are designed to improve visibility, generate qualified leads, and support your business goals.',
    features: ['SEO strategy', 'Content marketing', 'PPC campaigns', 'Analytics reporting'],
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

const portfolio = [
  {
    title: 'I Cred Technologys',
    slug: 'icred-technologys',
    client: 'I Cred Technologys',
    industry: 'MSME',
    imageUrl: '/uploads/portfolio/portfolio-icred.jpg',
    imageAlt: 'I Cred Technologys electronics home fittings storefront',
    summary:
      'Business website and product catalogue for an Erode-based fittings supplier covering DTH dish mounts, TV wall brackets, and RO plant fittings.\n\nLive site: https://icredtechnologys.com',
    challenges:
      'The business needed a clear online presence to explain product categories, support local buyers across Tamil Nadu, and make contact paths (phone, email, WhatsApp) obvious.',
    solution:
      'Built a fast product-focused website with catalogue browsing, category messaging for DTH/TV/RO fittings, about and contact flows, and admin-managed product listings.',
    results:
      'Customers can discover fittings online, understand installation-friendly options, and reach the Avalpoondurai, Erode team directly. Live at https://icredtechnologys.com.',
    tags: ['website', 'catalogue', 'msme'],
    metaTitle: 'I Cred Technologys | Flora Technologies Portfolio',
    metaDescription:
      'Case study: electronics home fittings website and product catalogue for I Cred Technologys in Erode, Tamil Nadu.',
  },
  {
    title: 'NutriFreaks',
    slug: 'nutrifreaks-crm',
    client: 'NutriFreaks',
    industry: 'Health & Nutrition',
    imageUrl: '/uploads/portfolio/portfolio-nutrition.jpg',
    imageAlt: 'NutriFreaks personalized meal plans and nutrition website',
    summary:
      'Digital presence for customized meal plans delivered to the doorstep, with consultation booking and nutrition-focused content.\n\nLive site: https://nutrifreaks.com',
    challenges:
      'NutriFreaks needed a trustworthy wellness brand site that explains personalized meal plans, dietician follow-ups, and subscription flexibility while converting visitors into consultations.',
    solution:
      'Delivered a conversion-oriented website with meal-plan storytelling, free consultation CTAs, education content (facts & myths), and clear journeys for personalized nutrition onboarding.',
    results:
      'Prospects can explore plans, book consultations, and understand the NutriFreaks difference online. Live at https://nutrifreaks.com.',
    tags: ['website', 'nutrition', 'crm'],
    metaTitle: 'NutriFreaks | Flora Technologies Portfolio',
    metaDescription:
      'Case study: personalized meal-plan and nutrition website for NutriFreaks.',
  },
  {
    title: 'EngLeash Academy',
    slug: 'engleash-academy-lms',
    client: 'EngLeash Academy',
    industry: 'Education',
    imageUrl: '/uploads/portfolio/portfolio-education.jpg',
    imageAlt: 'EngLeash Academy spoken English and IELTS training platform',
    summary:
      'All-in-one English learning hub for Spoken English, IELTS, TOEFL, PTE, OET, and additional language training from Madurai.\n\nLive site: https://engleashacademy.com',
    challenges:
      'The academy needed a digital hub that presents courses, free learning resources, demos, and training services in one discoverable experience for students.',
    solution:
      'Built a learning-focused website covering course catalogue, institute story, student proof, free resources, and booking/login paths for EngLeash programs.',
    results:
      'Learners can explore communicative English and exam-prep offerings, watch demos, and start training online. Live at https://engleashacademy.com.',
    tags: ['website', 'lms', 'education'],
    metaTitle: 'EngLeash Academy | Flora Technologies Portfolio',
    metaDescription:
      'Case study: English language learning website for EngLeash Academy covering IELTS, TOEFL, PTE, and spoken English.',
  },
  {
    title: 'Dr. Karthikeyan Research Portfolio',
    slug: 'karthikeyan-ramanujam-portfolio',
    client: 'Dr. Karthikeyan Ramanujam',
    industry: 'Research',
    imageUrl: '/uploads/portfolio/portfolio-karthikeyan.jpg',
    imageAlt: 'Academic research portfolio for circadian rhythm and sleep science',
    summary:
      'Academic research portfolio advancing circadian biology, sleep science, and mental health—with publications and research themes presented clearly.\n\nLive site: https://karthikeyanramanujam.net',
    challenges:
      'Research impact and publications needed a professional, globally accessible hub that explains circadian rhythm and sleep-science focus areas.',
    solution:
      'Designed a scholarly portfolio site with research themes, publications navigation, and messaging around biological rhythms, sleep, metabolism, and neurological disorders.',
    results:
      'Collaborators and readers can explore Dr. Karthikeyan’s research focus and publications from one authoritative site. Live at https://karthikeyanramanujam.net.',
    tags: ['portfolio', 'research', 'academia'],
    metaTitle: 'Dr. Karthikeyan Portfolio | Flora Technologies',
    metaDescription:
      'Case study: circadian rhythm and sleep research portfolio website for Dr. Karthikeyan Ramanujam.',
  },
  {
    title: 'ExamsDaily',
    slug: 'examsdaily',
    client: 'MATHY EXAMSDAILY PRIVATE LIMITED',
    industry: 'EdTech',
    imageUrl: '/uploads/portfolio/portfolio-examsdaily.jpg',
    imageAlt: 'ExamsDaily competitive exam preparation platform',
    summary:
      'Large-scale exam preparation platform with courses, test packs, mock tests, quizzes, and multilingual learning for competitive exams.\n\nLive site: https://examsdaily.in',
    challenges:
      'ExamsDaily needed a student-facing product experience that packages courses, test series, live learning, and practice workflows for high-volume competitive exam preparation.',
    solution:
      'Supported a complete exam-prep destination covering courses, test packs, mock tests, quizzes, score analysis, and multilingual study journeys for aspirants.',
    results:
      'Students can learn, practice, and improve through structured digital preparation flows. Live at https://examsdaily.in.',
    tags: ['lms', 'edtech', 'saas'],
    metaTitle: 'ExamsDaily | Flora Technologies Portfolio',
    metaDescription:
      'Case study: competitive exam preparation platform for ExamsDaily with courses, mocks, and test series.',
  },
  {
    title: 'RBS Silver Jewellery',
    slug: 'rbs-silver-jewellery',
    client: 'RBS Silver Jewellery',
    industry: 'MSME',
    imageUrl: '/uploads/portfolio/portfolio-rbssilver.jpg',
    imageAlt: 'RBS Silver Jewellery e-commerce and collection showcase',
    summary:
      'Digital storefront for a Ramanathapuram silver and spiritual jewellery brand covering collections, products, and savings plans.\n\nLive site: https://rbssilver.in',
    challenges:
      'The jeweller needed an elegant online catalogue that builds trust around purity, showcases silver and GP collections, and supports local customer discovery.',
    solution:
      'Built a brand website with featured pieces, collections, product browsing, about story, and clear positioning for silver ornaments, spiritual malas, and gold-plated silver jewellery.',
    results:
      'Customers can explore collections and understand the brand’s five-year local trust story online. Live at https://rbssilver.in.',
    tags: ['ecommerce', 'jewellery', 'msme'],
    metaTitle: 'RBS Silver Jewellery | Flora Technologies Portfolio',
    metaDescription:
      'Case study: silver jewellery website and collections experience for RBS Silver Jewellery, Ramanathapuram.',
  },
  {
    title: 'TheEng Student Portal',
    slug: 'theeng-student-portal',
    client: 'TheEng',
    industry: 'Education',
    imageUrl: '/uploads/portfolio/portfolio-theeng.jpg',
    imageAlt: 'TheEng student courses, quizzes, and TET/TRB learning portal',
    summary:
      'Learning platform for students and teachers with courses, tests, quizzes, and educator tracks such as TET/TRB.\n\nLive site: https://theeng.in',
    challenges:
      'TheEng needed a structured student portal where learners practice by class/subject while teachers follow TET/TRB-focused learning tracks.',
    solution:
      'Delivered a courses–tests–quizzes portal with student workspaces, teacher tracks, login, and measurable practice flows for school and educator preparation.',
    results:
      'Students and teachers can enrol, practise, and track learning in one portal. Live at https://theeng.in.',
    tags: ['lms', 'education', 'saas'],
    metaTitle: 'TheEng Student Portal | Flora Technologies Portfolio',
    metaDescription:
      'Case study: student and TET/TRB learning portal for TheEng with courses, tests, and quizzes.',
  },
  {
    title: 'NGPM & SMPM Trust',
    slug: 'ngpm-smpm-trust',
    client: 'NGPM & SMPM',
    industry: 'Nonprofit',
    imageUrl: '/uploads/portfolio/portfolio-ngpm.jpg',
    imageAlt: 'NGPM and SMPM mission trust website for Gospel outreach and community care',
    summary:
      'Mission website for Nehemiah New Generation Partakers Movement Trust (NGPM) and Salvation Mission Partaker Movement (SMPM), covering outreach, education, and community transformation.\n\nLive site: https://www.ngpmandsmpm.org',
    challenges:
      'The trust needed a bilingual, credible digital home to share mission impact, sermons/magazines/events, leadership, and donation pathways across India and neighbouring countries.',
    solution:
      'Built an information-rich nonprofit site with mission stats, vision 2030, about/ethos, neighbour-country vision, content sections, and clear contact/donation guidance.',
    results:
      'Supporters can learn the mission story, explore updates, and engage through prayer, giving, and partnership. Live at https://www.ngpmandsmpm.org.',
    tags: ['website', 'nonprofit', 'mission'],
    metaTitle: 'NGPM & SMPM Trust | Flora Technologies Portfolio',
    metaDescription:
      'Case study: mission and nonprofit website for NGPM and SMPM covering outreach, education, and community care.',
  },
];

const posts = [
  {
    title: 'Best Website Solutions for MSMEs in India',
    slug: 'best-website-solutions-msmes-india',
    excerpt: 'How MSMEs can win online with mobile-friendly, SEO-optimized sites built for conversion.',
    content:
      'MSMEs in India need websites that load fast, build trust, and convert visitors into customers. A clear value proposition, strong local SEO, and mobile-first design are essential to stand out in a competitive market. At Flora Technologies, we build scalable digital experiences that help you grow with measurable business impact.',
    tags: ['MSMEs', 'SEO', 'website'],
  },
  {
    title: 'How AI Chatbots Can Grow Your Business',
    slug: 'how-ai-chatbots-can-grow-your-business',
    excerpt: 'AI chatbots automate lead generation, support, and customer journeys for modern SMEs and startups.',
    content:
      'Chatbots enable business growth by responding instantly, capturing leads, and guiding visitors through service paths. When integrated with your website and WhatsApp, they can nurture prospects and reduce manual support effort. Flora Technologies designs chatbot experiences that reflect your brand voice and business goals.',
    tags: ['AI', 'chatbot', 'automation'],
  },
];

const leads = [
  {
    name: 'Rahul Mehta',
    email: 'rahul.mehta@example.com',
    phone: '+91 98765 43210',
    service: 'E-commerce Development',
    message: 'I need a catalog with secure payments and easy shipping management.',
  },
];

async function seed() {
  await connectDB(process.env.MONGODB_URI);
  await Admin.deleteMany();
  await Service.deleteMany();
  await Portfolio.deleteMany();
  await BlogPost.deleteMany();
  await Lead.deleteMany();

  await Admin.create({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD });
  await Service.insertMany(services);
  await Portfolio.insertMany(portfolio);
  await BlogPost.insertMany(posts);
  await Lead.insertMany(leads);

  console.log('Sample data seeded');
  process.exit();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
