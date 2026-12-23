/**
 * Upsert real portfolio case studies into the live Flora API.
 *
 * Usage (from repo root):
 *   set -a && source .env && set +a
 *   node scripts/sync-portfolio-live.mjs
 *
 * Optional:
 *   API_BASE=https://api.floratechnologies.in/api
 *   ARCHIVE_SAMPLE=1  — archive green-bento / priya-sharma sample rows
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const API_BASE = (process.env.API_BASE || 'https://api.floratechnologies.in/api').replace(/\/$/, '');
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
const archiveSample = process.env.ARCHIVE_SAMPLE === '1';

if (!email || !password) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD are required');
  process.exit(1);
}

const items = [
  {
    title: 'I Cred Technologys',
    slug: 'icred-technologys',
    client: 'I Cred Technologys',
    industry: 'MSME',
    localImage: 'frontend/public/images/flora/portfolio-icred.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-nutrition.jpg',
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
    metaDescription: 'Case study: personalized meal-plan and nutrition website for NutriFreaks.',
  },
  {
    title: 'EngLeash Academy',
    slug: 'engleash-academy-lms',
    client: 'EngLeash Academy',
    industry: 'Education',
    localImage: 'frontend/public/images/flora/portfolio-education.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-karthikeyan.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-examsdaily.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-rbssilver.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-theeng.jpg',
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
    localImage: 'frontend/public/images/flora/portfolio-ngpm.jpg',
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

async function api(pathname, { method = 'GET', token, body, formData } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (formData) {
    payload = formData;
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${API_BASE}${pathname}`, { method, headers, body: payload });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const msg = data?.message || data?.error || text || res.statusText;
    throw new Error(`${method} ${pathname} → ${res.status}: ${msg}`);
  }
  return data;
}

async function uploadLocalImage(token, relativePath) {
  const abs = path.join(root, relativePath);
  if (!fs.existsSync(abs)) throw new Error(`Missing image: ${relativePath}`);
  const buf = fs.readFileSync(abs);
  const blob = new Blob([buf], { type: 'image/jpeg' });
  const form = new FormData();
  form.append('file', blob, path.basename(abs));
  form.append('folder', 'portfolio');
  form.append('maxWidth', '1600');
  form.append('quality', '85');
  const data = await api('/media/upload', { method: 'POST', token, formData: form });
  return data.url || data.imageUrl || data.path;
}

async function main() {
  const login = await api('/auth/login', { method: 'POST', body: { email, password } });
  const token = login.token || login.accessToken || login?.data?.token;
  if (!token) throw new Error('Login succeeded but no token returned');

  const existing = await api('/portfolio');
  const bySlug = new Map(existing.map((row) => [row.slug, row]));

  const results = [];
  for (const item of items) {
    const { localImage, ...payload } = item;
    const imageUrl = await uploadLocalImage(token, localImage);
    const body = { ...payload, imageUrl, published: true, archived: false, noIndex: false };
    const found = bySlug.get(item.slug);
    if (found) {
      const updated = await api(`/portfolio/${found._id}`, { method: 'PUT', token, body });
      results.push({ action: 'updated', slug: item.slug, id: updated._id });
    } else {
      const created = await api('/portfolio', { method: 'POST', token, body });
      results.push({ action: 'created', slug: item.slug, id: created._id });
    }
  }

  if (archiveSample) {
    for (const slug of ['green-bento-foods', 'priya-sharma-portfolio']) {
      const row = bySlug.get(slug);
      if (!row) continue;
      await api(`/portfolio/${row._id}/archive`, { method: 'PATCH', token, body: { archived: true } });
      results.push({ action: 'archived', slug });
    }
  }

  console.log(JSON.stringify({ api: API_BASE, results }, null, 2));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
